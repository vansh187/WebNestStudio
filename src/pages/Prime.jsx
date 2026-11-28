import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { FiArrowRight, FiCheck, FiLoader } from 'react-icons/fi'
import { FaCrown } from 'react-icons/fa'
import AssistantPlanCard from '../components/coding/AssistantPlanCard'
import ErrorBoundary from '../components/ErrorBoundary'
import { useAuth } from '../context/AuthContext'
import { PLAN_DAYS, PLAN_RUPEES } from '../lib/codelab/assistantCheckout'
import { useSeo, useStructuredData, SITE_URL } from '../hooks/useSeo'
import { VSCODE_EXTENSION } from '../data/vscodeExtension'
import { ANDROID_APP } from '../data/androidApp'

const INCLUDED = [
  'Ask questions about the code in your playground',
  'Let the agent write, run and fix your project',
  'Works with Web, Python, Java and FastAPI',
  'A separate AI Agent screen, with voice',
  'The WebNest Prime Member badge on your account',
]

// Where WebNest AI runs and what it may do there. Keep in step with the products:
// the VS Code extension is Ask only (see data/vscodeExtension.js).
const PLATFORMS = [
  { name: 'CodeLab playground', where: 'Your browser', modes: 'Ask and Agent', text: 'Ask about the code in your playground, or let the agent write, run and fix your project.' },
  { name: 'AI Agent screen', where: 'Your browser', modes: 'Agent, with voice input', text: 'A full-screen agent with its own Python, Web and Java workspaces. Speak or type what you want built.' },
  { name: VSCODE_EXTENSION.name, where: 'Visual Studio Code', modes: 'Ask only', text: 'Chat, explain, refactor and fix errors in the editor. It never runs commands or changes files by itself: you approve every change.' },
]

const FAQS = [
  ['Is WebNest AI free?', `No. Installing the VS Code extension and using CodeLab without AI are free, but WebNest AI itself needs a WebNest Prime plan: ₹${PLAN_RUPEES} for ${PLAN_DAYS} days.`],
  ['Does the plan renew automatically?', `No. One payment gives ${PLAN_DAYS} days of access and nothing is charged again. When it ends you can buy another plan if you want to continue.`],
  ['Are there usage limits?', `Yes. Each plan includes an allowance of AI usage, measured in tokens. Access ends when the ${PLAN_DAYS} days are over or the allowance is used up, whichever comes first. The exact allowance is in our Terms.`],
  ['What happens to my code and messages?', 'To answer you, your messages and the relevant parts of your project are sent to our server and to third-party AI services. .env and private key files are not sent. Chats stay on your device: in your browser on the website, and on your computer in VS Code. Our servers keep usage records such as token counts, not the text of your messages or code. The one exception is a reply you report: we then receive that reply and the question behind it, linked to your account, so we can review it.'],
  ['Can I get a refund?', 'WebNest AI starts working as soon as payment is confirmed, so payments made on this website are final except in the cases our Refund Policy lists, such as a fault on our side that we cannot fix. Purchases made in the Android app are paid to Google, and only Google Play’s own refund policy applies to them.'],
]

const SIGNUP_LINK = '/login?join=prime'
const LOGIN_LINK = '/login?join=prime&mode=login'

