// Duplicate and near-duplicate detection across lessons (AdSense quality programme, ticket BE-06).
// Read-only: reads lesson data from the site and writes CSV reports. It never edits or deletes
// lessons; every flagged pair needs a human decision.
//
//   node scripts/lesson-similarity.mjs <output-dir>
//   node scripts/lesson-similarity.mjs --self-test
//
// Text compared: each lesson body with code blocks and markup removed. The practice sections
// (Exercise, Quick quiz, Interview questions) are excluded, because generated practice (K-1) is
// a known defect handled separately and would otherwise dominate the results. The Common Mistakes
// and Key Points callouts are kept, even when they follow the practice sections.
//
// Reports:
//   lesson-pairs.csv       whole-lesson TF-IDF cosine similarity, pairs >= 0.35
//   section-overlap.csv    sections sharing >= 30% of their 6-word shingles with another lesson
//   duplicate-paragraphs.csv  identical paragraphs (>= 12 words) appearing in more than one lesson
//   repeated-sentences.csv    identical sentences (>= 8 words) appearing in 3 or more lessons
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const PRACTICE_HEADINGS = /^(exercise|quick quiz|quiz|interview questions?|practice)$/i
const STOP = new Set(('a an and are as at be but by can do does for from has have how if in into is it its of on or ' +
  'that the their then there these this to was were what when where which while who will with you your than not ' +
  'so we our use used using also each one more most other such only same they them both any all may should').split(' '))

const decode = (t) => t.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'")
const stripCode = (html) => html.replace(/<pre[\s\S]*?<\/pre>/gi, ' ').replace(/<code[\s\S]*?<\/code>/gi, ' ')
  .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
const plain = (html) => decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
const norm = (t) => t.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim()

