import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Check,
  AlertCircle,
  Loader2,
  ShieldCheck,
  Layers,
  Info,
} from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { NATURAL_EASE } from './MotionPrimitives';

interface LoginPageProps {
  onBackHome: () => void;
}

type AuthView = 'login' | 'forgot' | 'register';

export const LoginPage: React.FC<LoginPageProps> = ({ onBackHome }) => {
  const [view, setView] = useState<AuthView>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uiNotice, setUiNotice] = useState<string | null>(null);
  const [errors, setErrors] = useState<{
    fullName?: string;
    email?: string;
    password?: string;
  }>({});

  const prefersReducedMotion = useReducedMotion();

  const clearStateForView = (nextView: AuthView) => {
    setView(nextView);
    setErrors({});
    setUiNotice(null);
    setIsSubmitting(false);
  };

  const labelClass = (field: string) =>
    `block text-sm font-semibold mb-1.5 transition-colors duration-150 ${
      focusedField === field ? 'text-[#2563EB]' : 'text-[#172554]'
    }`;

  const validateLogin = () => {
    const nextErrors: { email?: string; password?: string } = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    if (!password || password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }
    return nextErrors;
  };

  const validateForgot = () => {
    const nextErrors: { email?: string } = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter the email associated with your workspace.';
    }
    return nextErrors;
  };

  const validateRegister = () => {
    const nextErrors: { fullName?: string; email?: string; password?: string } = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    if (!password || password.length < 8) {
      nextErrors.password = 'Choose a password of at least 8 characters.';
    }
    return nextErrors;
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateLogin();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setUiNotice(null);
      return;
    }

    setErrors({});
    setUiNotice(null);
    setIsSubmitting(true);

    window.setTimeout(() => {
      setIsSubmitting(false);
      setUiNotice(
        'UI preview only: login form inputs validated cleanly. No authentication backend is connected.'
      );
    }, 950);
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForgot();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setUiNotice(null);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    window.setTimeout(() => {
      setIsSubmitting(false);
      setUiNotice(
        `UI preview only: password recovery prompt ready for ${email.trim()}. Connect an auth service to send reset links.`
      );
    }, 800);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateRegister();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setUiNotice(null);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    window.setTimeout(() => {
      setIsSubmitting(false);
      setUiNotice(
        `UI preview only: account request details captured for ${fullName.trim()}. No backend registration is active.`
      );
    }, 900);
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.3, ease: NATURAL_EASE }}
      className="min-h-screen w-full bg-[#F5F8FF] grid grid-cols-1 lg:grid-cols-12 overflow-x-clip"
    >
      {/* Right Side on Desktop: Corporate Login Form Panel */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 28 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.52, ease: NATURAL_EASE }}
        className="lg:col-span-6 lg:order-2 bg-white flex flex-col justify-between px-5 py-6 sm:px-10 sm:py-8 lg:px-14 xl:px-20 lg:border-l border-[#DCEBFF]"
      >
        {/* Top Row: Company Logo + Return Link */}
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-lg py-1"
            aria-label="Bluecrest Technologies Home"
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect width="32" height="32" rx="8" fill="#2563EB" />
              <path
                d="M9 11.5L16 7.5L23 11.5V20.5L16 24.5L9 20.5V11.5Z"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M16 7.5V16M16 16L23 11.5M16 16L9 11.5"
                stroke="#06B6D4"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-display text-xl font-bold tracking-tight text-[#172554]">
              Bluecrest
            </span>
          </button>

          <motion.button
            type="button"
            whileHover={prefersReducedMotion ? undefined : { y: -1, scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            transition={{ duration: 0.16, ease: NATURAL_EASE }}
            onClick={onBackHome}
            className="group inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#2563EB] via-[#06B6D4] to-[#6366F1] hover:from-[#1D4ED8] hover:via-[#0891B2] hover:to-[#4F46E5] rounded-xl shadow-[0_8px_20px_-6px_rgba(37,99,235,0.45)] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2563EB]"
          >
            <ArrowLeft
              className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>Back to Website</span>
          </motion.button>
        </div>

        {/* Center Form Container */}
        <div className="my-auto py-10 w-full max-w-md mx-auto">
          <AnimatePresence mode="wait">
            {view === 'login' && (
              <motion.div
                key="login-view"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -14 }}
                transition={{ duration: 0.28, ease: NATURAL_EASE }}
              >
                <motion.p
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.42, delay: 0.05, ease: NATURAL_EASE }}
                  className="text-sm font-semibold text-[#2563EB] mb-2"
                >
                  Client &amp; Partner Portal
                </motion.p>
                <motion.h1
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -22 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.48, delay: 0.1, ease: NATURAL_EASE }}
                  className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172554]"
                >
                  Welcome back
                </motion.h1>
                <motion.p
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.16, ease: NATURAL_EASE }}
                  className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed"
                >
                  Sign in with your work credentials to review sprint milestones, architecture
                  documents, and release approvals.
                </motion.p>

                <form onSubmit={handleLoginSubmit} noValidate className="mt-8 space-y-5">
                  {/* Email Address Input */}
                  <div>
                    <label htmlFor="login-email" className={labelClass('email')}>
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail
                        className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors duration-150 ${
                          focusedField === 'email' ? 'text-[#2563EB]' : 'text-[#64748B]'
                        }`}
                        aria-hidden="true"
                      />
                      <input
                        id="login-email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`w-full pl-10 pr-4 py-3 text-sm text-[#172554] bg-[#F5F8FF] rounded-xl border transition-all duration-150 focus:outline-none focus:bg-white ${
                          errors.email
                            ? 'border-red-500 focus:ring-4 focus:ring-red-100'
                            : 'border-[#DCEBFF] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/12'
                        }`}
                      />
                    </div>
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  {/* Password Input with Show/Hide Toggle */}
                  <div>
                    <label htmlFor="login-password" className={labelClass('password')}>
                      Password
                    </label>
                    <div className="relative">
                      <Lock
                        className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors duration-150 ${
                          focusedField === 'password' ? 'text-[#2563EB]' : 'text-[#64748B]'
                        }`}
                        aria-hidden="true"
                      />
                      <input
                        id="login-password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        value={password}
                        onFocus={() => setFocusedField('password')}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          if (errors.password) setErrors({ ...errors, password: undefined });
                        }}
                        placeholder="Enter your password"
                        aria-invalid={Boolean(errors.password)}
                        className={`w-full pl-10 pr-12 py-3 text-sm text-[#172554] bg-[#F5F8FF] rounded-xl border transition-all duration-150 focus:outline-none focus:bg-white ${
                          errors.password
                            ? 'border-red-500 focus:ring-4 focus:ring-red-100'
                            : 'border-[#DCEBFF] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/12'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-1.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg text-[#64748B] hover:text-[#172554] hover:bg-[#EAF2FF]/70 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Eye className="w-4 h-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                    {errors.password && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.password}</span>
                      </p>
                    )}
                  </div>

                  {/* Remember Me Checkbox + Forgot Password Link */}
                  <div className="flex items-center justify-between gap-4 pt-0.5">
                    <label className="inline-flex items-center gap-2.5 cursor-pointer select-none group">
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={rememberMe}
                        onClick={() => setRememberMe((prev) => !prev)}
                        className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                          rememberMe
                            ? 'bg-[#2563EB] border-[#2563EB] text-white'
                            : 'bg-[#F5F8FF] border-[#CBD5E1] group-hover:border-[#2563EB]'
                        }`}
                      >
                        {rememberMe && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                      </button>
                      <span className="text-sm text-[#475569] group-hover:text-[#172554] transition-colors">
                        Remember me
                      </span>
                    </label>

                    <button
                      type="button"
                      onClick={() => clearStateForView('forgot')}
                      className="text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded py-1"
                    >
                      Forgot password?
                    </button>
                  </div>

                  {/* UI Preview Notice */}
                  <AnimatePresence>
                    {uiNotice && (
                      <motion.div
                        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                        className="rounded-xl bg-[#EAF2FF] border border-[#2563EB]/25 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-[#172554]"
                      >
                        <Info className="w-4 h-4 text-[#2563EB] mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{uiNotice}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Login Button with Loading Animation */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={
                      prefersReducedMotion || isSubmitting ? undefined : { y: -2, scale: 1.02 }
                    }
                    whileTap={
                      prefersReducedMotion || isSubmitting ? undefined : { scale: 0.98 }
                    }
                    transition={{ duration: 0.16, ease: NATURAL_EASE }}
                    className="group w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#2563EB] via-[#06B6D4] to-[#4F46E5] hover:from-[#1D4ED8] hover:via-[#0891B2] hover:to-[#4338CA] rounded-xl shadow-[0_12px_26px_-6px_rgba(37,99,235,0.45)] transition-all duration-150 disabled:opacity-75 cursor-pointer disabled:cursor-wait focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2563EB]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>Verifying Inputs...</span>
                      </>
                    ) : (
                      <>
                        <span>Sign In</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </motion.button>
                </form>

                {/* Create Account Link */}
                <p className="mt-7 text-center text-sm text-[#475569]">
                  New to the Bluecrest client portal?{' '}
                  <button
                    type="button"
                    onClick={() => clearStateForView('register')}
                    className="font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded"
                  >
                    Create account
                  </button>
                </p>
              </motion.div>
            )}

            {view === 'forgot' && (
              <motion.div
                key="forgot-view"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -14 }}
                transition={{ duration: 0.28, ease: NATURAL_EASE }}
              >
                <motion.p
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.42, delay: 0.05, ease: NATURAL_EASE }}
                  className="text-sm font-semibold text-[#2563EB] mb-2"
                >
                  Password Recovery
                </motion.p>
                <motion.h1
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -22 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.48, delay: 0.1, ease: NATURAL_EASE }}
                  className="text-3xl font-extrabold tracking-tight text-[#172554]"
                >
                  Reset your password
                </motion.h1>
                <motion.p
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.16, ease: NATURAL_EASE }}
                  className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed"
                >
                  Enter your registered work email and we will outline the recovery prompt.
                </motion.p>

                <form onSubmit={handleForgotSubmit} noValidate className="mt-8 space-y-5">
                  <div>
                    <label htmlFor="forgot-email" className={labelClass('forgotEmail')}>
                      Work Email Address
                    </label>
                    <div className="relative">
                      <Mail
                        className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors ${
                          focusedField === 'forgotEmail' ? 'text-[#2563EB]' : 'text-[#64748B]'
                        }`}
                        aria-hidden="true"
                      />
                      <input
                        id="forgot-email"
                        type="email"
                        value={email}
                        onFocus={() => setFocusedField('forgotEmail')}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`w-full pl-10 pr-4 py-3 text-sm text-[#172554] bg-[#F5F8FF] rounded-xl border transition-all duration-150 focus:outline-none focus:bg-white ${
                          errors.email
                            ? 'border-red-500 focus:ring-4 focus:ring-red-100'
                            : 'border-[#DCEBFF] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/12'
                        }`}
                      />
                    </div>
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  {uiNotice && (
                    <div className="rounded-xl bg-[#EAF2FF] border border-[#2563EB]/25 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-[#172554]">
                      <Info className="w-4 h-4 text-[#2563EB] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{uiNotice}</span>
                    </div>
                  )}

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={prefersReducedMotion || isSubmitting ? undefined : { y: -1.5 }}
                    whileTap={prefersReducedMotion || isSubmitting ? undefined : { scale: 0.985 }}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-[#2563EB] via-[#06B6D4] to-[#4F46E5] hover:from-[#1D4ED8] hover:via-[#0891B2] hover:to-[#4338CA] rounded-xl shadow-[0_12px_24px_-6px_rgba(37,99,235,0.45)] transition-all cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>Processing...</span>
                      </>
                    ) : (
                      <span>Send Reset Instructions</span>
                    )}
                  </motion.button>
                </form>

                <p className="mt-7 text-center text-sm text-[#475569]">
                  Remembered your credentials?{' '}
                  <button
                    type="button"
                    onClick={() => clearStateForView('login')}
                    className="font-semibold text-[#2563EB] hover:text-[#1D4ED8] cursor-pointer"
                  >
                    Return to Sign In
                  </button>
                </p>
              </motion.div>
            )}

            {view === 'register' && (
              <motion.div
                key="register-view"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -14 }}
                transition={{ duration: 0.28, ease: NATURAL_EASE }}
              >
                <motion.p
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.42, delay: 0.05, ease: NATURAL_EASE }}
                  className="text-sm font-semibold text-[#2563EB] mb-2"
                >
                  Workspace Onboarding
                </motion.p>
                <motion.h1
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -22 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.48, delay: 0.1, ease: NATURAL_EASE }}
                  className="text-3xl font-extrabold tracking-tight text-[#172554]"
                >
                  Create your account
                </motion.h1>
                <motion.p
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.16, ease: NATURAL_EASE }}
                  className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed"
                >
                  Register your organizational profile to collaborate with your Bluecrest engineering
                  pod.
                </motion.p>

                <form onSubmit={handleRegisterSubmit} noValidate className="mt-7 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="reg-name" className={labelClass('fullName')}>
                        Full Name
                      </label>
                      <input
                        id="reg-name"
                        type="text"
                        value={fullName}
                        onFocus={() => setFocusedField('fullName')}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                        }}
                        placeholder="Ananya Verma"
                        aria-invalid={Boolean(errors.fullName)}
                        className={`w-full px-4 py-3 text-sm text-[#172554] bg-[#F5F8FF] rounded-xl border transition-all duration-150 focus:outline-none focus:bg-white ${
                          errors.fullName
                            ? 'border-red-500 focus:ring-4 focus:ring-red-100'
                            : 'border-[#DCEBFF] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/12'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="reg-company" className={labelClass('company')}>
                        Company
                      </label>
                      <input
                        id="reg-company"
                        type="text"
                        value={company}
                        onFocus={() => setFocusedField('company')}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="FinBridge Capital"
                        className="w-full px-4 py-3 text-sm text-[#172554] bg-[#F5F8FF] rounded-xl border border-[#DCEBFF] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#2563EB]/12 transition-all duration-150"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="reg-email" className={labelClass('regEmail')}>
                      Work Email Address
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      value={email}
                      onFocus={() => setFocusedField('regEmail')}
                      onBlur={() => setFocusedField(null)}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="ananya@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-4 py-3 text-sm text-[#172554] bg-[#F5F8FF] rounded-xl border transition-all duration-150 focus:outline-none focus:bg-white ${
                        errors.email
                          ? 'border-red-500 focus:ring-4 focus:ring-red-100'
                          : 'border-[#DCEBFF] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/12'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="reg-password" className={labelClass('regPassword')}>
                      Create Password
                    </label>
                    <div className="relative">
                      <input
                        id="reg-password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onFocus={() => setFocusedField('regPassword')}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          if (errors.password) setErrors({ ...errors, password: undefined });
                        }}
                        placeholder="Minimum 8 characters"
                        aria-invalid={Boolean(errors.password)}
                        className={`w-full px-4 pr-12 py-3 text-sm text-[#172554] bg-[#F5F8FF] rounded-xl border transition-all duration-150 focus:outline-none focus:bg-white ${
                          errors.password
                            ? 'border-red-500 focus:ring-4 focus:ring-red-100'
                            : 'border-[#DCEBFF] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/12'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-1.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg text-[#64748B] hover:text-[#172554] flex items-center justify-center cursor-pointer"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Eye className="w-4 h-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                    {errors.password && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.password}</span>
                      </p>
                    )}
                  </div>

                  {uiNotice && (
                    <div className="rounded-xl bg-[#EAF2FF] border border-[#2563EB]/25 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-[#172554]">
                      <Info className="w-4 h-4 text-[#2563EB] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{uiNotice}</span>
                    </div>
                  )}

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={prefersReducedMotion || isSubmitting ? undefined : { y: -1.5 }}
                    whileTap={prefersReducedMotion || isSubmitting ? undefined : { scale: 0.985 }}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-[#2563EB] via-[#06B6D4] to-[#4F46E5] hover:from-[#1D4ED8] hover:via-[#0891B2] hover:to-[#4338CA] rounded-xl shadow-[0_12px_24px_-6px_rgba(37,99,235,0.45)] transition-all cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>Creating Request...</span>
                      </>
                    ) : (
                      <span>Create Account</span>
                    )}
                  </motion.button>
                </form>

                <p className="mt-6 text-center text-sm text-[#475569]">
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => clearStateForView('login')}
                    className="font-semibold text-[#2563EB] hover:text-[#1D4ED8] cursor-pointer"
                  >
                    Sign in
                  </button>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Quiet Legal/Support Metadata */}
        <div className="pt-4 border-t border-[#EAF2FF] flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
          <span>Protected by TLS 1.3 &amp; ISO 27001 Controls</span>
          <span>Need help? hello@bluecresttech.com</span>
        </div>
      </motion.div>

      {/* Left Side on Desktop: Animated Light Corporate Illustration & Glassmorphic Visual */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -28 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.52, ease: NATURAL_EASE }}
        className="hidden lg:flex lg:col-span-6 lg:order-1 relative overflow-hidden bg-gradient-to-br from-[#EAF2FF] via-[#DCEBFF] to-[#E6FAFC] p-12 xl:p-16 flex-col justify-between"
      >
        {/* Subtle Architectural Dot Pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage: 'radial-gradient(#2563EB 0.8px, transparent 0.8px)',
            backgroundSize: '26px 26px',
          }}
        />

        {/* Animated Soft Gradient Blobs */}
        <motion.div
          aria-hidden="true"
          animate={prefersReducedMotion ? undefined : { x: [0, 20, 0], y: [0, -16, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 -right-20 w-[420px] h-[420px] rounded-full bg-[#F0EBFF]/90 blur-3xl"
        />
        <motion.div
          aria-hidden="true"
          animate={prefersReducedMotion ? undefined : { x: [0, -16, 0], y: [0, 18, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          className="pointer-events-none absolute -bottom-24 left-0 w-[380px] h-[380px] rounded-full bg-[#FFFFFF]/80 blur-3xl"
        />

        {/* Floating Geometric Shapes */}
        <motion.div
          aria-hidden="true"
          animate={prefersReducedMotion ? undefined : { y: [0, -12, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-20 right-20 w-16 h-16 rounded-2xl border border-[#2563EB]/25 bg-white/50 backdrop-blur-xs rotate-12"
        />
        <motion.div
          aria-hidden="true"
          animate={prefersReducedMotion ? undefined : { y: [0, 12, 0] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
          className="pointer-events-none absolute bottom-28 right-14 w-10 h-10 rounded-full border border-[#06B6D4]/35 bg-[#E6FAFC]/80"
        />

        {/* Top Editorial Caption */}
        <div className="relative z-10 max-w-md">
          <motion.p
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: NATURAL_EASE }}
            className="text-sm font-semibold text-[#2563EB]"
          >
            Bluecrest Delivery Workspace
          </motion.p>
          <motion.h2
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: NATURAL_EASE }}
            className="mt-2 text-3xl xl:text-4xl font-extrabold tracking-tight text-[#172554] leading-[1.15]"
          >
            Transparent sprint visibility from architecture to launch.
          </motion.h2>
        </div>

        {/* Center Animated Architectural Portal Illustration */}
        <div className="relative z-10 my-auto py-8 max-w-lg mx-auto w-full">
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: NATURAL_EASE }}
            className="relative bg-white/90 backdrop-blur-md rounded-2xl border border-white p-6 shadow-[0_24px_60px_-15px_rgba(23,37,84,0.16)]"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#EAF2FF]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#EAF2FF] text-[#2563EB] flex items-center justify-center">
                  <Layers className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#172554]">Release Governance Hub</p>
                  <p className="text-xs text-[#64748B]">Sprint Milestones · Security Audits</p>
                </div>
              </div>
              <span className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums">
                99.98% SLA
              </span>
            </div>

            {/* Clean Architectural Progress Visual */}
            <div className="mt-5 space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-[#172554] mb-1.5">
                  <span>01. Cloud Infrastructure &amp; Terraform</span>
                  <span className="text-[#06B6D4] tabular-nums">100%</span>
                </div>
                <div className="h-2 rounded-full bg-[#EAF2FF] overflow-hidden">
                  <motion.div
                    initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.85, delay: 0.3, ease: NATURAL_EASE }}
                    className="h-full w-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] origin-left rounded-full"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-[#172554] mb-1.5">
                  <span>02. Multi-Tenant API &amp; Portal QA</span>
                  <span className="text-[#2563EB] tabular-nums">86%</span>
                </div>
                <div className="h-2 rounded-full bg-[#EAF2FF] overflow-hidden">
                  <motion.div
                    initial={prefersReducedMotion ? { scaleX: 0.86 } : { scaleX: 0 }}
                    animate={{ scaleX: 0.86 }}
                    transition={{ duration: 0.85, delay: 0.45, ease: NATURAL_EASE }}
                    className="h-full w-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] origin-left rounded-full"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#EAF2FF] grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-[#F5F8FF] p-3.5 border border-[#DCEBFF]">
                <p className="text-xs text-[#64748B]">Active Delivery Pods</p>
                <p className="text-xl font-extrabold text-[#172554] tabular-nums mt-0.5">
                  18 Teams
                </p>
              </div>
              <div className="rounded-xl bg-[#E6FAFC] p-3.5 border border-[#BAE6FD]">
                <p className="text-xs text-[#475569]">On-Time Releases</p>
                <p className="text-xl font-extrabold text-[#172554] tabular-nums mt-0.5">
                  98.4%
                </p>
              </div>
            </div>
          </motion.div>

          {/* Floating Glass Card */}
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="mt-5 ml-auto max-w-xs bg-white/85 backdrop-blur-md border border-white rounded-xl px-4 py-3 shadow-[0_14px_32px_-10px_rgba(23,37,84,0.16)] flex items-center gap-3"
          >
            <div className="w-9 h-9 rounded-lg bg-[#EAF2FF] text-[#2563EB] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#172554]">ISO 27001 &amp; SOC 2 Aligned</p>
              <p className="text-[11px] text-[#475569]">Encrypted client repository access</p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Attribution */}
        <div className="relative z-10 text-xs text-[#475569] flex items-center justify-between">
          <span>Bluecrest Technologies · Bengaluru · Austin · London</span>
          <span className="font-mono text-[#2563EB]">180+ Launches</span>
        </div>
      </motion.div>
    </motion.div>
  );
};