// Becoming a member. Someone who ticked the option while signing up or logging in arrives
// with `payAcceptedAt` in the navigation state, and Razorpay opens by itself.
export default function Prime() {
  useSeo({
    title: `WebNest AI Coding Assistant: WebNest Prime at ₹${PLAN_RUPEES}`,
    description: `WebNest AI writes, runs and fixes code in the CodeLab playground, the AI Agent screen and VS Code. ₹${PLAN_RUPEES} for ${PLAN_DAYS} days, no automatic renewal.`,
    path: '/prime',
  })
  // Describes the offer shown on this page and nothing more: no ratings or reviews.
  const schema = useMemo(() => ({
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'WebNest AI',
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Web browser, Visual Studio Code',
    description: 'An AI coding assistant for the WebNest CodeLab playground, the AI Agent screen and VS Code. Ask questions about your code, or let the agent write, run and fix it.',
    url: `${SITE_URL}/prime`,
    publisher: { '@id': `${SITE_URL}/#organization` },
    offers: { '@type': 'Offer', price: String(PLAN_RUPEES), priceCurrency: 'INR', url: `${SITE_URL}/prime`, description: `${PLAN_DAYS} days of access, no automatic renewal` },
  }), [])
  useStructuredData(schema)

  const { isAuthenticated, initializing } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [autoPayAt] = useState(() => location.state?.payAcceptedAt ?? null)

  // Taken out of the history entry, so a reload or the Back button can't open Razorpay again.
  useEffect(() => {
    if (location.state?.payAcceptedAt) navigate(location.pathname, { replace: true, state: null })
  }, [location.pathname, location.state, navigate])

  return (
    <div className="dark launch-stage relative isolate -mt-22 min-h-screen overflow-hidden text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="launch-spotlight" />
        <div className="launch-beam launch-beam-a" />
        <div className="launch-beam launch-beam-b" />
        <div className="launch-grain" />
      </div>

      <div className="mx-auto grid max-w-6xl items-start gap-12 px-6 pb-24 pt-40 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.36em] text-gold-300 sm:text-xs">
            <FaCrown className="h-3.5 w-3.5" aria-hidden="true" /> WebNest AI membership
          </p>
          <h1 className="launch-metal mt-5 font-display text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl">WebNest Prime</h1>
          <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-ink-200 lg:mx-0">
            WebNest AI, your coding partner in the CodeLab playground. Describe what you want, and watch it get built and run in your browser.
          </p>
          <p className="mt-8 font-display text-5xl font-extrabold">
            ₹{PLAN_RUPEES}<span className="ml-2 text-base font-medium text-ink-300">per month</span>
          </p>
          <ul className="mx-auto mt-8 max-w-md space-y-3 text-left lg:mx-0">
            {INCLUDED.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-ink-200">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-400/15 text-gold-400"><FiCheck className="h-3.5 w-3.5" /></span>
                {item}
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-6 max-w-md text-xs leading-relaxed text-ink-400 lg:mx-0">
            One payment gives {PLAN_DAYS} days and does not renew automatically. Usage limits apply.
          </p>
        </div>

        <div>
          {initializing && (
            <p role="status" className="flex items-center justify-center gap-2 py-16 text-sm text-ink-300"><FiLoader className="h-4 w-4 animate-spin text-gold-400" /> Loading…</p>
          )}
          {!initializing && isAuthenticated && <ErrorBoundary><AssistantPlanCard autoPayAt={autoPayAt} /></ErrorBoundary>}
          {!initializing && !isAuthenticated && (
            <div className="launch-frame rounded-3xl border border-gold-400/40 bg-gradient-to-b from-[#3a362f]/90 to-[#1f1d1a]/95 p-8 text-center shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-10">
              <FaCrown className="mx-auto h-8 w-8 text-gold-400" aria-hidden="true" />
              <h2 className="mt-4 font-display text-2xl font-bold text-white">Join in a minute</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-300">
                Membership belongs to your account. Create one, or sign in, and the secure Razorpay payment opens right after.
              </p>
              <Link to={SIGNUP_LINK} className="launch-cta group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-ink-950">
                Create an account and join <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <p className="mt-4 text-sm text-ink-300">
                Already have an account? <Link to={LOGIN_LINK} className="font-semibold text-gold-400 hover:underline">Sign in</Link>
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-16 px-6 pb-24 lg:px-8">
        <section>
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">Where WebNest AI works</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-ink-300">
            WebNest AI has two modes. <strong className="text-white">Ask</strong> answers questions and suggests code.{' '}
            <strong className="text-white">Agent</strong> edits your files, runs them and fixes the errors it finds. Agent mode works
            with Web, Python, Java and FastAPI projects.
          </p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <thead className="bg-white/5 text-xs uppercase tracking-widest text-gold-300">
                <tr>
                  <th scope="col" className="px-5 py-3">Where</th>
                  <th scope="col" className="px-5 py-3">Runs in</th>
                  <th scope="col" className="px-5 py-3">Modes</th>
                  <th scope="col" className="px-5 py-3">What it does</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-ink-200">
                {PLATFORMS.map((p) => (
                  <tr key={p.name}>
                    <th scope="row" className="px-5 py-4 font-semibold text-white">{p.name}</th>
                    <td className="px-5 py-4">{p.where}</td>
                    <td className="px-5 py-4">{p.modes}</td>
                    <td className="px-5 py-4 leading-relaxed">{p.text}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-ink-300">
            Get <a href={VSCODE_EXTENSION.marketplaceHref} target="_blank" rel="noopener noreferrer" className="font-semibold text-gold-400 hover:underline">{VSCODE_EXTENSION.name} on the Visual Studio Marketplace</a>{' '}
            (free to install; using it needs a plan). WebNest Prime can also be bought in the{' '}
            <a href={ANDROID_APP.playStoreHref} target="_blank" rel="noopener noreferrer" className="font-semibold text-gold-400 hover:underline">{ANDROID_APP.name} Android app on Google Play</a>,
            where Google Play handles the payment.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">Plan details</h2>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Price', `₹${PLAN_RUPEES} per account`],
              ['Length', `${PLAN_DAYS} days from payment`],
              ['Renewal', 'None: it never renews by itself'],
              ['Usage', 'A token allowance; access ends when it runs out'],
            ].map(([term, detail]) => (
              <div key={term} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <dt className="text-xs font-semibold uppercase tracking-widest text-gold-300">{term}</dt>
                <dd className="mt-2 font-semibold text-white">{detail}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-ink-300">
            Full terms: <Link to="/terms-and-conditions#webnest-ai" className="font-semibold text-gold-400 hover:underline">WebNest AI terms</Link>,{' '}
            <Link to="/refund-policy" className="font-semibold text-gold-400 hover:underline">Refund Policy</Link> and{' '}
            <Link to="/privacy-policy" className="font-semibold text-gold-400 hover:underline">Privacy Policy</Link>.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">Questions about WebNest AI</h2>
          <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
            {FAQS.map(([question, answer]) => (
              <div key={question} className="py-5">
                <h3 className="font-semibold text-white">{question}</h3>
                <p className="mt-2 leading-relaxed text-ink-300">{answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
