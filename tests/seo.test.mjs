import test from 'node:test'
import assert from 'node:assert/strict'
import { canonicalUrl, summarize, breadcrumbSchema, validLastmod, BLOG_REDIRECT_SLUGS } from '../src/lib/seo.js'
import vercelConfig from '../vercel.json' with { type: 'json' }
import { SAMPLE_COURSES, SAMPLE_LESSONS } from '../src/data/codelabDefaults.js'
import { lessonTemplate, lessonWorkspace } from '../src/lib/lessonPlayground.js'
import { COMMERCIAL_PAGES, SERVICE_DIRECTORY } from '../src/data/commercialPages.js'
import { COURSE_RELATIONS } from '../src/data/contentRelations.js'
import { getCaseStudy } from '../src/data/caseStudies.js'
import { LESSON_VIDEOS, videoObjectSchema } from '../src/data/lessonVideos.js'
import { COURSE_INTROS } from '../src/data/courseIntros.js'

test('canonical URLs discard queries, fragments, trailing slashes and foreign hosts', () => {
  assert.equal(canonicalUrl('/learn/java-core/?utm_source=share#intro'), 'https://www.webneststudio.co.in/learn/java-core')
  assert.equal(canonicalUrl('https://preview.example/learn'), 'https://www.webneststudio.co.in/learn')
  assert.equal(canonicalUrl(), 'https://www.webneststudio.co.in/')
})

test('descriptions are readable plain text and dates never default to today', () => {
  assert.equal(summarize('<p>Java &amp; Python</p>'), 'Java & Python')
  assert.ok(summarize('A useful description '.repeat(20)).length <= 160)
  assert.equal(validLastmod(), undefined)
  assert.equal(validLastmod('bad date'), undefined)
  assert.equal(validLastmod('2099-01-01'), undefined)
  assert.equal(validLastmod('2026-01-12T12:00:00Z'), '2026-01-12')
})

test('every course link resolves to a canonical lesson with unique metadata and one H1', () => {
  const titles = new Set()
  const descriptions = new Set()
  const linked = new Set()
  for (const course of SAMPLE_COURSES) {
    for (const module of course.modules) {
      for (const item of module.lessons) {
        const lesson = SAMPLE_LESSONS[item.id]
        assert.ok(lesson, item.id)
        assert.equal(lesson.id, item.id)
        assert.equal(lesson.course_slug, course.slug)
        assert.equal((lesson.content.body.match(/<h1\b/g) || []).length, 1, item.id)
        assert.ok(lesson.description.length > 30, item.id)
        assert.ok(!titles.has(lesson.seo_title), lesson.seo_title)
        assert.ok(!descriptions.has(lesson.description), lesson.description)
        titles.add(lesson.seo_title)
        descriptions.add(lesson.description)
        linked.add(item.id)
      }
    }
  }
  for (const lesson of Object.values(SAMPLE_LESSONS)) assert.ok(lesson && linked.has(lesson.id), 'No broken aliases or orphan lessons')
})

test('commercial pages have unique metadata and only link to real pages', () => {
  const services = new Set(['/services/web-development', ...COMMERCIAL_PAGES.map((page) => page.path)])
  const courses = new Set(SAMPLE_COURSES.map((course) => `/learn/${course.slug}`))
  const seen = new Set()
  for (const page of COMMERCIAL_PAGES) {
    for (const value of [page.seo.title, page.seo.description, page.h1]) {
      assert.ok(!seen.has(value), `duplicate: ${value}`)
      seen.add(value)
    }
    assert.ok(page.seo.description.length <= 160, `${page.path} description length`)
    assert.ok(page.proof.caseStudies.length > 0, `${page.path} has proof`)
    page.proof.caseStudies.forEach((slug) => assert.ok(getCaseStudy(slug), `${page.path} case study ${slug}`))
    page.guides?.forEach((guide) => assert.match(guide.to, /^\/blog\/[a-z0-9-]+$/, `${page.path} guide`))
    page.learning.forEach((link) => assert.ok(courses.has(link.to), link.to))
    page.related.forEach((to) => assert.ok(services.has(to), to))
    // Guard against invented metrics creeping into sales copy.
    assert.ok(!/\d+\s?%|\d+\+ (clients|projects)|rated|award/i.test(JSON.stringify(page)), `${page.path} has no unverified figures`)
  }
  SERVICE_DIRECTORY.forEach((item) => assert.ok(services.has(item.to), item.to))
})

test('every course links to an existing service and case study', () => {
  const services = new Set(['/services/web-development', ...COMMERCIAL_PAGES.map((page) => page.path)])
  for (const course of SAMPLE_COURSES) {
    const relation = COURSE_RELATIONS[course.slug]
    assert.ok(relation && services.has(relation.service), course.slug)
    if (relation.caseStudy) assert.ok(getCaseStudy(relation.caseStudy), relation.caseStudy)
  }
})

test('every lesson video belongs to a real lesson and has complete VideoObject data', () => {
  for (const [lessonId, entry] of Object.entries(LESSON_VIDEOS)) {
    assert.ok(SAMPLE_LESSONS[lessonId], `video for missing lesson ${lessonId}`)
    for (const video of [].concat(entry)) {
      const schema = videoObjectSchema(video)
      assert.ok(schema, `${video.youtubeId}: needs uploadDate from YouTube`)
      assert.ok(!Number.isNaN(Date.parse(schema.uploadDate)), `${video.youtubeId}: valid uploadDate`)
      assert.match(schema.duration || '', /^PT(\d+M)?(\d+S)?$/, `${video.youtubeId}: duration`)
      assert.ok(schema.name && schema.description && schema.thumbnailUrl.length, `${video.youtubeId}: name, description, thumbnail`)
    }
  }
  assert.equal(videoObjectSchema({ youtubeId: 'x', title: 't', description: 'd', uploadDate: '2026-01-01', durationSeconds: 80 }).duration, 'PT1M20S')
})