// Split a lesson body into sections: [{ heading, html }]. A section starts at each H2 and at each
// callout box (Common Mistakes, Key Points), which has a title paragraph instead of an H2 and often
// follows the practice blocks. Text before the first H2 is "Introduction".
const CALLOUT = '<div class="mb-6 mt-8 rounded-xl border'
export function sections(body = '') {
  const parts = body.split(/(?=<h2[\s>]|<div class="mb-6 mt-8 rounded-xl border)/i)
  return parts.map((html, i) => {
    const m = html.match(/<h2[^>]*>([\s\S]*?)<\/h2>/i)
    if (m) return { heading: plain(m[1]), html: html.slice(m.index + m[0].length) }
    if (html.startsWith(CALLOUT)) {
      const t = html.match(/<p[^>]*>([\s\S]*?)<\/p>/i)
      return { heading: t ? plain(t[1].replace(/<span[^>]*aria-hidden[^>]*>[\s\S]*?<\/span>/i, '')) : 'Callout', html: t ? html.slice(t.index + t[0].length) : html }
    }
    return { heading: i === 0 ? 'Introduction' : '', html }
  }).filter((s) => plain(stripCode(s.html)).length > 0)
}

export function lessonText(lesson) {
  const kept = sections(lesson.content?.body).filter((s) => !PRACTICE_HEADINGS.test(s.heading))
  return kept.map((s) => ({ heading: s.heading, html: stripCode(s.html), text: plain(stripCode(s.html)) }))
}

const tokens = (text) => norm(text).split(' ').filter((w) => w.length > 2 && !STOP.has(w))

// TF-IDF vectors (sublinear tf, smoothed idf), L2-normalised, as Map<term, weight>.
export function tfidf(docs) {
  const df = new Map()
  const tfs = docs.map((text) => {
    const tf = new Map()
    for (const w of tokens(text)) tf.set(w, (tf.get(w) || 0) + 1)
    for (const w of tf.keys()) df.set(w, (df.get(w) || 0) + 1)
    return tf
  })
  const n = docs.length
  return tfs.map((tf) => {
    const v = new Map()
    let norm2 = 0
    for (const [w, c] of tf) {
      const weight = (1 + Math.log(c)) * (Math.log((1 + n) / (1 + df.get(w))) + 1)
      v.set(w, weight)
      norm2 += weight * weight
    }
    const len = Math.sqrt(norm2) || 1
    for (const [w, x] of v) v.set(w, x / len)
    return v
  })
}

export function cosine(a, b) {
  const [small, large] = a.size < b.size ? [a, b] : [b, a]
  let dot = 0
  for (const [w, x] of small) { const y = large.get(w); if (y) dot += x * y }
  return dot
}

const shingles = (text, k = 6) => {
  const w = norm(text).split(' ').filter(Boolean)
  const out = new Set()
  for (let i = 0; i + k <= w.length; i++) out.add(w.slice(i, i + k).join(' '))
  return out
}

const csvCell = (v) => { const t = v === undefined || v === null ? '' : String(v); return /[",\n\r]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t }
const toCsv = (header, rows) => [header, ...rows].map((r) => r.map(csvCell).join(',')).join('\r\n') + '\r\n'
const excerpt = (t, n = 220) => (t.length > n ? t.slice(0, n) + '…' : t)

export function analyse(lessons) {
  const ids = Object.keys(lessons)
  const texts = Object.fromEntries(ids.map((id) => [id, lessonText(lessons[id])]))

  // 1. Whole-lesson cosine.
  const vectors = tfidf(ids.map((id) => texts[id].map((s) => s.text).join(' ')))
  const pairs = []
  for (let i = 0; i < ids.length; i++) {
    for (let j = i + 1; j < ids.length; j++) {
      const score = cosine(vectors[i], vectors[j])
      if (score >= 0.35) pairs.push([ids[i], ids[j], score])
    }
  }
  pairs.sort((a, b) => b[2] - a[2])

  // 2. Section shingle overlap across different lessons (inverted index on shingles).
  const sectionList = []
  for (const id of ids) for (const s of texts[id]) {
    const sh = shingles(s.text)
    if (sh.size >= 20) sectionList.push({ id, heading: s.heading, text: s.text, sh })
  }
  const index = new Map()
  sectionList.forEach((s, i) => { for (const g of s.sh) { if (!index.has(g)) index.set(g, []); index.get(g).push(i) } })
  const overlaps = []
  sectionList.forEach((s, i) => {
    const shared = new Map()
    for (const g of s.sh) for (const j of index.get(g)) if (j > i && sectionList[j].id !== s.id) shared.set(j, (shared.get(j) || 0) + 1)
    for (const [j, count] of shared) {
      const o = sectionList[j]
      const containment = count / Math.min(s.sh.size, o.sh.size)
      if (containment >= 0.3) overlaps.push([s.id, s.heading, o.id, o.heading, containment, count, excerpt(s.text), excerpt(o.text)])
    }
  })
  overlaps.sort((a, b) => b[4] - a[4])

  // 3. Identical paragraphs / list items (>= 12 words) in more than one lesson.
  const paraMap = new Map()
  for (const id of ids) for (const s of texts[id]) {
    for (const m of s.html.matchAll(/<(p|li)[^>]*>([\s\S]*?)<\/\1>/gi)) {
      const t = plain(m[2]); const key = norm(t)
      if (key.split(' ').length < 12) continue
      if (!paraMap.has(key)) paraMap.set(key, { text: t, lessons: new Set() })
      paraMap.get(key).lessons.add(id)
    }
  }
  const dupParas = [...paraMap.values()].filter((p) => p.lessons.size > 1)
    .sort((a, b) => b.lessons.size - a.lessons.size)
    .map((p) => [p.lessons.size, excerpt(p.text, 400), [...p.lessons].join(' ')])

  // 4. Identical sentences (>= 8 words) in 3+ lessons: templated phrasing such as repeated introductions.
  const sentMap = new Map()
  for (const id of ids) {
    const seen = new Set()
    for (const s of texts[id]) for (const sentence of s.text.split(/(?<=[.!?])\s+/)) {
      const key = norm(sentence)
      if (key.split(' ').length < 8 || seen.has(key)) continue
      seen.add(key)
      if (!sentMap.has(key)) sentMap.set(key, { text: sentence, lessons: [] })
      sentMap.get(key).lessons.push(id)
    }
  }
  const repeated = [...sentMap.values()].filter((s) => s.lessons.length >= 3)
    .sort((a, b) => b.lessons.length - a.lessons.length)
    .map((s) => [s.lessons.length, excerpt(s.text, 300), s.lessons.slice(0, 25).join(' ') + (s.lessons.length > 25 ? ' …' : '')])

  return { pairs, overlaps, dupParas, repeated }
}

async function selfTest() {
  const { SAMPLE_LESSONS } = await import('../src/data/codelabDefaults.js')
  const a = SAMPLE_LESSONS.lesson_java_core_history_and_features_of_java
  const distinct = SAMPLE_LESSONS.lesson_css_grid
  const copy = { ...a, id: 'copy', content: { ...a.content, body: a.content.body.replace('Java', 'The Java') } }
  const { pairs, overlaps } = analyse({ a, copy, distinct })
  const score = (x, y) => (pairs.find((p) => (p[0] === x && p[1] === y) || (p[0] === y && p[1] === x)) || [0, 0, 0])[2]
  const dup = score('a', 'copy'), diff = score('a', 'distinct')
  console.log(`known duplicate pair: ${dup.toFixed(3)} (expect > 0.95)`)
  console.log(`known distinct pair:  ${diff.toFixed(3)} (expect < 0.35, i.e. not reported)`)
  console.log(`section overlaps between duplicate pair: ${overlaps.filter((o) => o[0] !== 'distinct' && o[2] !== 'distinct').length} (expect > 0)`)
  // Key Points after the practice blocks must still be compared.
  const { renderLessonContent } = await import('../src/data/lessons/render.js')
  const sharedPoint = 'Constructor injection makes every required dependency explicit and lets tests build the class without a container.'
  const withPractice = (intro) => ({ content: { body: renderLessonContent({
    title: 'T', intro, sections: [{ heading: 'Body', body: intro }], examples: [], commonMistakes: [], keyPoints: [sharedPoint],
    interviewQuestions: [{ question: 'Q?', answer: 'A.' }],
  }) } })
  const kp = analyse({ x: withPractice('Lambdas let you pass behaviour as a value to a method in Java.'), y: withPractice('HTTP caching headers tell browsers how long a response stays fresh.') })
  const keyPointsCompared = kp.dupParas.some((p) => p[1].startsWith('Constructor injection'))
  console.log(`identical Key Points after interview questions detected: ${keyPointsCompared} (expect true)`)
  const ok = dup > 0.95 && diff < 0.35 && overlaps.some((o) => o[0] !== 'distinct' && o[2] !== 'distinct') && keyPointsCompared
  console.log(ok ? 'SELF-TEST PASSED' : 'SELF-TEST FAILED')
  process.exit(ok ? 0 : 1)
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--self-test')) await selfTest()
  const outDir = process.argv[2]
  if (!outDir) { console.error('Usage: node scripts/lesson-similarity.mjs <output-dir> | --self-test'); process.exit(1) }
  const { SAMPLE_LESSONS } = await import('../src/data/codelabDefaults.js')
  const lessons = Object.fromEntries(Object.keys(SAMPLE_LESSONS).filter((id) => SAMPLE_LESSONS[id]?.id === id).map((id) => [id, SAMPLE_LESSONS[id]]))
  const { pairs, overlaps, dupParas, repeated } = analyse(lessons)
  const course = (id) => lessons[id].course_slug
  await mkdir(outDir, { recursive: true })
  await writeFile(path.join(outDir, 'lesson-pairs.csv'), toCsv(['lesson_a', 'course_a', 'lesson_b', 'course_b', 'cosine'],
    pairs.map(([a, b, s]) => [a, course(a), b, course(b), s.toFixed(3)])))
  await writeFile(path.join(outDir, 'section-overlap.csv'), toCsv(['lesson_a', 'section_a', 'lesson_b', 'section_b', 'containment', 'shared_shingles', 'excerpt_a', 'excerpt_b'],
    overlaps.map((o) => [o[0], o[1], o[2], o[3], o[4].toFixed(2), o[5], o[6], o[7]])))
  await writeFile(path.join(outDir, 'duplicate-paragraphs.csv'), toCsv(['lessons_count', 'paragraph', 'lessons'], dupParas))
  await writeFile(path.join(outDir, 'repeated-sentences.csv'), toCsv(['lessons_count', 'sentence', 'lessons'], repeated))
  console.log(`lessons ${Object.keys(lessons).length}; lesson pairs >= 0.35: ${pairs.length}; section overlaps >= 30%: ${overlaps.length}; duplicate paragraphs: ${dupParas.length}; sentences in 3+ lessons: ${repeated.length}`)
}
