import { useEffect, useId, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  RefreshCw,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { CONTACT_INFO, saveStudentProfile } from '../data/siteConfig.js';
import { loginUser, requestOtp } from '../services/authApi.js';
import { Button } from '../components/ui/Button.jsx';
import { Input } from '../components/ui/Input.jsx';
import { Modal } from '../components/ui/Modal.jsx';
import { Toast } from '../components/ui/Toast.jsx';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TEN_DIGIT_MOBILE_REGEX = /^\d{10}$/;
const OTP_REGEX = /^\d{6}$/;
const RESEND_COOLDOWN_SEC = 45;

const LEFT_PANEL_CHIPS = ['Bihar & SSC', 'BSEB 10 & 12', '100% Free'];

const LEFT_PANEL_METRICS = [
  { value: '34', label: 'Active Tests' },
  { value: '23', label: 'BSEB Subjects' },
  { value: 'HI / EN', label: 'Bilingual CBT' },
];

function parseIdentifier(rawValue) {
  const trimmed = rawValue.trim();
  if (!trimmed) {
    return { valid: false, channel: null, normalized: '', error: 'Enter your email address or 10-digit mobile number.' };
  }

  if (trimmed.includes('@')) {
    if (!EMAIL_REGEX.test(trimmed)) {
      return { valid: false, channel: 'email', normalized: '', error: 'Enter a valid email address (e.g. name@example.com).' };
    }
    return { valid: true, channel: 'email', normalized: trimmed.toLowerCase(), error: '' };
  }

  const digitsOnly = trimmed.replace(/\D/g, '');
  const normalizedDigits =
    digitsOnly.length === 12 && digitsOnly.startsWith('91')
      ? digitsOnly.slice(2)
      : digitsOnly.length === 11 && digitsOnly.startsWith('0')
        ? digitsOnly.slice(1)
        : digitsOnly;

  if (!TEN_DIGIT_MOBILE_REGEX.test(normalizedDigits)) {
    return {
      valid: false,
      channel: 'phone',
      normalized: '',
      error: 'Enter a valid 10-digit mobile number or email address.',
    };
  }

  return { valid: true, channel: 'phone', normalized: `+91${normalizedDigits}`, error: '' };
}

function getFriendlyAuthError(err) {
  if (!err) return 'Authentication failed. Please try again.';
  if (err.code === 'NETWORK_ERROR' || err.status === 0) {
    return 'ExamNexa authentication server is currently offline or unreachable. Start the backend server to sign in, or return home to practice all 34 free mock tests directly.';
  }
  return err.message || 'Unable to complete sign-in. Please verify your details and try again.';
}

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTarget = location.state?.from || '/';

  const [mode, setMode] = useState('password'); // 'password' | 'otp'
  const [legalModal, setLegalModal] = useState(null); // 'terms' | 'privacy' | null

  // Password mode state
  const [passwordIdentifier, setPasswordIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(true);
  const [passwordErrors, setPasswordErrors] = useState({ identifier: '', password: '' });

  // OTP mode state
  const [otpIdentifier, setOtpIdentifier] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpSentTo, setOtpSentTo] = useState('');
  const [otpChannel, setOtpChannel] = useState(null);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [otpErrors, setOtpErrors] = useState({ identifier: '', otp: '' });

  // Submission & feedback state
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [otpInfoMessage, setOtpInfoMessage] = useState('');
  const [toast, setToast] = useState({ open: false, title: '', description: '', variant: 'info' });

  const passwordTabId = useId();
  const otpTabId = useId();
  const passwordPanelId = useId();
  const otpPanelId = useId();
  const keepSignedInId = useId();

  useEffect(() => {
    if (resendCooldown <= 0) return undefined;
    const timer = setInterval(() => {
      setResendCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  const showToast = (title, description, variant = 'info') => {
    setToast({ open: true, title, description, variant });
  };

  const handleModeSwitch = (nextMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    setServerError('');
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const parsedId = parseIdentifier(passwordIdentifier);
    const nextErrors = {
      identifier: parsedId.valid ? '' : parsedId.error,
      password: !password
        ? 'Enter your password.'
        : password.length < 6
          ? 'Password must be at least 6 characters.'
          : '',
    };

    setPasswordErrors(nextErrors);
    if (nextErrors.identifier || nextErrors.password) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await loginUser({
        mode: 'password',
        identifier: parsedId.normalized,
        password,
        keepSignedIn,
      });

      if (!response?.user) {
        throw new Error('Unexpected response from authentication server.');
      }

      saveStudentProfile({
        ...response.user,
        keepSignedIn,
        authenticatedAt: new Date().toISOString(),
      });

      showToast('Signed in successfully', `Welcome back, ${response.user.name}.`, 'success');
      navigate(redirectTarget, { replace: true });
    } catch (err) {
      const friendlyMessage = getFriendlyAuthError(err);
      setServerError(friendlyMessage);
      showToast('Sign in failed', friendlyMessage, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSendOtp = async () => {
    setServerError('');
    setOtpInfoMessage('');

    const parsedId = parseIdentifier(otpIdentifier);
    if (!parsedId.valid) {
      setOtpErrors((prev) => ({ ...prev, identifier: parsedId.error }));
      return;
    }

    setOtpErrors((prev) => ({ ...prev, identifier: '' }));
    setIsSendingOtp(true);

    try {
      const response = await requestOtp({
        identifier: parsedId.normalized,
        channel: parsedId.channel,
        purpose: 'login',
      });

      setOtpSentTo(parsedId.normalized);
      setOtpChannel(parsedId.channel);
      setResendCooldown(RESEND_COOLDOWN_SEC);
      const notice =
        response?.message ||
        `6-digit OTP sent to ${parsedId.normalized}.`;
      setOtpInfoMessage(notice);
      showToast('OTP Sent', notice, 'success');
    } catch (err) {
      const friendlyMessage = getFriendlyAuthError(err);
      setServerError(friendlyMessage);
      showToast('Could not send OTP', friendlyMessage, 'error');
    } finally {
      setIsSendingOtp(false);
    }
  };

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const parsedId = parseIdentifier(otpIdentifier);
    const cleanedOtp = otpCode.replace(/\D/g, '');
    const nextErrors = {
      identifier: parsedId.valid ? '' : parsedId.error,
      otp: !otpSentTo
        ? 'Request a 6-digit OTP first.'
        : !OTP_REGEX.test(cleanedOtp)
          ? 'Enter the complete 6-digit numeric OTP.'
          : '',
    };

    setOtpErrors(nextErrors);
    if (nextErrors.identifier || nextErrors.otp) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await loginUser({
        mode: 'otp',
        identifier: parsedId.normalized,
        otp: cleanedOtp,
      });

      if (!response?.user) {
        throw new Error('Unexpected response from authentication server.');
      }

      saveStudentProfile({
        ...response.user,
        authenticatedAt: new Date().toISOString(),
      });

      showToast('OTP Verified', `Welcome back, ${response.user.name}.`, 'success');
      navigate(redirectTarget, { replace: true });
    } catch (err) {
      const friendlyMessage = getFriendlyAuthError(err);
      setServerError(friendlyMessage);
      showToast('Verification failed', friendlyMessage, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const detectedOtpHint = otpIdentifier.trim()
    ? otpIdentifier.includes('@')
      ? 'Email OTP'
      : 'Mobile OTP (+91)'
    : 'Email or 10-digit Mobile';

  return (
    <div className="min-h-[100dvh] w-full max-w-full overflow-x-clip bg-white grid grid-cols-1 lg:grid-cols-[1.05fr_1fr]">
      {/* Left Brand & Visual Showcase Panel (Desktop) */}
      <aside
        aria-label="ExamNexa visual showcase"
        className="hidden lg:flex lg:sticky lg:top-0 lg:h-[100dvh] relative flex-col justify-between gap-4 overflow-hidden bg-[#041030] p-7 xl:p-10 text-white"
      >
        <div
          style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
          className="absolute inset-0 bg-cover bg-center -hue-rotate-15 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#041030]/90 via-[#061844]/80 to-[#0052D4]/75 pointer-events-none"
          aria-hidden="true"
        />
        <div className="tr-dot-grid absolute inset-0 opacity-35 pointer-events-none" aria-hidden="true" />

        {/* Top: Logo & Free Badge */}
        <div className="relative z-10 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white shadow-md ring-1 ring-white/25">
              <img
                src="/images/examnexa-logo.jpg"
                alt="ExamNexa"
                className="h-full w-full object-cover scale-[1.08]"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-xl font-extrabold tracking-tight text-white">
                ExamNexa
              </span>
              <span className="mt-1 text-[11px] font-semibold text-[#38B6FF]">
                Practice · Prepare · Succeed
              </span>
            </span>
          </Link>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-3 py-1 text-xs font-bold text-gold backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            100% Free
          </span>
        </div>

        {/* Center: Framed Showcase Illustration + 3-Column Metric Strip */}
        <div className="relative z-10 flex-1 min-h-0 flex flex-col justify-center gap-3.5">
          <div className="relative flex-1 min-h-[220px] max-h-[380px] rounded-2xl border border-white/15 bg-white/10 p-2 backdrop-blur-md shadow-2xl overflow-hidden">
            <img
              src="/images/hero-showcase.jpg"
              alt="ExamNexa bilingual online CBT exam preparation workspace"
              className="w-full h-full object-cover rounded-xl -hue-rotate-15"
            />
            <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#041030]/85 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md shadow-lg">
              <span className="h-2 w-2 rounded-full bg-coral tr-pulse-ring" aria-hidden="true" />
              34 Active Mock Tests · HI / EN
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {LEFT_PANEL_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 backdrop-blur-md"
              >
                <p className="font-display text-sm xl:text-base font-extrabold text-gold leading-tight tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-white/85 leading-tight">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom: Clean Headline & Category Chips */}
        <div className="relative z-10 space-y-3">
          <h2 className="font-display text-3xl xl:text-[2.25rem] font-extrabold leading-[1.12] tracking-tight text-white">
            Welcome Back, <span className="text-gold">Aspirant.</span>
          </h2>
          <p className="text-sm text-white/85">
            Bihar, SSC, Railway &amp; BSEB 10th–12th mock tests.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {LEFT_PANEL_CHIPS.map((chip) => (
              <span
                key={chip}
                className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white/95 backdrop-blur-sm"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      </aside>

      {/* Right Elevated Form Surface */}
      <main className="flex flex-col justify-between bg-white px-4 py-5 sm:px-8 sm:py-8 lg:px-12 xl:px-16">
        {/* Top Utility Bar */}
        <div className="flex items-center justify-between gap-3">
          <Link
            to="/"
            className="flex lg:hidden items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-[#C4DAFA]">
              <img
                src="/images/examnexa-logo.jpg"
                alt="ExamNexa"
                className="h-full w-full object-cover scale-[1.08]"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-base font-extrabold tracking-tight text-[#061844]">
                ExamNexa
              </span>
              <span className="mt-0.5 text-[10px] font-semibold text-primary">
                Practice · Prepare · Succeed
              </span>
            </span>
          </Link>

          <Link
            to="/"
            className="ml-auto inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-lavender-border hover:bg-lavender-wash hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Home
          </Link>
        </div>

        {/* Centered Form Column */}
        <div className="my-auto py-6 sm:py-8 w-full max-w-[26rem] mx-auto">
          <div className="space-y-2">
            <h1 className="font-display text-2xl sm:text-[1.75rem] font-extrabold tracking-tight text-[#061844]">
              Sign in to ExamNexa
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Access your aspirant profile with your password or a 6-digit OTP.
            </p>
          </div>

          {/* Dual Sign-in Mode Segmented Switcher */}
          <div
            role="tablist"
            aria-label="Sign-in method"
            className="mt-6 grid grid-cols-2 rounded-xl bg-lavender-surface p-1 border border-lavender-border/60"
          >
            <button
              id={passwordTabId}
              type="button"
              role="tab"
              aria-selected={mode === 'password'}
              aria-controls={passwordPanelId}
              onClick={() => handleModeSwitch('password')}
              className={[
                'min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition-all',
                mode === 'password'
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-slate-700 hover:text-primary',
              ].join(' ')}
            >
              <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
              Password
            </button>
            <button
              id={otpTabId}
              type="button"
              role="tab"
              aria-selected={mode === 'otp'}
              aria-controls={otpPanelId}
              onClick={() => handleModeSwitch('otp')}
              className={[
                'min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition-all',
                mode === 'otp'
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-slate-700 hover:text-primary',
              ].join(' ')}
            >
              <KeyRound className="h-4 w-4 shrink-0" aria-hidden="true" />
              OTP Login
            </button>
          </div>

          {/* Server / Network Error Banner */}
          {serverError ? (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-xs leading-relaxed text-red-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
              <div className="min-w-0">
                <p className="font-semibold text-red-900">Sign-in could not be completed</p>
                <p className="mt-0.5">{serverError}</p>
              </div>
            </div>
          ) : null}

          {/* Mode 1: Password Form */}
          {mode === 'password' ? (
            <form
              id={passwordPanelId}
              role="tabpanel"
              aria-labelledby={passwordTabId}
              onSubmit={handlePasswordSubmit}
              noValidate
              className="mt-6 space-y-4"
            >
              <Input
                label="Email or Mobile Number"
                type="text"
                inputMode="email"
                autoComplete="username"
                placeholder="you@example.com or 9876543210"
                value={passwordIdentifier}
                onChange={(e) => {
                  setPasswordIdentifier(e.target.value);
                  if (passwordErrors.identifier) {
                    setPasswordErrors((prev) => ({ ...prev, identifier: '' }));
                  }
                }}
                error={passwordErrors.identifier}
                leftIcon={<Mail className="h-4 w-4" />}
              />

              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (passwordErrors.password) {
                    setPasswordErrors((prev) => ({ ...prev, password: '' }));
                  }
                }}
                error={passwordErrors.password}
                leftIcon={<Lock className="h-4 w-4" />}
                rightIcon={
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-lavender-wash hover:text-primary transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                }
              />

              <div className="flex items-center justify-between gap-2 pt-0.5">
                <label
                  htmlFor={keepSignedInId}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 text-sm text-slate-700 select-none"
                >
                  <input
                    id={keepSignedInId}
                    type="checkbox"
                    checked={keepSignedIn}
                    onChange={(e) => setKeepSignedIn(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
                  />
                  <span>Keep me signed in</span>
                </label>

                <button
                  type="button"
                  onClick={() => handleModeSwitch('otp')}
                  className="min-h-[44px] px-1 text-xs font-semibold text-primary hover:text-primary-dark hover:underline"
                >
                  Use OTP instead
                </button>
              </div>

              <Button
                type="submit"
                size="lg"
                loading={isSubmitting}
                className="tr-sheen w-full bg-gradient-to-r from-primary to-primary-grad2 hover:from-primary-dark hover:to-primary shadow-cta-glow"
              >
                {isSubmitting ? 'Signing in...' : 'Sign In'}
                {!isSubmitting ? <ArrowRight className="h-4 w-4" aria-hidden="true" /> : null}
              </Button>
            </form>
          ) : (
            /* Mode 2: OTP Login Form */
            <form
              id={otpPanelId}
              role="tabpanel"
              aria-labelledby={otpTabId}
              onSubmit={handleOtpSubmit}
              noValidate
              className="mt-6 space-y-4"
            >
              <Input
                label="Email or 10-Digit Mobile Number"
                type="text"
                inputMode="email"
                autoComplete="username"
                placeholder="you@example.com or 9876543210"
                hint={`Channel: ${detectedOtpHint}`}
                value={otpIdentifier}
                onChange={(e) => {
                  const nextVal = e.target.value;
                  setOtpIdentifier(nextVal);
                  if (otpErrors.identifier) {
                    setOtpErrors((prev) => ({ ...prev, identifier: '' }));
                  }
                  if (otpSentTo) {
                    setOtpSentTo('');
                    setOtpInfoMessage('');
                    setOtpCode('');
                  }
                }}
                error={otpErrors.identifier}
                leftIcon={
                  otpIdentifier.includes('@') ? (
                    <Mail className="h-4 w-4" />
                  ) : (
                    <Smartphone className="h-4 w-4" />
                  )
                }
              />

              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant={otpSentTo ? 'outline' : 'primary'}
                  size="md"
                  loading={isSendingOtp}
                  disabled={resendCooldown > 0 || isSubmitting}
                  onClick={handleSendOtp}
                  className={
                    otpSentTo
                      ? 'w-full border-lavender-border text-primary hover:bg-lavender-wash'
                      : 'tr-sheen w-full bg-gradient-to-r from-primary to-primary-grad2 hover:from-primary-dark hover:to-primary shadow-cta-glow'
                  }
                >
                  {isSendingOtp ? (
                    'Sending OTP...'
                  ) : resendCooldown > 0 ? (
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                      Resend OTP in {resendCooldown}s
                    </span>
                  ) : otpSentTo ? (
                    <span className="inline-flex items-center gap-1.5">
                      <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                      Resend 6-Digit OTP
                    </span>
                  ) : (
                    'Send 6-Digit OTP'
                  )}
                </Button>
              </div>

              {otpInfoMessage ? (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-900"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">{otpInfoMessage}</p>
                    <p className="mt-0.5 text-emerald-700">
                      Sent via {otpChannel === 'email' ? 'Email' : 'SMS'} to{' '}
                      <span className="font-semibold">{otpSentTo}</span>
                    </p>
                  </div>
                </div>
              ) : null}

              <Input
                label="6-Digit Verification OTP"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                placeholder="Enter 6-digit code"
                value={otpCode}
                onChange={(e) => {
                  const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 6);
                  setOtpCode(digitsOnly);
                  if (otpErrors.otp) {
                    setOtpErrors((prev) => ({ ...prev, otp: '' }));
                  }
                }}
                error={otpErrors.otp}
                className="font-mono text-base font-bold tracking-[0.35em] tabular-nums"
                leftIcon={<KeyRound className="h-4 w-4" />}
              />

              <Button
                type="submit"
                size="lg"
                loading={isSubmitting}
                disabled={isSendingOtp}
                className="tr-sheen w-full bg-gradient-to-r from-primary to-primary-grad2 hover:from-primary-dark hover:to-primary shadow-cta-glow"
              >
                {isSubmitting ? 'Verifying OTP...' : 'Verify & Sign In'}
                {!isSubmitting ? <ArrowRight className="h-4 w-4" aria-hidden="true" /> : null}
              </Button>
            </form>
          )}

          {/* Switch to Signup */}
          <div className="mt-6 rounded-xl border border-lavender-border/70 bg-lavender-wash/60 px-4 py-3 text-center text-sm text-slate-700">
            New to ExamNexa?{' '}
            <Link
              to="/signup"
              className="font-bold text-primary hover:text-primary-dark hover:underline"
            >
              Create a free account
            </Link>
          </div>
        </div>

        {/* Footer Legal Micro-copy */}
        <footer className="text-center text-xs text-slate-500 pt-2">
          <p>
            By continuing, you agree to our{' '}
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="font-medium text-slate-700 underline hover:text-primary"
            >
              Terms of Use
            </button>{' '}
            and{' '}
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="font-medium text-slate-700 underline hover:text-primary"
            >
              Privacy Policy
            </button>
            .
          </p>
        </footer>
      </main>

      <Modal
        open={Boolean(legalModal)}
        onClose={() => setLegalModal(null)}
        title={legalModal === 'terms' ? 'ExamNexa Terms of Use' : 'ExamNexa Privacy Policy'}
        description={
          legalModal === 'terms'
            ? 'Free web mock test access guidelines for students.'
            : 'How your aspirant account and practice preferences are handled.'
        }
        size="md"
      >
        {legalModal === 'terms' ? (
          <div className="space-y-3 text-sm leading-relaxed text-slate-600">
            <p>
              ExamNexa provides 100% free web access to active mock test modules, BSEB Class 10 &amp; 12 practice sets, and Teacher&apos;s Notes for personal exam preparation.
            </p>
            <p>
              Accounts are intended for individual student progress and preference syncing. Automated scraping, redistribution, or misuse of authentication endpoints is not permitted.
            </p>
            <p className="text-xs text-slate-500">
              Support: {CONTACT_INFO.whatsappPrimary.display} (24×7 WhatsApp) · {CONTACT_INFO.supportEmail}
            </p>
          </div>
        ) : (
          <div className="space-y-3 text-sm leading-relaxed text-slate-600">
            <p>
              We collect only the details you provide during sign-in or registration (name, email/mobile identifier, and exam preferences) to personalize your practice experience.
            </p>
            <p>
              We never sell student contact details or require payment card information on ExamNexa. For privacy or account inquiries, contact {CONTACT_INFO.supportEmail}.
            </p>
          </div>
        )}
        <Modal.Footer>
          <Button type="button" onClick={() => setLegalModal(null)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      <Toast
        open={toast.open}
        onClose={() => setToast((prev) => ({ ...prev, open: false }))}
        title={toast.title}
        description={toast.description}
        variant={toast.variant}
      />
    </div>
  );
}
