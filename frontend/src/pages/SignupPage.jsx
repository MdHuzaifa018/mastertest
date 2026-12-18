import { useId, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Sparkles,
  User,
} from 'lucide-react';
import { EXPLORE_EXAMS } from '../data/homeData.js';
import { CONTACT_INFO, saveStudentProfile } from '../data/siteConfig.js';
import { signupUser } from '../services/authApi.js';
import { Button } from '../components/ui/Button.jsx';
import { Input } from '../components/ui/Input.jsx';
import { Modal } from '../components/ui/Modal.jsx';
import { Select } from '../components/ui/Select.jsx';
import { Toast } from '../components/ui/Toast.jsx';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TEN_DIGIT_MOBILE_REGEX = /^\d{10}$/;

const MEDIUM_OPTIONS = ['Bilingual (HI/EN)', 'Hindi', 'English'];

const TARGET_EXAM_OPTIONS = EXPLORE_EXAMS.map((exam) => ({
  value: exam.name,
  label: `${exam.name} (${exam.countLabel})`,
}));

const LEFT_PANEL_CHIPS = ['Bihar & SSC', 'BSEB 10 & 12', '100% Free'];

const LEFT_PANEL_METRICS = [
  { value: '34', label: 'Active Tests' },
  { value: '23', label: 'BSEB Subjects' },
  { value: 'HI / EN', label: 'Bilingual CBT' },
];

function evaluatePasswordStrength(password) {
  if (!password) {
    return {
      score: 0,
      label: '',
      barColor: 'bg-slate-200',
      textColor: 'text-slate-500',
      checks: {
        length: false,
        mixedCase: false,
        number: false,
        symbol: false,
      },
    };
  }

  const checks = {
    length: password.length >= 8,
    mixedCase: /[a-z]/.test(password) && /[A-Z]/.test(password),
    number: /\d/.test(password),
    symbol: /[^A-Za-z0-9]/.test(password),
  };

  let passed = Object.values(checks).filter(Boolean).length;
  if (password.length < 6) {
    passed = Math.min(passed, 1);
  }

  const levels = [
    { label: 'Weak', barColor: 'bg-red-500', textColor: 'text-red-600' },
    { label: 'Weak', barColor: 'bg-red-500', textColor: 'text-red-600' },
    { label: 'Fair', barColor: 'bg-amber-500', textColor: 'text-amber-700' },
    { label: 'Good', barColor: 'bg-primary', textColor: 'text-primary' },
    { label: 'Strong', barColor: 'bg-emerald-600', textColor: 'text-emerald-700' },
  ];

  const tier = levels[passed] || levels[1];

  return {
    score: Math.max(1, passed),
    label: tier.label,
    barColor: tier.barColor,
    textColor: tier.textColor,
    checks,
  };
}

function getFriendlySignupError(err) {
  if (!err) return 'Could not create your account. Please try again.';
  if (err.code === 'NETWORK_ERROR' || err.status === 0) {
    return 'ExamNexa registration server is currently offline or unreachable. Start the backend service to register, or return home to practice all 34 free mock tests immediately.';
  }
  return err.message || 'Registration failed. Please review your details and try again.';
}

