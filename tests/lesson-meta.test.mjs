import test from 'node:test'
import assert from 'node:assert/strict'
import { LESSON_META } from '../src/data/lessons/meta/index.js'
import { SAMPLE_LESSONS } from '../src/data/codelabDefaults.js'

// Courses whose every lesson must have objectives and references.
const COMPLETE_COURSES = ['spring-framework', 'spring-boot', 'java-core', 'advanced-java', 'python', 'html', 'css', 'javascript', 'react', 'database-sql', 'postgresql', 'database-design']

// Official documentation, specifications and project sites only.
const ALLOWED_HOSTS = new Set([
  'docs.spring.io', 'spring.io', 'start.spring.io', 'github.com', 'docs.oracle.com', 'dev.java', 'openjdk.org',
  'adoptium.net', 'maven.apache.org', 'docs.gradle.org', 'code.visualstudio.com', 'www.jetbrains.com',
  'projectreactor.io', 'jakarta.ee', 'docs.python.org', 'peps.python.org', 'packaging.python.org', 'pip.pypa.io',
  'developer.mozilla.org', 'html.spec.whatwg.org', 'www.w3.org', 'react.dev', 'www.postgresql.org', 'sqlite.org',
  'www.sqlite.org', 'dev.mysql.com', 'hibernate.org', 'docs.hibernate.org', 'docs.jboss.org', 'junit.org',
  'javadoc.io', 'site.mockito.org', 'fastapi.tiangolo.com', 'docs.pydantic.dev', 'docs.sqlalchemy.org', 'docs.pytest.org',
  'numpy.org', 'pandas.pydata.org', 'scikit-learn.org', 'matplotlib.org', 'docs.streamlit.io', 'tomcat.apache.org',
  'kafka.apache.org', 'www.rabbitmq.com', 'redis.io', 'docs.docker.com', 'kubernetes.io', 'docs.github.com',
  'opentelemetry.io', 'docs.micrometer.io', 'prometheus.io', 'www.thymeleaf.org', 'graphql.org', 'grpc.io',
  'protobuf.dev', 'www.rfc-editor.org', 'datatracker.ietf.org', 'modelcontextprotocol.io', 'docs.ollama.com',
  'testcontainers.com', 'java.testcontainers.org', 'flywaydb.org', 'documentation.red-gate.com', 'docs.liquibase.com',
  'www.mongodb.com', 'paketo.io', 'www.graalvm.org', 'resilience4j.readme.io', 'swagger.io', 'springdoc.org',
  'spec.openapis.org', 'www.h2database.com', 'docs.npmjs.com', 'nodejs.org', 'vite.dev', 'www.typescriptlang.org', 'tc39.es', 'ecma-international.org',
  'www.slf4j.org', 'docs.junit.org', 'wiki.python.org', 'flask.palletsprojects.com', 'requests.readthedocs.io',
  'www.psycopg.org', 'openpyxl.readthedocs.io', 'docs.astral.sh', 'mypy.readthedocs.io',
  'developer.chrome.com', 'developers.google.com', 'validator.w3.org', 'sass-lang.com', 'vitest.dev', 'jestjs.io',
  'reactrouter.com', 'testing-library.com', 'pydantic.dev',
  'learn.microsoft.com', 'cheatsheetseries.owasp.org', 'www.pgadmin.org', 'dbml.dbdiagram.io',
])

const lessonIdFor = (course, slug) => `lesson_${course.replace(/-/g, '_')}_${slug.replace(/-/g, '_')}`

test('lesson metadata attaches to real lessons and is well formed', () => {
  const seenObjectives = new Map()
  for (const [course, lessons] of Object.entries(LESSON_META)) {
    for (const [slug, meta] of Object.entries(lessons)) {
      const where = `${course}/${slug}`
      const id = lessonIdFor(course, slug)
      assert.ok(SAMPLE_LESSONS[id], `${where}: no lesson ${id}`)
      assert.ok(Array.isArray(meta.objectives) && meta.objectives.length >= 2 && meta.objectives.length <= 4, `${where}: 2-4 objectives`)
      for (const objective of meta.objectives) {
        assert.ok(typeof objective === 'string' && objective.length >= 25 && !/\.$/.test(objective), `${where}: objective "${objective}"`)
        const key = objective.toLowerCase()
        assert.ok(!seenObjectives.has(key), `${where}: objective repeated from ${seenObjectives.get(key)}: "${objective}"`)
        seenObjectives.set(key, where)
      }
      assert.ok(Array.isArray(meta.references) && meta.references.length >= 1 && meta.references.length <= 3, `${where}: 1-3 references`)
      for (const ref of meta.references) {
        assert.ok(ref.label && ref.url, `${where}: reference needs label and url`)
        const url = new URL(ref.url)
        assert.equal(url.protocol, 'https:', `${where}: ${ref.url} must be https`)
        assert.ok(ALLOWED_HOSTS.has(url.host), `${where}: ${url.host} is not an approved documentation host`)
      }
      for (const link of meta.seeAlso || []) assert.ok(SAMPLE_LESSONS[link.lessonId], `${where}: seeAlso to missing ${link.lessonId}`)
    }
  }
})

test('complete courses have objectives and references on every lesson', () => {
  for (const course of COMPLETE_COURSES) {
    const missing = Object.values(SAMPLE_LESSONS)
      .filter((lesson, i, all) => lesson.course_slug === course && all.indexOf(lesson) === i)
      .filter((lesson) => !lesson.content.body.includes('id="objectives"') || !lesson.content.body.includes('id="references"'))
      .map((lesson) => lesson.id)
    assert.deepEqual([...new Set(missing)], [], `${course}: lessons without objectives or references`)
  }
})

test('objectives and references render on the lesson page', () => {
  const lesson = SAMPLE_LESSONS.lesson_spring_framework_aop
  assert.ok(lesson.content.body.includes('What you will learn'))
  assert.ok(lesson.content.body.includes('href="https://docs.spring.io/spring-framework/reference/core/aop.html" target="_blank" rel="noopener noreferrer"'))
  assert.ok(lesson.content.body.includes('lesson_spring_boot_aspect_oriented_programming_aop_with_spring_boot'))
})
