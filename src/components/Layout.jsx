import ConversionTracking from './ConversionTracking'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import FloatingThemeToggle from './FloatingThemeToggle'
import ChatWidget from './aiBuilder/ChatWidget'
import ErrorBoundary from './ErrorBoundary'
import { useStructuredData, SITE_NAME, SITE_URL } from '../hooks/useSeo'
import { COMPANY, CONTACT } from '../data/site'
import { AUTHOR_PAGE_PATH, FOUNDER } from '../data/authors'

// Organization schema mounted once for every public page (Layout persists across
// route changes) - gives Google/AI answer engines a canonical entity to attach
// brand search results, knowledge panels, and business info to.
const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  // Tells Google this is the same brand under the spelling/spacing variants
  // people actually search for - the correct, non-spammy way to broaden brand-
  // name match. There's no legitimate way to force-rank for every case/spacing
  // combination beyond this; Google already normalizes case when matching queries.
  alternateName: ['Webnest', 'Webnest Studio', 'WebnestStudio', 'WebNest'],
  url: SITE_URL,
  logo: `${SITE_URL}/favicon.png`,
  slogan: COMPANY.positioning,
  description: `${SITE_NAME} is a web and AI software development company in ${COMPANY.location}, building websites, AI features and custom software.`,
  email: CONTACT.email,
  telephone: CONTACT.phone,
  address: { '@type': 'PostalAddress', addressLocality: COMPANY.locality, addressRegion: COMPANY.region, addressCountry: COMPANY.countryCode },
  areaServed: [{ '@type': 'City', name: 'Gurugram' }, { '@type': 'Place', name: 'Delhi NCR' }, { '@type': 'Country', name: 'India' }],
  founder: { '@type': 'Person', name: FOUNDER.name, jobTitle: FOUNDER.role, url: `${SITE_URL}${AUTHOR_PAGE_PATH}` },
  // Verified official profiles only.
  sameAs: [CONTACT.instagramHref, CONTACT.linkedinHref, CONTACT.youtubeHref],
}

// Full-screen tools with their own controls where the floating buttons would sit.
const FOCUS_ROUTES = new Set(['/ai-agent'])

export default function Layout() {
  const focused = FOCUS_ROUTES.has(useLocation().pathname.replace(/\/+$/, ''))
  useStructuredData(ORGANIZATION_SCHEMA)
  useStructuredData({ '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL, publisher: { '@id': `${SITE_URL}/#organization` } })

  return (
    <div className="min-h-screen bg-white text-ink-800 dark:bg-ink-950 dark:text-ink-100 transition-colors duration-300">
      <ConversionTracking />
      <Navbar />
      <main>
        {/* Keeps the navbar and footer usable if a page fails; resets on navigation. */}
        <ErrorBoundary>
          <Outlet />
        </ErrorBoundary>
      </main>
      {!focused && <Footer />}
      {!focused && <FloatingThemeToggle />}
      {/* Isolated boundary: if the chat widget crashes, the rest of the site keeps
          working normally - it just quietly disappears instead of taking the page down. */}
      {!focused && (
        <ErrorBoundary fallback={() => null}>
          <ChatWidget />
        </ErrorBoundary>
      )}
    </div>
  )
}
