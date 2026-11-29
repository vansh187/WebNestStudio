// Read-only content inventory for the AdSense quality programme (ticket BE-01).
// Lists every lesson and course page from the site's own data, with the fields the
// review tracker needs. Writes CSV files; changes nothing in the site.
//
//   node scripts/content-inventory.mjs <output-dir>
//
// Output (UTF-8 CSV):
//   lessons.csv  one row per canonical lesson
//   aliases.csv  old lesson IDs that resolve to another lesson, with their vercel.json redirect
//   courses.csv  one row per course page
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { SAMPLE_COURSES, SAMPLE_LESSONS } from '../src/data/codelabDefaults.js'
import { lessonHash } from './lesson-hash.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SITE = 'https://www.webneststudio.co.in'
const outDir = process.argv[2]
if (!outDir) {
  console.error('Usage: node scripts/content-inventory.mjs <output-dir>')
  process.exit(1)
}

// Quizzes produced by src/data/lessons/derivedPractice.js always use one of these two questions.
const GENERATED_QUIZ = /Which choice (is a mistake to avoid|best describes the recommended approach) in/

const decode = (text) => text
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#x27;/g, "'")

// Words a reader sees as explanation: the lesson body without code blocks, inline code or markup.
function proseWords(html = '') {
  const text = decode(html
    .replace(/<pre[\s\S]*?<\/pre>/gi, ' ')
    .replace(/<code[\s\S]*?<\/code>/gi, ' ')
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' '))
  return (text.match(/[A-Za-z0-9][A-Za-z0-9'’.-]*/g) || []).length
}

const csvCell = (value) => {
  const text = value === undefined || value === null ? '' : String(value)
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
}
const toCsv = (header, rows) => [header, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n') + '\r\n'

const lastmod = JSON.parse(await readFile(path.join(ROOT, 'scripts', 'lesson-lastmod.json'), 'utf8'))
const lastmodEntries = lastmod.lessons || lastmod
const vercel = JSON.parse(await readFile(path.join(ROOT, 'vercel.json'), 'utf8'))
const redirects = new Map((vercel.redirects || []).map((rule) => [rule.source, rule]))

const courseTitle = new Map(SAMPLE_COURSES.map((course) => [course.slug, course.title]))
const lessonUrl = (id) => `${SITE}/learn/lessons/${id}`

const canonicalIds = Object.keys(SAMPLE_LESSONS).filter((id) => SAMPLE_LESSONS[id]?.id === id)
const lessonRows = canonicalIds.map((id) => {
  const lesson = SAMPLE_LESSONS[id]
  const known = lastmodEntries[id]
  const hash = lessonHash(id)
  const generated = GENERATED_QUIZ.test(JSON.stringify(lesson))
  return [
    lessonUrl(id), id, lesson.course_slug, courseTitle.get(lesson.course_slug) || '', lesson.module_title || '',
    lesson.title, lesson.order ?? '', lesson.indexable ? 'yes' : 'no', proseWords(lesson.content?.body),
    (lesson.examples || []).length, generated ? 'generated (K-1)' : 'hand-written', hash,
    known?.lastmod || known?.date || '', known && known.hash === hash ? 'yes' : 'no',
  ]
})

const aliasRows = Object.keys(SAMPLE_LESSONS).filter((id) => SAMPLE_LESSONS[id]?.id && SAMPLE_LESSONS[id].id !== id).map((alias) => {
  const target = SAMPLE_LESSONS[alias].id
  const rule = redirects.get(`/learn/lessons/${alias}`)
  return [lessonUrl(alias), alias, target, SAMPLE_LESSONS[target]?.course_slug || '',
    rule ? rule.destination : '', rule ? (rule.permanent === false ? '307/302' : '301/308') : 'no redirect rule']
})

const courseRows = SAMPLE_COURSES.map((course) => [
  `${SITE}/learn/${course.slug}`, course.slug, course.title, course.level || '',
  canonicalIds.filter((id) => SAMPLE_LESSONS[id].course_slug === course.slug).length,
  (course.modules || []).length,
])

await mkdir(outDir, { recursive: true })
await writeFile(path.join(outDir, 'lessons.csv'), toCsv(
  ['url', 'lesson_id', 'course_slug', 'course', 'module', 'title', 'order', 'indexable', 'prose_words',
    'examples', 'practice_source', 'content_hash', 'last_change', 'lastmod_manifest_current'], lessonRows))
await writeFile(path.join(outDir, 'aliases.csv'), toCsv(
  ['url', 'alias_id', 'resolves_to', 'course_slug', 'redirect_destination', 'redirect_type'], aliasRows))
await writeFile(path.join(outDir, 'courses.csv'), toCsv(
  ['url', 'course_slug', 'title', 'level', 'lessons', 'modules'], courseRows))

const generatedCount = lessonRows.filter((row) => row[10] !== 'hand-written').length
console.log(`lessons ${lessonRows.length}, generated practice ${generatedCount}, aliases ${aliasRows.length}, courses ${courseRows.length}`)
console.log(`written to ${outDir}`)
