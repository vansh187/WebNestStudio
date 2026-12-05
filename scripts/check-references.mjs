// Check every official-documentation link in src/data/lessons/meta: the page must answer HTTP 200
// (after redirects) and a #fragment must exist on the page as an id or name. Also checks that every
// seeAlso link points at an existing lesson.
//
//   node scripts/check-references.mjs            check all links
//   node scripts/check-references.mjs <course>   check one course
//   add --titles to print each page title (and any redirect) for a relevance review
//
// Writes nothing; exits 1 when a link fails. Network access is required.
import { LESSON_META } from '../src/data/lessons/meta/index.js'
import { SAMPLE_LESSONS } from '../src/data/codelabDefaults.js'

// Node's built-in HTTP client (undici) can throw an internal assertion from a socket handler on long
// runs; that request then times out and is retried, so keep the process alive instead of crashing.
process.on('uncaughtException', (error) => {
  if (error?.code === 'ERR_ASSERTION' && /undici/.test(error.stack || '')) return
  throw error
})

const only = process.argv.slice(2).find((a) => !a.startsWith('--'))
const showTitles = process.argv.includes('--titles')
const links = new Map()      // url -> [where]
const problems = []
for (const [course, lessons] of Object.entries(LESSON_META)) {
  if (only && course !== only) continue
  for (const [slug, meta] of Object.entries(lessons)) {
    for (const ref of meta.references || []) {
      if (!links.has(ref.url)) links.set(ref.url, [])
      links.get(ref.url).push(`${course}/${slug}`)
    }
    for (const link of meta.seeAlso || []) {
      if (!SAMPLE_LESSONS[link.lessonId]) problems.push(`${course}/${slug}: seeAlso to missing lesson ${link.lessonId}`)
    }
  }
}

const pages = new Map()      // url without fragment -> Promise<{ status, html }>
async function load(url) {
  if (!pages.has(url)) {
    pages.set(url, (async () => {
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const request = (async () => {
            const res = await fetch(url, { redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 (link checker)', accept: 'text/html,*/*' }, signal: AbortSignal.timeout(30000) })
            const html = res.ok ? await res.text() : ''
            return { status: res.status, html, finalUrl: res.url }
          })()
          // A request whose socket crashed may never settle; give up on it after 45 seconds.
          let timer
          const stalled = new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('request stalled')), 45000) })
          try { return await Promise.race([request, stalled]) } finally { clearTimeout(timer) }
        } catch (error) {
          if (attempt === 2) return { status: 0, html: '', error: error.message }
        }
      }
    })())
  }
  return pages.get(url)
}

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
async function check(url) {
  const [base, fragment] = url.split('#')
  const page = await load(base)
  if (page.status !== 200) return `HTTP ${page.status || page.error}`
  if (/http-equiv=["']refresh["'][^>]*content=["']0\s*;\s*url=/i.test(page.html) || (/http-equiv=["']refresh["']/i.test(page.html) && page.html.length < 4000)) return 'meta-refresh stub page (link the target page instead)'
  // A redirect to a much shorter path (a site or version home page) is a "soft 404".
  const segments = (u) => new URL(u).pathname.split('/').filter(Boolean).length
  if (page.finalUrl && segments(base) > 0 && (segments(page.finalUrl) === 0 || segments(base) - segments(page.finalUrl) >= 2)) return `redirected to a parent page ${page.finalUrl}`
  if (fragment) {
    const id = decodeURIComponent(fragment)
    if (!new RegExp(`(?:id|name)=["']${escape(id)}["']`).test(page.html)) return `anchor #${fragment} not found`
  }
  return ''
}

const urls = [...links.keys()]
let next = 0
await Promise.all(Array.from({ length: 4 }, async () => {
  while (next < urls.length) {
    const url = urls[next++]
    const problem = await check(url)
    if (showTitles) {
      const page = await load(url.split('#')[0])
      const title = (page.html.match(/<title[^>]*>([^<]*)/i) || [])[1]?.replace(/\s+/g, ' ').trim()
      console.log(`${title || '(no title)'}  <=  ${url}${page.finalUrl && page.finalUrl !== url.split('#')[0] ? `  [redirected to ${page.finalUrl}]` : ''}`)
    }
    if (problem) problems.push(`${problem}: ${url} (${links.get(url).join(', ')})`)
  }
}))
console.log(`checked ${urls.length} links on ${pages.size} pages`)
if (problems.length) { console.log(problems.join('\n')); process.exit(1) }
console.log('all links OK')
