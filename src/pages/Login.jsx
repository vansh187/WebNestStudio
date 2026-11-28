import { useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { FiMail, FiLock, FiArrowRight, FiEye, FiEyeOff, FiAlertTriangle, FiLoader, FiCheck } from 'react-icons/fi'
import Logo from '../components/Logo'
import Reveal from '../components/Reveal'
import HeroVideo from '../components/HeroVideo'
import NeuralBackdrop from '../components/NeuralBackdrop'
import PrimeOption, { PrimeAdvert } from '../components/PrimeOption'
import ErrorBoundary from '../components/ErrorBoundary'
import BackButton from '../components/coding/BackButton'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { signup as signupApi, resendOtp, resetPassword } from '../api/auth'
import { PLAN_RUPEES } from '../lib/codelab/assistantCheckout'
import { getErrorDetail, applyFieldErrors } from '../lib/apiClient'
import {
  signupSchema, loginSchema, otpSchema, forgotPasswordEmailSchema, resetPasswordSchema,
} from '../schemas/leadSchemas'
import { useSeo } from '../hooks/useSeo'
import { trackEvent } from '../lib/analytics'

// What an account gives you; shown beside the form on wide screens.
const PERKS = [
  'Track the status of your project with us',
  'Save your coding projects and pick them up anywhere',
  'Follow your progress through every course',
]

const PRIME_PATH = '/prime'

const BACK_BUTTON = 'rounded-full border border-gold-400/50 bg-ink-950/50 px-4 font-semibold text-gold-400! backdrop-blur hover:border-gold-400 hover:bg-gold-400 hover:text-ink-950!'

function roleHome(role) {
  if (role === 'admin') return '/admin'
  return '/'
}

function Banner({ message, tone = 'error', action }) {
  if (!message) return null
  const toneClass = tone === 'error'
    ? 'border-red-400/40 bg-red-400/10 text-red-500'
    : 'border-gold-400/40 bg-gold-400/10 text-gold-600 dark:text-gold-400'
  return (
    <div className={`flex items-start gap-2 rounded-xl border px-4 py-3 text-sm ${toneClass}`}>
      <FiAlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
      <div>
        <p>{message}</p>
        {action}
      </div>
    </div>
  )
}

function LoginForm({ onSwitchToSignup, onNeedsVerification, onForgotPassword, primeAt, onPrimeChange, joinPrime }) {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [banner, setBanner] = useState(null)
  const {
    register, handleSubmit, formState: { errors, isSubmitting }, getValues,
  } = useForm({ resolver: zodResolver(loginSchema) })

  const onSubmit = async (values) => {
    setBanner(null)
    const result = await login(values)
    if (result.ok) {
      if (primeAt) {
        navigate(PRIME_PATH, { replace: true, state: { payAcceptedAt: primeAt } })
        return
      }
      // Came from the Prime page without ticking the box: back there, with nothing charged.
      const returnLocation = location.state?.from
      const from = joinPrime
        ? PRIME_PATH
        : returnLocation?.pathname
          ? `${returnLocation.pathname}${returnLocation.search || ''}${returnLocation.hash || ''}`
          : null
      navigate(from || roleHome(result.user.role), { replace: true })
      return
    }
    if (result.message?.toLowerCase().includes('verify')) {
      onNeedsVerification(getValues('email'), getValues('password'))
      return
    }
    setBanner('Invalid email or password.')
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5 lg:mt-3 lg:space-y-3">
      <Banner message={banner} />
      <div>
        <label htmlFor="email" className="text-sm font-medium text-ink-700 dark:text-ink-200">
          Email Address
        </label>
        <div className="relative mt-2">
          <FiMail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <input
            id="email"
            type="email"
            {...register('email')}
            placeholder="jane@company.com"
            className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-transparent py-3 pl-11 pr-4 text-sm text-ink-900 dark:text-white placeholder:text-ink-400 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/30"
          />
        </div>
        {errors.email && <p className="mt-1.5 text-xs font-medium text-red-500">{errors.email.message}</p>}
      </div>

      <PasswordField register={register} error={errors.password} />

      <div className="-mt-3 text-right">
        <button type="button" onClick={onForgotPassword} className="text-sm font-semibold text-gold-500 hover:underline">
          Forgot password?
        </button>
      </div>

      <ErrorBoundary fallback={() => null}><PrimeOption acceptedAt={primeAt} onChange={onPrimeChange} disabled={isSubmitting} /></ErrorBoundary>

      <button
        type="submit"
        disabled={isSubmitting}
        className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ink-900 dark:bg-gold-400 px-6 py-3.5 text-sm font-semibold text-white dark:text-ink-950 transition-transform hover:scale-[1.02] disabled:opacity-60"
      >
        {isSubmitting ? <FiLoader className="h-4 w-4 animate-spin" /> : (
          <>
            {primeAt ? `Sign In and Pay ₹${PLAN_RUPEES}` : 'Sign In'}
            <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </>
        )}
      </button>

      <p className="text-center text-sm text-ink-500 dark:text-ink-300">
        Don't have an account?{' '}
        <button type="button" onClick={onSwitchToSignup} className="font-semibold text-gold-500 hover:underline">
          Sign up
        </button>
      </p>
    </form>
  )
}

function PasswordField({ register, error, name = 'password', label = 'Password' }) {
  const [showPassword, setShowPassword] = useState(false)
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium text-ink-700 dark:text-ink-200">
        {label}
      </label>
      <div className="relative mt-2">
        <FiLock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
        <input
          id={name}
          type={showPassword ? 'text' : 'password'}
          {...register(name)}
          placeholder="••••••••"
          className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-transparent py-3 pl-11 pr-11 text-sm text-ink-900 dark:text-white placeholder:text-ink-400 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/30"
        />
        <button
          type="button"
          onClick={() => setShowPassword((v) => !v)}
          aria-label={showPassword ? 'Hide password' : 'Show password'}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-ink-400 hover:text-gold-500"
        >
          {showPassword ? <FiEyeOff className="h-4 w-4" /> : <FiEye className="h-4 w-4" />}
        </button>
      </div>
      {error && <p className="mt-1.5 text-xs font-medium text-red-500">{error.message}</p>}
    </div>
  )
}