test('every course hub has a 150-250 word intro saying who it is for, what it covers and how to use it', () => {
  for (const course of SAMPLE_COURSES) {
    const intro = COURSE_INTROS[course.slug]
    assert.ok(intro?.audience && intro.covers && intro.howToUse, `${course.slug}: intro`)
    const words = [intro.audience, intro.covers, intro.howToUse].join(' ').split(/\s+/).filter(Boolean).length
    assert.ok(words >= 150 && words <= 250, `${course.slug}: ${words} words`)
  }
  assert.deepEqual(Object.keys(COURSE_INTROS).sort(), SAMPLE_COURSES.map((course) => course.slug).sort(), 'no intros for missing courses')
})

test('retired blog URLs redirect permanently, in one hop, to a page that exists', () => {
  const blogRedirects = vercelConfig.redirects.filter((redirect) => redirect.source.startsWith('/blog/'))
  const pages = new Set(COMMERCIAL_PAGES.map((page) => page.path))
  for (const redirect of blogRedirects) {
    assert.equal(redirect.permanent, true, redirect.source)
    assert.ok(BLOG_REDIRECT_SLUGS.has(redirect.source.slice('/blog/'.length)), `${redirect.source} is hidden from the blog list`)
    assert.ok(!blogRedirects.some((other) => other.source === redirect.destination), `${redirect.source} redirects in one hop`)
    const lesson = redirect.destination.match(/^\/learn\/lessons\/(\w+)$/)?.[1]
    if (lesson) assert.equal(SAMPLE_LESSONS[lesson]?.id, lesson, redirect.destination)
    else if (!redirect.destination.startsWith('/blog/')) assert.ok(pages.has(redirect.destination), redirect.destination)
  }
})

test('breadcrumbs use ordered canonical links', () => {
  const schema = breadcrumbSchema([{ label: 'Home', to: '/' }, { label: 'Learn', to: '/learn' }])
  assert.equal(schema.itemListElement[1].position, 2)
  assert.equal(schema.itemListElement[1].item, canonicalUrl('/learn'))
})

test('lesson templates preserve exact code and only use supported runtimes', () => {
  const code = 'print("<hello>")\n'
  const lesson = { id: 'test', course_slug: 'python', language: 'python', examples: [{ code }] }
  assert.equal(lessonTemplate(lesson).files[0].content, code)
  assert.equal(lessonTemplate({ ...lesson, language: 'java' }), null)
  assert.equal(lessonTemplate({ ...lesson, language: 'javascript', course_slug: 'react' }), null)
  assert.equal(lessonTemplate(lesson, 50), null)
  assert.equal(lessonTemplate({ ...lesson, examples: [{ code: '# Terminal\npython3 --version' }] }), null)
  const java = 'public class Demo {\n    public static void main(String[] args) { }\n}\n'
  const javaLesson = { id: 'j', course_slug: 'java-core', language: 'java', examples: [{ code: java }], exercise_starter: java }
  assert.equal(lessonTemplate(javaLesson).files[0].name, 'Demo.java')
  assert.equal(lessonTemplate({ ...javaLesson, course_slug: 'spring-boot' }), null, 'framework Java needs a project')
  assert.equal(lessonWorkspace(javaLesson, 'exercise').source, java)
  const advancedLesson = { ...javaLesson, course_slug: 'advanced-java' }
  assert.equal(lessonTemplate(advancedLesson), null, 'Advanced Java examples need libraries')
  assert.equal(lessonWorkspace(advancedLesson, 'exercise').source, java, 'JDK-only Advanced Java exercises run')
  assert.equal(lessonWorkspace({ ...advancedLesson, exercise_starter: '' }, 'exercise'), null)
  assert.equal(lessonWorkspace({ ...lesson, examples: [{ code, runnable: false }], exercise_starter: code }, 'exercise'), null)
  const fastapi = 'from fastapi import FastAPI\nfrom pydantic import BaseModel\n\napp = FastAPI()\n'
  const apiLesson = { ...lesson, examples: [{ code: fastapi, runnable: false }], exercise_starter: fastapi }
  const apiTemplate = lessonTemplate(apiLesson)
  assert.equal(apiTemplate.language, 'backend', 'FastAPI examples open in the backend playground')
  assert.equal(apiTemplate.files[0].name, 'app/main.py')
  assert.equal(apiTemplate.files[0].content, fastapi)
  assert.equal(lessonWorkspace(apiLesson, 'exercise').language, 'backend')
  assert.equal(lessonWorkspace(apiLesson, 'scratch').language, 'backend')
  assert.equal(lessonTemplate({ ...apiLesson, examples: [{ code: `import pytest\n${fastapi}`, runnable: false }] }), null, 'pytest needs a real project')
  assert.equal(lessonTemplate({ ...lesson, examples: [{ code: 'import streamlit as st\n', runnable: false }] }), null)
  assert.equal(lessonTemplate({ ...apiLesson, examples: [{ code: `import os, pandas\n${fastapi}`, runnable: false }] }), null, 'every module in import a, b is checked')
  assert.equal(lessonTemplate({ ...apiLesson, examples: [{ code: `${fastapi}import uvicorn\nuvicorn.run(app)\n`, runnable: false }] }).language, 'backend', 'uvicorn.run is stubbed by the runtime')
  const css = lessonTemplate({ ...lesson, language: 'css', course_slug: 'css' })
  assert.equal(css.selectedFile, 'style.css')
  assert.equal(css.files.find((file) => file.name === 'style.css').content, code)
})
