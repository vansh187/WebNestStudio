import test from 'node:test'
import assert from 'node:assert/strict'
import { renderLessonContent, blockLanguage } from '../src/data/lessons/render.js'
import { SAMPLE_LESSONS } from '../src/data/codelabDefaults.js'
import { JAVA_LESSON_CONTENT, JAVA_PRACTICE } from '../src/data/java/index.js'
import { TUTORIALS_BY_COURSE, TUTORIAL_PRACTICE } from '../src/data/tutorials/index.js'

const base = {
  title: 'Sample', intro: 'Intro.',
  sections: [{ heading: 'One', body: 'a' }, { heading: 'Two', body: 'b' }, { heading: 'Three', body: 'c' }],
  examples: [{ code: 'x', output: 'y' }], commonMistakes: ['m'], keyPoints: ['k'],
}

test('lessons without practice blocks render no practice markup', () => {
  const html = renderLessonContent(base, 'Java Tutorial', 'Java')
  for (const id of ['why-it-matters', 'diagram', 'complexity', 'in-practice', 'exercise', 'quiz', 'interview-questions', 'go-deeper']) {
    assert.ok(!html.includes(`id="${id}"`), id)
  }
  assert.ok(!html.includes('<details'))
  assert.ok(!html.includes('<figure'))
})

test('practice blocks render once, escape code and hide answers', () => {
  const html = renderLessonContent({
    ...base,
    whyItMatters: 'Because.',
    diagram: { caption: 'A diagram', svg: '<svg viewBox="0 0 1 1"></svg>' },
    complexity: [{ operation: 'get', average: 'O(1)', worst: 'O(n)' }],
    productionExample: { body: 'Used for counting.', code: 'Map<String, Integer> m;', output: '1' },
    exercise: { prompt: 'Do it.', starterCode: 'List<String> a;', hints: ['hint'], solution: 'List<String> b;' },
    quiz: [{ question: 'Q?', options: ['a', 'b'], answer: 1, explanation: 'Because b.' }],
    interviewQuestions: [{ question: 'Why?', answer: 'Reason.' }],
    seeAlso: [{ lessonId: 'lesson_x', label: 'Lesson X' }],
  }, 'Java Tutorial', 'Java')

  assert.equal((html.match(/<h1\b/g) || []).length, 1)
  for (const id of ['why-it-matters', 'diagram', 'complexity', 'in-practice', 'exercise', 'quiz', 'interview-questions', 'go-deeper']) {
    assert.equal(html.split(`id="${id}"`).length - 1, 1, id)
  }
  assert.ok(html.includes('<svg viewBox="0 0 1 1"></svg>'), 'diagram markup is kept')
  assert.ok(html.includes('Map&lt;String, Integer&gt; m;') && html.includes('List&lt;String&gt; b;'), 'code is escaped')
  assert.ok(!html.includes('List<String>'))
  // hints, solution, quiz answer, interview answer
  assert.equal((html.match(/<details/g) || []).length, 4)
  assert.ok(html.indexOf('Because b.') > html.indexOf('Show answer'), 'quiz answer sits inside the reveal')
  assert.ok(html.includes('href="#exercise"') && html.includes('href="#quiz"'), 'contents list links to practice blocks')
  assert.ok(html.includes('href="/learn/lessons/lesson_x"'))
})

test('every practice entry attaches to an existing lesson and is well formed', () => {
  const groups = [
    ['java', JAVA_PRACTICE, JAVA_LESSON_CONTENT],
    ...Object.entries(TUTORIAL_PRACTICE).map(([course, practice]) => [course, practice, TUTORIALS_BY_COURSE[course]]),
  ]
  for (const [course, entries, lessons] of groups) {
    for (const [key, practice] of Object.entries(entries)) {
      const slug = `${course}/${key}`
      assert.ok(lessons?.[key]?.title, `practice for unknown lesson: ${slug}`)
      assert.ok(!('examples' in practice) && !('sections' in practice), `${slug}: practice must not replace lesson prose`)
      for (const item of practice.quiz || []) {
        assert.ok(item.options.length >= 2 && item.answer >= 0 && item.answer < item.options.length, `${slug}: quiz answer index`)
        assert.ok(item.explanation, `${slug}: quiz explanation`)
      }
      if (practice.exercise) assert.ok(practice.exercise.prompt && practice.exercise.solution, `${slug}: exercise needs a prompt and solution`)
      // Prose is rendered as HTML, so a literal tag such as <nav> must be written &lt;nav&gt;.
      const prose = [
        practice.whyItMatters, practice.exercise?.prompt, ...(practice.exercise?.hints || []),
        ...(practice.quiz || []).flatMap((item) => [item.question, item.explanation, ...item.options]),
        ...(practice.interviewQuestions || []).flatMap((item) => [item.question, item.answer]),
      ]
      for (const text of prose) {
        if (typeof text !== 'string') continue
        assert.ok(!/<[a-zA-Z/!]/.test(text.replace(/<\/?(code|strong|em)>/g, '')), `${slug}: unescaped markup in "${text.slice(0, 60)}"`)
      }
    }
  }
})