function SignupForm({ onSwitchToLogin, onSignedUp, primeAt, onPrimeChange }) {
  const [banner, setBanner] = useState(null)
  const [duplicateEmail, setDuplicateEmail] = useState(false)
  const {
    register, handleSubmit, formState: { errors, isSubmitting }, setError,
  } = useForm({ resolver: zodResolver(signupSchema) })

  const onSubmit = async (values) => {
    setBanner(null)
    setDuplicateEmail(false)
    try {
      const payload = { ...values, phone_number: values.phone_number || undefined }
      await signupApi(payload)
      onSignedUp(values.email, values.password)
    } catch (error) {
      if (error.response?.status === 409) {
        setDuplicateEmail(true)
        setError('email', { type: 'server', message: 'An account with this email already exists' })
        return
      }
      const mapped = applyFieldErrors(error, setError)
      if (!mapped) setBanner(getErrorDetail(error, 'Could not create your account. Please try again.'))
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5 lg:mt-3 lg:space-y-3">
      <Banner message={banner} />
      <div className="space-y-5 lg:grid lg:grid-cols-2 lg:gap-3 lg:space-y-0">
      <div>
        <label htmlFor="full_name" className="text-sm font-medium text-ink-700 dark:text-ink-200">
          Full Name
        </label>
        <input
          id="full_name"
          type="text"
          {...register('full_name')}
          placeholder="Jane Doe"
          className="mt-2 w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-transparent px-4 py-3 text-sm text-ink-900 dark:text-white placeholder:text-ink-400 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/30"
        />
        {errors.full_name && <p className="mt-1.5 text-xs font-medium text-red-500">{errors.full_name.message}</p>}
      </div>

      <div>
        <label htmlFor="email" className="text-sm font-medium text-ink-700 dark:text-ink-200">
          Email Address
        </label>
        <div className="relative mt-2">
          <FiMail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <input
            id="email"
            type="email"
            {...register('email')}
            placeholder="jane@company.com"
            className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-transparent py-3 pl-11 pr-4 text-sm text-ink-900 dark:text-white placeholder:text-ink-400 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/30"
          />
        </div>
        {errors.email && (
          <p className="mt-1.5 text-xs font-medium text-red-500">
            {errors.email.message}
            {duplicateEmail && (
              <>
                {' '}
                <button type="button" onClick={onSwitchToLogin} className="underline">
                  Log in instead?
                </button>
              </>
            )}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="phone_number" className="text-sm font-medium text-ink-700 dark:text-ink-200">
          Phone Number <span className="text-ink-400">(optional)</span>
        </label>
        <input
          id="phone_number"
          type="tel"
          {...register('phone_number')}
          placeholder="9876543210"
          className="mt-2 w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-transparent px-4 py-3 text-sm text-ink-900 dark:text-white placeholder:text-ink-400 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/30"
        />
      </div>

      <PasswordField register={register} error={errors.password} />
      </div>
      <p className="-mt-3 text-xs text-ink-400">Must be 8–72 characters.</p>

      <ErrorBoundary fallback={() => null}><PrimeOption acceptedAt={primeAt} onChange={onPrimeChange} disabled={isSubmitting} /></ErrorBoundary>

      <button
        type="submit"
        disabled={isSubmitting}
        className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ink-900 dark:bg-gold-400 px-6 py-3.5 text-sm font-semibold text-white dark:text-ink-950 transition-transform hover:scale-[1.02] disabled:opacity-60"
      >
        {isSubmitting ? <FiLoader className="h-4 w-4 animate-spin" /> : (
          <>
            {primeAt ? `Create Account and Pay ₹${PLAN_RUPEES}` : 'Create Account'}
            <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </>
        )}
      </button>

      <p className="text-center text-sm text-ink-500 dark:text-ink-300">
        Already have an account?{' '}
        <button type="button" onClick={onSwitchToLogin} className="font-semibold text-gold-500 hover:underline">
          Sign in
        </button>
      </p>
    </form>
  )
}

function OtpForm({ email, purpose, onVerified, onSwitchToLogin, primeAt }) {
  const { verifyOtp } = useAuth()
  const toast = useToast()
  const [banner, setBanner] = useState(null)
  const [resending, setResending] = useState(false)
  const {
    register, handleSubmit, formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(otpSchema) })

  const onSubmit = async ({ otp_code }) => {
    setBanner(null)
    const result = await verifyOtp({ email, otp_code, purpose })
    if (result.ok) {
      await onVerified()
      return
    }
    setBanner(result.message)
  }

  const handleResend = async () => {
    setResending(true)
    setBanner(null)
    try {
      const result = await resendOtp({ email, purpose })
      toast.info(result?.message || 'A new verification code has been sent to your email.')
    } catch (error) {
      const status = error.response?.status
      if (status === 429) {
        // Cooldown in effect — surface the backend's "wait Ns" message directly.
        setBanner(getErrorDetail(error, 'Please wait before requesting another code.'))
      } else if (status === 404) {
        setBanner('No account found with this email.')
      } else if (status === 422) {
        setBanner(getErrorDetail(error, 'This account is already verified.'))
      } else {
        toast.error(getErrorDetail(error, 'Could not resend the code.'))
      }
    } finally {
      setResending(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5 lg:mt-3 lg:space-y-3">
      <Banner message={banner} />
      <p className="text-sm text-ink-500 dark:text-ink-300">
        We sent a 6-digit code to <span className="font-semibold text-ink-900 dark:text-white">{email}</span>.
        {primeAt && ' Once it is verified, the secure Razorpay payment opens for your Prime membership.'}
      </p>
      <div>
        <label htmlFor="otp_code" className="text-sm font-medium text-ink-700 dark:text-ink-200">
          Verification Code
        </label>
        <input
          id="otp_code"
          type="text"
          inputMode="numeric"
          maxLength={6}
          {...register('otp_code')}
          placeholder="123456"
          className="mt-2 w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-transparent px-4 py-3 text-center text-lg tracking-[0.5em] text-ink-900 dark:text-white placeholder:tracking-normal placeholder:text-ink-400 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/30"
        />
        {errors.otp_code && <p className="mt-1.5 text-xs font-medium text-red-500">{errors.otp_code.message}</p>}
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ink-900 dark:bg-gold-400 px-6 py-3.5 text-sm font-semibold text-white dark:text-ink-950 transition-transform hover:scale-[1.02] disabled:opacity-60"
      >
        {isSubmitting ? <FiLoader className="h-4 w-4 animate-spin" /> : primeAt ? `Verify and Pay ₹${PLAN_RUPEES}` : 'Verify & Continue'}
      </button>
      <div className="flex items-center justify-between text-sm">
        <button
          type="button"
          onClick={handleResend}
          disabled={resending}
          className="font-semibold text-gold-500 hover:underline disabled:opacity-60"
        >
          {resending ? 'Resending…' : 'Resend code'}
        </button>
        <button type="button" onClick={onSwitchToLogin} className="text-ink-500 hover:underline dark:text-ink-300">
          Back to sign in
        </button>
      </div>
    </form>
  )
}

function ForgotPasswordForm({ onDone, onSwitchToLogin }) {
  const toast = useToast()
  const [step, setStep] = useState('email') // 'email' | 'reset'
  const [email, setEmail] = useState('')
  const [banner, setBanner] = useState(null)
  const [resending, setResending] = useState(false)

  const emailForm = useForm({ resolver: zodResolver(forgotPasswordEmailSchema) })
  const resetForm = useForm({ resolver: zodResolver(resetPasswordSchema) })

  const onSendCode = async ({ email: submittedEmail }) => {
    setBanner(null)
    try {
      await resendOtp({ email: submittedEmail, purpose: 'password_reset' })
      setEmail(submittedEmail)
      setStep('reset')
      toast.info('A verification code has been sent to your email.')
    } catch (error) {
      const status = error.response?.status
      if (status === 404) {
        emailForm.setError('email', { type: 'server', message: 'No account found with this email' })
      } else if (status === 429) {
        setBanner(getErrorDetail(error, 'Please wait before requesting another code.'))
      } else {
        setBanner(getErrorDetail(error, 'Could not send a verification code.'))
      }
    }
  }

  const onResetPassword = async ({ otp_code, new_password }) => {
    setBanner(null)
    try {
      await resetPassword({ email, otp_code, new_password })
      toast.info('Your password has been updated. Please sign in.')
      onDone()
    } catch (error) {
      setBanner(getErrorDetail(error, 'Invalid or expired code.'))
    }
  }

  const handleResend = async () => {
    setResending(true)
    setBanner(null)
    try {
      await resendOtp({ email, purpose: 'password_reset' })
      toast.info('A new verification code has been sent to your email.')
    } catch (error) {
      setBanner(getErrorDetail(error, 'Could not resend the code.'))
    } finally {
      setResending(false)
    }
  }

  if (step === 'email') {
    return (
      <form onSubmit={emailForm.handleSubmit(onSendCode)} className="mt-8 space-y-5 lg:mt-3 lg:space-y-3">
        <Banner message={banner} />
        <p className="text-sm text-ink-500 dark:text-ink-300">
          Enter your account email and we'll send you a verification code to reset your password.
        </p>
        <div>
          <label htmlFor="forgot_email" className="text-sm font-medium text-ink-700 dark:text-ink-200">
            Email Address
          </label>
          <div className="relative mt-2">
            <FiMail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
            <input
              id="forgot_email"
              type="email"
              {...emailForm.register('email')}
              placeholder="jane@company.com"
              className="w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-transparent py-3 pl-11 pr-4 text-sm text-ink-900 dark:text-white placeholder:text-ink-400 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/30"
            />
          </div>
          {emailForm.formState.errors.email && (
            <p className="mt-1.5 text-xs font-medium text-red-500">{emailForm.formState.errors.email.message}</p>
          )}
        </div>
        <button
          type="submit"
          disabled={emailForm.formState.isSubmitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ink-900 dark:bg-gold-400 px-6 py-3.5 text-sm font-semibold text-white dark:text-ink-950 transition-transform hover:scale-[1.02] disabled:opacity-60"
        >
          {emailForm.formState.isSubmitting ? <FiLoader className="h-4 w-4 animate-spin" /> : 'Send Code'}
        </button>
        <p className="text-center text-sm">
          <button type="button" onClick={onSwitchToLogin} className="text-ink-500 hover:underline dark:text-ink-300">
            Back to sign in
          </button>
        </p>
      </form>
    )
  }

  return (
    <form onSubmit={resetForm.handleSubmit(onResetPassword)} className="mt-8 space-y-5 lg:mt-3 lg:space-y-3">
      <Banner message={banner} />
      <p className="text-sm text-ink-500 dark:text-ink-300">
        Enter the 6-digit code sent to <span className="font-semibold text-ink-900 dark:text-white">{email}</span>{' '}
        along with your new password.
      </p>
      <div>
        <label htmlFor="reset_otp_code" className="text-sm font-medium text-ink-700 dark:text-ink-200">
          Verification Code
        </label>
        <input
          id="reset_otp_code"
          type="text"
          inputMode="numeric"
          maxLength={6}
          {...resetForm.register('otp_code')}
          placeholder="123456"
          className="mt-2 w-full rounded-xl border border-ink-200 dark:border-ink-700 bg-transparent px-4 py-3 text-center text-lg tracking-[0.5em] text-ink-900 dark:text-white placeholder:tracking-normal placeholder:text-ink-400 focus:border-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400/30"
        />
        {resetForm.formState.errors.otp_code && (
          <p className="mt-1.5 text-xs font-medium text-red-500">{resetForm.formState.errors.otp_code.message}</p>
        )}
      </div>

      <PasswordField register={resetForm.register} error={resetForm.formState.errors.new_password} name="new_password" />
      <p className="-mt-3 text-xs text-ink-400">Must be 8–72 characters.</p>

      <button
        type="submit"
        disabled={resetForm.formState.isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ink-900 dark:bg-gold-400 px-6 py-3.5 text-sm font-semibold text-white dark:text-ink-950 transition-transform hover:scale-[1.02] disabled:opacity-60"
      >
        {resetForm.formState.isSubmitting ? <FiLoader className="h-4 w-4 animate-spin" /> : 'Update Password'}
      </button>
      <div className="flex items-center justify-between text-sm">
        <button
          type="button"
          onClick={handleResend}
          disabled={resending}
          className="font-semibold text-gold-500 hover:underline disabled:opacity-60"
        >
          {resending ? 'Resending…' : 'Resend code'}
        </button>
        <button type="button" onClick={onSwitchToLogin} className="text-ink-500 hover:underline dark:text-ink-300">
          Back to sign in
        </button>
      </div>
    </form>
  )
}

export default function Login() {
  useSeo({ title: 'Login', noindex: true, path: '/login' })

  const { login } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const joinPrime = searchParams.get('join') === 'prime'
  // /login?join=prime comes from the WebNest Prime page. The box is still theirs to tick.
  const [view, setView] = useState(joinPrime && searchParams.get('mode') !== 'login' ? 'signup' : 'login')
  const [pendingEmail, setPendingEmail] = useState('')
  const [purpose, setPurpose] = useState('signup')
  const [primeAt, setPrimeAt] = useState(null)
  // Only when Prime was chosen, so nobody has to sign in again before paying. In memory, and
  // dropped as soon as it is used or the user leaves the code step.
  const signupLogin = useRef(null)

  const goToCode = (email, password, nextPurpose) => {
    signupLogin.current = primeAt ? { email, password } : null
    setPendingEmail(email)
    setPurpose(nextPurpose)
    setView('otp')
  }

  const onVerified = async () => {
    // A sign-up counts once its email is verified, tagged by the Prime option they chose.
    if (purpose === 'signup') trackEvent('product_signup', { source: primeAt ? 'prime' : 'account' })
    const credentials = signupLogin.current
    signupLogin.current = null
    if (primeAt && credentials) {
      const result = await login(credentials)
      if (result.ok) {
        navigate(PRIME_PATH, { replace: true, state: { payAcceptedAt: primeAt } })
        return
      }
      toast.info('Your email is verified. Please sign in to continue to your Prime membership.')
    }
    setView('login')
  }

  const backToLogin = () => {
    signupLogin.current = null
    setView('login')
  }

  const titles = {
    login: { title: 'Welcome back', subtitle: 'Sign in to track your project and collaborate with our team.' },
    signup: { title: 'Create your account', subtitle: 'Join WebNest Studio to start and follow your project.' },
    otp: { title: 'Verify your email', subtitle: 'One quick step before you can sign in.' },
    forgot: { title: 'Reset your password', subtitle: 'We\'ll email you a code to confirm it\'s you.' },
  }

  return (
    // Always dark: the "dark" class switches the forms below to their dark styling.
    <div className="dark relative flex min-h-screen items-center overflow-hidden bg-night px-6 py-20 text-ink-100 lg:px-8 lg:py-2">
      <HeroVideo dim={false}><NeuralBackdrop /></HeroVideo>
      {/* Warm light from the top right, so the page reads as lit, not flat black. */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[42rem] w-[42rem] rounded-full bg-gold-400/20 blur-[120px]" />
      <BackButton
        fallback="/"
        className={`absolute left-6 top-6 z-10 lg:hidden ${BACK_BUTTON}`}
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-start gap-14 lg:grid-cols-2 lg:items-center">
      <div className="hidden lg:block lg:self-start">
        <div className="flex items-center justify-between gap-4">
          <Logo size="md" />
          <BackButton fallback="/" className={BACK_BUTTON} />
        </div>

        {/* The WebNest AI launch, for people about to sign in or sign up. */}
        <div className="mt-5">
          <ErrorBoundary fallback={() => null}><PrimeAdvert /></ErrorBoundary>
        </div>

        <p className="mt-5 font-display text-2xl font-extrabold leading-[1.25] tracking-tight text-white xl:text-3xl">
          <span className="block whitespace-nowrap">Where brands go digital</span>
          <span className="block whitespace-nowrap">and developers <span className="text-gradient-gold">are born.</span></span>
        </p>

        {/* Only on screens tall enough to show it all without scrolling. */}
        <div className="hidden [@media(min-height:860px)]:block">
        <ul className="mt-8 space-y-4">
          {PERKS.map((perk) => (
            <li key={perk} className="flex items-center gap-3 text-ink-200">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-400/15 text-gold-400"><FiCheck className="h-4 w-4" /></span>
              {perk}
            </li>
          ))}
        </ul>
        </div>
      </div>

      {/* On wide screens the card is wider and tighter, so the form and the Prime terms fit without scrolling. */}
      <Reveal className="relative mx-auto w-full max-w-md lg:max-w-lg">
        <div className="rounded-3xl border border-gold-400/40 bg-gradient-to-b from-[#3a362f]/90 to-[#1f1d1a]/95 [&_input]:border-white/20 [&_input]:bg-black/25 lg:[&_input]:py-2 lg:[&_button[type=submit]]:py-2.5 p-8 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-10 lg:p-5">
          <div className="flex justify-center lg:hidden">
            <Logo size="lg" />
          </div>

          <div className="mt-8 text-center lg:mt-0">
            <h1 className="font-display text-2xl font-bold text-ink-900 lg:text-xl dark:text-white">
              {titles[view].title}
            </h1>
            <p className="mt-2 text-sm text-ink-500 lg:mt-1 dark:text-ink-300">{titles[view].subtitle}</p>
          </div>

          {view === 'login' && (
            <LoginForm
              onSwitchToSignup={() => setView('signup')}
              onNeedsVerification={(email, password) => goToCode(email, password, 'login')}
              onForgotPassword={() => setView('forgot')}
              joinPrime={joinPrime}
              primeAt={primeAt}
              onPrimeChange={setPrimeAt}
            />
          )}

          {view === 'signup' && (
            <SignupForm
              onSwitchToLogin={() => setView('login')}
              onSignedUp={(email, password) => goToCode(email, password, 'signup')}
              primeAt={primeAt}
              onPrimeChange={setPrimeAt}
            />
          )}

          {view === 'otp' && (
            <OtpForm
              email={pendingEmail}
              purpose={purpose}
              onVerified={onVerified}
              onSwitchToLogin={backToLogin}
              primeAt={primeAt}
            />
          )}

          {view === 'forgot' && (
            <ForgotPasswordForm
              onDone={() => setView('login')}
              onSwitchToLogin={() => setView('login')}
            />
          )}
        </div>

        <p className="mt-6 text-center text-sm text-ink-400 lg:mt-2">
          <Link to="/" className="hover:text-gold-400">← Back to homepage</Link>
        </p>
      </Reveal>
      </div>
    </div>
  )
}
