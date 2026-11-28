import { SERVICE_DIRECTORY } from '../data/commercialPages'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FiGlobe, FiCpu, FiLayers, FiDatabase, FiShare2, FiServer, FiCloud, FiArrowRight, FiCheckCircle,
} from 'react-icons/fi'
import Reveal from '../components/Reveal'
import HeroVideo from '../components/HeroVideo'
import SectionHeading from '../components/SectionHeading'
import { SkeletonGrid } from '../components/states/Skeleton'
import { ErrorState } from '../components/states/StateViews'
import BackButton from '../components/coding/BackButton'
import { TECH_CATEGORIES } from '../data/techStackDetails'
import { getServices } from '../api/content'
import { getErrorDetail } from '../lib/apiClient'
import { useSeo } from '../hooks/useSeo'

// Files live in public/media (see HeroVideo for the expected names).
const HERO_VIDEO = '/media/services-hero'

const ICON_CYCLE =[FiGlobe, FiCpu, FiLayers, FiDatabase, FiShare2, FiServer]
const CATEGORY_ICONS = { FiGlobe, FiCpu, FiCloud, FiDatabase, FiShare2, FiServer }

const LANGUAGES = [
  'English', 'Hindi', 'Spanish', 'French', 'German', 'Arabic', 'Mandarin', 'Portuguese', 'Japanese',
]

export default function Services() {
  useSeo({
    title: 'Software Development & AI Services',
    description:
      'Custom software, website, CRM and AI development services from WebNest Studio in Gurugram, plus the technology stack behind them: React, Java, Spring Boot, Python and more.',
    path: '/services',
  })

  const [services, setServices] = useState(null)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let cancelled = false
    setServices(null)
    setError(null)
    getServices()
      .then((data) => { if (!cancelled) setServices(data) })
      .catch((err) => { if (!cancelled) setError(getErrorDetail(err, 'Could not load our services right now.')) })
    return () => { cancelled = true }
  }, [reloadKey])

  return (
    <div>
      {/* -mt-22 pulls the hero up under the floating navbar (see Navbar). */}
      <section className="relative -mt-22 flex min-h-[80vh] items-center justify-center overflow-hidden bg-ink-950 px-6 pb-24 pt-44 text-center lg:px-8">
        <HeroVideo base={HERO_VIDEO} />
        <BackButton
          fallback="/"
          className="absolute left-6 top-28 z-10 rounded-full border border-gold-400/50 bg-ink-950/50 px-4 font-semibold text-gold-400! backdrop-blur hover:border-gold-400 hover:bg-gold-400 hover:text-ink-950! lg:left-8"
        />
        <div className="relative">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold-400">
              Services
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.2] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Software Development &amp; <span className="text-gradient-gold">AI Services</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-200">
              Every layer of your digital stack, handled: from customer-facing websites to the
              APIs, databases and AI features running behind them.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link to="/contact" className="group inline-flex items-center gap-2 rounded-full bg-gold-400 px-6 py-3 text-sm font-semibold text-ink-950 transition-transform hover:scale-105">
                Start a project <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link to="/portfolio" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:border-gold-400 hover:text-gold-400">
                See our work
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-gold-400/10 dark:bg-ink-900/40"><div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <h2 className="text-2xl font-semibold">Explore our development services</h2>
        <p className="mt-3 text-ink-500 dark:text-ink-300">Based in Gurugram, Haryana, WebNest Studio helps businesses across Delhi NCR, India and abroad plan, build and integrate software.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{SERVICE_DIRECTORY.map((service) => <Link key={service.to} to={service.to} className="rounded-xl border border-ink-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-gold-400 hover:shadow-md dark:border-ink-800 dark:bg-ink-950"><h3 className="font-semibold">{service.title}</h3><p className="mt-3 text-sm text-ink-500 dark:text-ink-300">{service.summary}</p><span className="mt-4 block text-sm font-semibold text-gold-600 dark:text-gold-400">Explore service</span></Link>)}</div>
        <p className="mt-6 text-sm text-ink-500 dark:text-ink-300">See how we approach real builds in our <Link to="/case-studies" className="font-semibold text-gold-600 underline dark:text-gold-400">engineering case studies</Link>.</p>
      </div></section>
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        {services === null && !error && <SkeletonGrid count={4} columns="md:grid-cols-2" />}
        {error && <ErrorState message={error} onRetry={() => setReloadKey((k) => k + 1)} />}
        {services && services.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2">
            {services.map((s, i) => {
              const Icon = ICON_CYCLE[i % ICON_CYCLE.length]
              return (
                <Reveal key={s.id ?? s.slug} delay={i * 0.06}>
                  <div id={s.slug} className="flex h-full scroll-mt-24 gap-5 rounded-2xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900/40 p-7">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-400/10 text-gold-500">
                      {s.icon_url ? <img src={s.icon_url} alt="" className="h-6 w-6" /> : <Icon className="h-6 w-6" />}
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-ink-900 dark:text-white">
                        {s.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-500 dark:text-ink-300">
                        {s.full_description || s.short_description}
                      </p>
                      {s.tech_tags?.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {s.tech_tags.map((tag) => (
                            <span key={tag} className="rounded-full bg-gold-400/10 px-2.5 py-1 text-xs font-semibold text-gold-500">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        )}
      </section>

      {/* Always dark, to break up the page; "dark" switches the cards inside too. */}
      <section id="stack" className="dark scroll-mt-24 bg-ink-950 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Specializations"
            title="The technology stack we build on"
            description="Our engineers specialize in a focused, battle-tested set of technologies — chosen because they scale."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TECH_CATEGORIES.map((cat, i) => {
              const Icon = CATEGORY_ICONS[cat.icon]
              return (
                <Reveal key={cat.title} delay={i * 0.07}>
                  <div id={`stack-${cat.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} className="h-full scroll-mt-24 rounded-2xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900/60 p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-400/10 text-gold-500">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-ink-900 dark:text-white">
                      {cat.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-500 dark:text-ink-300">
                      {cat.description}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {cat.technologies.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-ink-700 dark:text-ink-200">
                          <FiCheckCircle className="h-4 w-4 shrink-0 text-gold-400" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <SectionHeading
          eyebrow="Multi-Language Websites"
          title="Build your website in any language"
          description="We design and develop multi-language websites so you can reach your audience wherever they are — request any of the languages below, or ask for one that isn't listed."
        />
        <Reveal delay={0.1} className="mt-10 flex flex-wrap justify-center gap-3">
          {LANGUAGES.map((l) => (
            <span
              key={l}
              className="rounded-full border border-ink-200 dark:border-ink-700 px-4 py-2 text-sm font-medium text-ink-600 dark:text-ink-200"
            >
              {l}
            </span>
          ))}
          <span className="rounded-full border border-dashed border-gold-400 px-4 py-2 text-sm font-medium text-gold-500">
            + Your language
          </span>
        </Reveal>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-24 text-center lg:px-8">
        <Reveal>
          <div className="rounded-3xl border border-gold-400/40 bg-ink-950 p-10 shadow-xl">
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Not sure which stack fits your project?
            </h2>
            <p className="mt-3 text-ink-300">
              Tell us your goals — we'll recommend the right technology, timeline, and budget.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold-400 px-7 py-3.5 text-sm font-semibold text-ink-950 transition-transform hover:scale-105"
            >
              Talk to Our Team
              <FiArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