test('see-also links in real lessons point at existing lessons', () => {
  for (const lesson of Object.values(SAMPLE_LESSONS)) {
    for (const match of lesson.content.body.matchAll(/href="\/learn\/lessons\/([^"]+)"/g)) {
      assert.ok(SAMPLE_LESSONS[decodeURIComponent(match[1])], `${lesson.id} links to missing lesson ${match[1]}`)
    }
  }
})

test('code blocks are labelled by what they contain', () => {
  const lines = (...rows) => rows.join('\n')
  const cases = [
    // prose and notes are not YAML
    [lines('(1) Unit test: plain JUnit Jupiter + AssertJ, no annotation.', '    Dependency: spring-boot-starter-test.', '(2) Web slice: @WebMvcTest with MockMvcTester.'), 'Java', 'Text'],
    [lines('Decision: keep a modular monolith and extract at most one service.', '', '- catalogue: candidate for extraction later. It has 50x the read load and could scale', '  separately, but caching solves that today.'), 'Java', 'Text'],
    [lines('Modules: catalogue, enrolment, payments, certificates', 'Team: 6 developers, one deployment pipeline', '', 'Decision:', 'TODO'), 'Java', 'Text'],
    [lines('shop/', '├── orders/', '│   └── OrderService.java', '└── inventory/'), 'Java', 'Text'],
    // YAML keys that start with a keyword, and trailing comments
    [lines('spring:', '  task:', '    execution:', '      shutdown:', '        await-termination: true', '        await-termination-period: 30s'), 'Java', 'YAML'],
    [lines('app:', '  jwt:', '    public-key: classpath:public.pem', '    private-key: classpath:private.pem'), 'Java', 'YAML'],
    [lines('jobs:', '  deploy:', '    environment: production          # requires reviewer approval in repository settings', '    steps:',
      '      - name: Deploy', '        env:', '          KUBECONFIG_DATA: x', '        run: |', '          kubectl rollout status deployment/shop'), 'Java', 'YAML + Terminal'],
    // YAML next to code still names YAML
    [lines('# application.yml', 'spring:', '  flyway:', '    enabled: true', '', '@Configuration', 'class FlywayConfig {}'), 'Java', 'YAML + Java'],
    // terminal-only blocks
    [lines('java -version', 'javac -version', 'echo $JAVA_HOME', 'which java'), 'Java', 'Terminal'],
    [lines('./mvnw -v', 'mvnw.cmd test'), 'Java', 'Terminal'],
    [lines('python -m venv .venv', '.venv\\Scripts\\activate', 'pip install fastapi', 'deactivate'), 'Python', 'Terminal'],
    [lines('curl -s -u client:secret \\', '  -d grant_type=client_credentials \\', '  http://localhost:9000/oauth2/token'), 'Java', 'Terminal'],
    // ordinary code keeps the course language
    [lines('public class Hello {', '    public static void main(String[] args) {', '        System.out.println("hi");', '    }', '}'), 'Java', 'Java'],
    [lines('class Item(BaseModel):', '    name: str', '    price: float', '    tags: list[str] = []'), 'Python', 'Python'],
    [lines('try:', '    value = int(text)', 'except ValueError:', '    value = 0'), 'Python', 'Python'],
    [lines('<dependency>', '  <groupId>org.springframework.boot</groupId>', '</dependency>', '', '@RestController', 'class Api {}'), 'Java', 'XML + Java'],
  ]
  for (const [code, fallback, expected] of cases) assert.equal(blockLanguage(code, fallback), expected, code.split('\n')[0])
})

test('an example note renders below the output, not inside it', () => {
  const html = renderLessonContent({ ...base, examples: [{ code: 'x', output: 'printed', note: 'Recorded on JDK 17.' }] }, 'Tutorial', 'Java')
  const output = html.slice(html.indexOf('>Output<'), html.indexOf('Recorded on JDK 17.'))
  assert.ok(output.includes('printed') && output.includes('</pre>'), 'note comes after the output block')
  assert.ok(!/<pre[^>]*>[^<]*<code[^>]*>[^<]*Recorded/.test(html), 'note is not inside a code block')
})

test('a comment-only starter takes the language of its solution', () => {
  const html = renderLessonContent({
    ...base,
    exercise: { prompt: 'p', starterCode: '# TODO: print the java and javac versions', solution: 'java -version\njavac -version' },
  }, 'Tutorial', 'Java')
  assert.ok(html.includes('Terminal · starter code'))
  assert.ok(!html.includes('Java · starter code'))
})

