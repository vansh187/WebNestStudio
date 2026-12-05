import { Link } from 'react-router-dom'
import { FaLinkedinIn } from 'react-icons/fa'
import { FiArrowRight } from 'react-icons/fi'
import BackButton from '../components/coding/BackButton'
import Breadcrumbs from '../components/Breadcrumbs'
import { useSeo, SITE_NAME } from '../hooks/useSeo'
import { SAMPLE_COURSES } from '../data/codelabDefaults'
import { AUTHOR_PAGE_PATH, STUDIO_LEAD, TEAM_AUTHOR } from '../data/authors'
import { COMPANY } from '../data/site'

const EDITORIAL_POINTS = [
  'Each lesson explains one concept, then shows it in code with the output you should expect to see.',
  'Examples that run in the browser open directly in WebNest CodeLab, so you can change them and compare results.',
  'Lessons are grouped into courses and ordered so that each one builds on the previous topic.',
  'If you spot a mistake or something unclear, write to us and we will correct the lesson.',
]

export default function Authors() {
  useSeo({
    title: 'About the Authors - WebNest Studio Engineering Team',
    description: 'Who writes the WebNest Learn tutorials: the WebNest Studio engineering team. How lessons are written and how to reach us.',
    path: AUTHOR_PAGE_PATH,
  })


  return (
    <div className="mx-auto max-w-4xl px-6 py-10 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Learn', to: '/learn' }, { label: 'Authors', to: AUTHOR_PAGE_PATH }]} />
      <BackButton fallback="/learn" />

      <h1 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
        {TEAM_AUTHOR.name}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-ink-500 dark:text-ink-300">{TEAM_AUTHOR.tagline}</p>
      <p className="mt-4 leading-relaxed text-ink-600 dark:text-ink-200">
        The tutorials on WebNest Learn are written and maintained by the engineers at {SITE_NAME}, an IT
        consultancy that builds websites, AI integrations and full-stack software. We teach the same
        technologies we use for client work: React on the front end, Java, Spring Boot and Python on the
        back end, and SQL databases underneath.
      </p>

      <section aria-labelledby="build-with-us" className="mt-10 rounded-2xl border border-gold-400/30 bg-gold-400/5 p-6 sm:p-8">
        <h2 id="build-with-us" className="font-display text-2xl font-bold text-ink-900 dark:text-white">Build with us</h2>
        <p className="mt-3 leading-relaxed text-ink-600 dark:text-ink-200">
          {SITE_NAME} is a web and AI software development company in {COMPANY.location}. The engineers who write
          these lessons build websites, AI integrations and full-stack software for clients with the same
          stack they teach: React on the front end, Java, Spring Boot and Python on the back end, and SQL
          databases underneath. {COMPANY.serviceArea}
        </p>
        <p className="mt-3 leading-relaxed text-ink-600 dark:text-ink-200">
          Tell {SITE_NAME} what you want to build and we will reply with next steps.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-5 py-2.5 font-semibold text-ink-950 transition-transform hover:scale-105">
            Start a project <FiArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/services" className="font-semibold text-gold-600 underline dark:text-gold-400">Our services</Link>
          <Link to="/portfolio" className="font-semibold text-gold-600 underline dark:text-gold-400">Our work</Link>
          <Link to="/our-story" className="font-semibold text-gold-600 underline dark:text-gold-400">Our story</Link>
          <a href={STUDIO_LEAD.linkedinHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-ink-700 hover:text-gold-500 dark:text-ink-100">
            <FaLinkedinIn className="h-4 w-4" /> LinkedIn
          </a>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold text-ink-900 dark:text-white">How we write lessons</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed text-ink-600 dark:text-ink-200">
          {EDITORIAL_POINTS.map((point) => <li key={point}>{point}</li>)}
        </ul>
        <p className="mt-4 text-ink-600 dark:text-ink-200">
          Corrections and questions: send them through the{' '}
          <Link to="/contact" className="font-semibold text-gold-600 underline dark:text-gold-400">contact form</Link>.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold text-ink-900 dark:text-white">Courses by this team</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {SAMPLE_COURSES.map((course) => (
            <li key={course.slug}>
              <Link to={`/learn/${course.slug}`} className="block rounded-xl border border-ink-200 p-4 hover:border-gold-400 dark:border-ink-800">
                <span className="font-semibold text-ink-900 dark:text-white">{course.title}</span>
                <span className="mt-1 block text-xs font-semibold uppercase tracking-widest text-ink-400">{course.level} · {course.lessons_count} lessons</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
