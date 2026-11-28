import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

// How long to wait for a #hash target on a lazily loaded page before giving up.
const HASH_WAIT_MS = 3000
// After the target is found, content loading above it can still move it, so it is
// kept in view for this long unless the visitor scrolls first.
const HASH_SETTLE_MS = 2000
const USER_SCROLL_EVENTS = ['wheel', 'touchstart', 'keydown', 'mousedown']

// React Router does not reset scroll position on navigation. Without this,
// opening a new page while scrolled down on the previous one leaves the
// viewport wherever it was, so every route change looks "broken". A link with a
// #hash scrolls to that element instead, once the page has rendered it.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const navigationType = useNavigationType()

  useEffect(() => {
    if (navigationType === 'POP') return undefined // back/forward: let the browser restore scroll position
    window.scrollTo(0, 0)
    let id = ''
    try { id = decodeURIComponent(hash.slice(1)) } catch { /* A malformed #hash just stays at the top. */ }
    if (!id) return undefined

    let frame = 0
    let observer = null
    let settleTimer = 0
    const stop = () => {
      cancelAnimationFrame(frame)
      clearTimeout(settleTimer)
      observer?.disconnect()
      USER_SCROLL_EVENTS.forEach((type) => window.removeEventListener(type, stop))
    }
    USER_SCROLL_EVENTS.forEach((type) => window.addEventListener(type, stop, { passive: true }))

    const giveUpAt = Date.now() + HASH_WAIT_MS
    const findTarget = () => {
      const target = document.getElementById(id)
      if (!target) {
        if (Date.now() < giveUpAt) frame = requestAnimationFrame(findTarget)
        else stop()
        return
      }
      target.scrollIntoView({ block: 'start' })
      observer = new ResizeObserver(() => target.scrollIntoView({ block: 'start' }))
      observer.observe(document.body)
      settleTimer = setTimeout(stop, HASH_SETTLE_MS)
    }
    findTarget()
    return stop
  }, [pathname, hash, navigationType])

  return null
}