export default function SignupPage() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [targetExam, setTargetExam] = useState(EXPLORE_EXAMS[0]?.name || '');
  const [preferredMedium, setPreferredMedium] = useState(MEDIUM_OPTIONS[0]);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [legalModal, setLegalModal] = useState(null); // 'terms' | 'privacy' | null

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [toast, setToast] = useState({ open: false, title: '', description: '', variant: 'info' });

  const mobileInputId = useId();
  const mobileErrorId = useId();
  const mediumGroupLabelId = useId();
  const termsCheckboxId = useId();
  const termsErrorId = useId();

  const strength = evaluatePasswordStrength(password);
  const confirmMismatchError =
    errors.confirmPassword ||
    (confirmPassword && password !== confirmPassword ? 'Passwords do not match.' : '');

  const showToast = (title, description, variant = 'info') => {
    setToast({ open: true, title, description, variant });
  };

  const clearFieldError = (field) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const mobileDigits = mobile.replace(/\D/g, '');

    const nextErrors = {};

    if (!trimmedName || trimmedName.length < 2) {
      nextErrors.fullName = 'Enter your full name (at least 2 characters).';
    }
    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email address (e.g. name@example.com).';
    }
    if (!TEN_DIGIT_MOBILE_REGEX.test(mobileDigits)) {
      nextErrors.mobile = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!targetExam) {
      nextErrors.targetExam = 'Select your target exam category.';
    }
    if (!password || password.length < 8) {
      nextErrors.password = 'Create a password with at least 8 characters.';
    }
    if (!confirmPassword) {
      nextErrors.confirmPassword = 'Confirm your password.';
    } else if (confirmPassword !== password) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }
    if (!acceptedTerms) {
      nextErrors.acceptedTerms = 'Please accept the Terms of Use and Privacy Policy to continue.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await signupUser({
        name: trimmedName,
        email: trimmedEmail.toLowerCase(),
        phone: `+91${mobileDigits}`,
        targetExam,
        preferredMedium,
        password,
      });

      if (!response?.user) {
        throw new Error('Unexpected response from registration server.');
      }

      saveStudentProfile({
        ...response.user,
        preferredMedium,
        authenticatedAt: new Date().toISOString(),
      });

      showToast(
        'Account created',
        `Welcome to ExamNexa, ${response.user.name}!`,
        'success'
      );
      navigate('/', { replace: true });
    } catch (err) {
      const friendlyMessage = getFriendlySignupError(err);
      setServerError(friendlyMessage);
      showToast('Registration failed', friendlyMessage, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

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
              src="/images/prep-banner.jpg"
              alt="ExamNexa student preparation for Bihar, SSC, Railway and BSEB exams"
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
            Start Free CBT <span className="text-gold">Practice.</span>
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

        {/* Centered Registration Form Column */}
        <div className="my-auto py-5 sm:py-6 w-full max-w-[28rem] mx-auto">
          <div className="space-y-1.5">
            <h1 className="font-display text-2xl sm:text-[1.75rem] font-extrabold tracking-tight text-[#061844]">
              Create your free account
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Set your target exam and preferred medium to start practicing.
            </p>
          </div>

          {/* Server / Network Error Banner */}
          {serverError ? (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-xs leading-relaxed text-red-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
              <div className="min-w-0">
                <p className="font-semibold text-red-900">Registration could not be completed</p>
                <p className="mt-0.5">{serverError}</p>
              </div>
            </div>
          ) : null}

          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            <Input
              label="Full Name"
              type="text"
              autoComplete="name"
              placeholder="e.g. Priya Singh"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                clearFieldError('fullName');
              }}
              error={errors.fullName}
              leftIcon={<User className="h-4 w-4" />}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Email Address"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearFieldError('email');
                }}
                error={errors.email}
                leftIcon={<Mail className="h-4 w-4" />}
              />

              {/* Split Prefix Mobile Input (+91) */}
              <div>
                <label
                  htmlFor={mobileInputId}
                  className="block text-xs font-semibold tracking-wide text-slate-700 mb-1.5"
                >
                  Mobile Number
                </label>
                <div
                  className={[
                    'flex min-h-[44px] w-full items-center overflow-hidden rounded-xl border bg-white transition-colors',
                    'focus-within:ring-2 focus-within:ring-offset-0',
                    errors.mobile
                      ? 'border-red-500 focus-within:border-red-500 focus-within:ring-red-500/20'
                      : 'border-slate-300 hover:border-slate-400 focus-within:border-cobalt-600 focus-within:ring-cobalt-600/20',
                  ].join(' ')}
                >
                  <span className="flex h-full min-h-[42px] items-center border-r border-slate-200 bg-slate-50 px-3 text-sm font-semibold text-slate-700 select-none">
                    +91
                  </span>
                  <input
                    id={mobileInputId}
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    maxLength={10}
                    placeholder="9876543210"
                    value={mobile}
                    aria-invalid={errors.mobile ? 'true' : undefined}
                    aria-describedby={errors.mobile ? mobileErrorId : undefined}
                    onChange={(e) => {
                      const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
                      setMobile(digits);
                      clearFieldError('mobile');
                    }}
                    className="w-full min-w-0 bg-transparent px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none tabular-nums"
                  />
                </div>
                {errors.mobile ? (
                  <p id={mobileErrorId} className="mt-1.5 text-xs font-medium text-red-600">
                    {errors.mobile}
                  </p>
                ) : null}
              </div>
            </div>

            <Select
              label="Target Exam Category"
              value={targetExam}
              onChange={(e) => {
                setTargetExam(e.target.value);
                clearFieldError('targetExam');
              }}
              options={TARGET_EXAM_OPTIONS}
              placeholder="Select your target exam"
              error={errors.targetExam}
            />

            {/* Preferred Medium */}
            <div>
              <span
                id={mediumGroupLabelId}
                className="block text-xs font-semibold tracking-wide text-slate-700 mb-1.5"
              >
                Preferred Medium
              </span>
              <div
                role="radiogroup"
                aria-labelledby={mediumGroupLabelId}
                className="grid grid-cols-3 gap-2"
              >
                {MEDIUM_OPTIONS.map((option) => {
                  const isSelected = preferredMedium === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setPreferredMedium(option)}
                      className={[
                        'min-h-[44px] rounded-xl border px-2 py-2 text-xs font-semibold transition-all text-center leading-tight',
                        isSelected
                          ? 'border-primary bg-lavender-surface text-primary shadow-sm'
                          : 'border-slate-300 bg-white text-slate-700 hover:border-lavender-border hover:bg-lavender-wash/50',
                      ].join(' ')}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Password + Live Strength Indicator */}
            <div className="space-y-2">
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder="Minimum 8 characters"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  clearFieldError('password');
                }}
                error={errors.password}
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

              {/* Live Password Strength Meter */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-slate-600">Password strength</span>
                  <span className={`font-bold ${strength.textColor}`}>
                    {strength.label || 'Enter a password'}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
                  {[1, 2, 3, 4].map((segment) => (
                    <span
                      key={segment}
                      className={[
                        'h-1.5 rounded-full transition-colors duration-200',
                        strength.score >= segment ? strength.barColor : 'bg-slate-200',
                      ].join(' ')}
                    />
                  ))}
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <Check
                      className={`h-3 w-3 ${strength.checks.length ? 'text-emerald-600' : 'text-slate-300'}`}
                      aria-hidden="true"
                    />
                    8+ chars
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Check
                      className={`h-3 w-3 ${strength.checks.mixedCase ? 'text-emerald-600' : 'text-slate-300'}`}
                      aria-hidden="true"
                    />
                    Upper &amp; lower
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Check
                      className={`h-3 w-3 ${strength.checks.number ? 'text-emerald-600' : 'text-slate-300'}`}
                      aria-hidden="true"
                    />
                    Number
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Check
                      className={`h-3 w-3 ${strength.checks.symbol ? 'text-emerald-600' : 'text-slate-300'}`}
                      aria-hidden="true"
                    />
                    Symbol
                  </span>
                </div>
              </div>
            </div>

            <Input
              label="Confirm Password"
              type={showConfirmPassword ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                clearFieldError('confirmPassword');
              }}
              error={confirmMismatchError}
              leftIcon={<Lock className="h-4 w-4" />}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-lavender-wash hover:text-primary transition-colors"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              }
            />

            {/* Terms & Privacy Consent */}
            <div>
              <label
                htmlFor={termsCheckboxId}
                className="flex items-start gap-2.5 min-h-[44px] py-1 cursor-pointer text-xs leading-relaxed text-slate-600 select-none"
              >
                <input
                  id={termsCheckboxId}
                  type="checkbox"
                  checked={acceptedTerms}
                  aria-invalid={errors.acceptedTerms ? 'true' : undefined}
                  aria-describedby={errors.acceptedTerms ? termsErrorId : undefined}
                  onChange={(e) => {
                    setAcceptedTerms(e.target.checked);
                    clearFieldError('acceptedTerms');
                  }}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-primary focus:ring-primary"
                />
                <span>
                  I agree to the{' '}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setLegalModal('terms');
                    }}
                    className="font-semibold text-primary underline hover:text-primary-dark"
                  >
                    Terms of Use
                  </button>{' '}
                  and{' '}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setLegalModal('privacy');
                    }}
                    className="font-semibold text-primary underline hover:text-primary-dark"
                  >
                    Privacy Policy
                  </button>
                  .
                </span>
              </label>
              {errors.acceptedTerms ? (
                <p id={termsErrorId} className="mt-1 text-xs font-medium text-red-600">
                  {errors.acceptedTerms}
                </p>
              ) : null}
            </div>

            <Button
              type="submit"
              size="lg"
              loading={isSubmitting}
              className="tr-sheen w-full bg-gradient-to-r from-primary to-primary-grad2 hover:from-primary-dark hover:to-primary shadow-cta-glow"
            >
              {isSubmitting ? 'Creating Account...' : 'Create Free Account'}
              {!isSubmitting ? <ArrowRight className="h-4 w-4" aria-hidden="true" /> : null}
            </Button>
          </form>

          {/* Switch to Login */}
          <div className="mt-5 rounded-xl border border-lavender-border/70 bg-lavender-wash/60 px-4 py-3 text-center text-sm text-slate-700">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-bold text-primary hover:text-primary-dark hover:underline"
            >
              Sign in
            </Link>
          </div>
        </div>

        <footer className="text-center text-xs text-slate-500 pt-2">
          <p>
            Need help?{' '}
            <Link to="/#support" className="font-medium text-slate-700 underline hover:text-primary">
              24×7 WhatsApp Support
            </Link>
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
              We collect only the details you provide during registration (name, email, 10-digit mobile number, target exam, and preferred medium) to personalize your practice experience.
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
