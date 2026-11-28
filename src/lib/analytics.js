import { track } from '@vercel/analytics'

// transaction_id is the payment gateway's ID (never personal data); it lets reports drop duplicate purchases.
const ALLOWED_FIELDS = new Set(['course_slug', 'lesson_id', 'service_slug', 'case_study_slug', 'source', 'page', 'language', 'problem_slug', 'video_id', 'transaction_id'])

export function trackEvent(name, properties = {}) {
  if (typeof window === 'undefined' || window.__PRERENDER__) return
  // Never send form values, code, notes, email addresses or arbitrary query strings.
  const safe = Object.fromEntries(Object.entries(properties).filter(([key, value]) => ALLOWED_FIELDS.has(key) && typeof value === 'string'))
  try { track(name, safe) } catch { /* Measurement must never interrupt a user action. */ }
  if (typeof window.gtag === 'function') {
    try { window.gtag('event', name, safe) } catch { /* Optional existing GA4 installation. */ }
  }
}
