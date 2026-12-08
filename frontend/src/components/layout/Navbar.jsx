import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Award,
  History,
  LogIn,
  LogOut,
  Menu,
  PhoneCall,
  UserCheck,
  UserPlus,
  X,
} from 'lucide-react';
import {
  BRAND,
  CONTACT_INFO,
  NAV_LINKS,
  clearStudentProfile,
  getAttemptHistory,
  getStudentProfile,
  saveStudentProfile,
} from '../../data/siteConfig.js';
import { Container } from '../ui/Container.jsx';
import { Button } from '../ui/Button.jsx';
import { Avatar } from '../ui/Avatar.jsx';
import { Modal } from '../ui/Modal.jsx';
import { Input } from '../ui/Input.jsx';
import { Badge } from '../ui/Badge.jsx';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [student, setStudent] = useState(() => getStudentProfile());
  const [history, setHistory] = useState(() => getAttemptHistory());
  const [nameInput, setNameInput] = useState(() => getStudentProfile()?.name || '');
  const [targetExamInput, setTargetExamInput] = useState(
    () => getStudentProfile()?.targetExam || 'Bihar Daroga / SSC'
  );
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const syncAuth = () => {
      const next = getStudentProfile();
      setStudent(next);
      setNameInput(next?.name || '');
      setTargetExamInput(next?.targetExam || 'Bihar Daroga / SSC');
    };
    const syncHistory = () => setHistory(getAttemptHistory());

    window.addEventListener('mastertest:auth-change', syncAuth);
    window.addEventListener('mastertest:history-change', syncHistory);
    window.addEventListener('storage', syncAuth);
    return () => {
      window.removeEventListener('mastertest:auth-change', syncAuth);
      window.removeEventListener('mastertest:history-change', syncHistory);
      window.removeEventListener('storage', syncAuth);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) return;
    saveStudentProfile({
      name: trimmed,
      targetExam: targetExamInput.trim() || 'Competitive Exams',
      updatedAt: new Date().toISOString(),
    });
    setStudent(getStudentProfile());
  };

  const handleLogout = () => {
    clearStudentProfile();
    setStudent(null);
    setNameInput('');
  };

  const isNavItemActive = (to) => {
    if (to === '/') {
      return location.pathname === '/' && !location.hash;
    }
    const [, hashPart] = to.split('#');
    return location.pathname === '/' && location.hash === `#${hashPart}`;
  };

  return (
    <>
      <header
        className={[
          'sticky top-0 z-40 transition-all duration-200 border-b',
          scrolled
            ? 'bg-white/90 backdrop-blur-md border-[#E6F0FF] shadow-sm'
            : 'bg-white/95 backdrop-blur-sm border-[#E6F0FF]/80',
        ].join(' ')}
      >
        <Container size="xl" className="flex h-14 sm:h-[4.5rem] items-center justify-between gap-3">
          {/* Left: ExamNexa Logo + Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005CE6]"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-[#C4DAFA]">
              <img
                src="/images/examnexa-logo.jpg"
                alt="ExamNexa"
                className="h-full w-full object-cover scale-[1.08]"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-lg font-extrabold tracking-tight text-[#061844]">
                {BRAND.name}
              </span>
              <span className="text-[10px] font-semibold text-[#005CE6]">
                {BRAND.shortTagline}
              </span>
            </span>
          </Link>

          {/* Center: Desktop Primary Anchor Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1 xl:gap-2">
            {NAV_LINKS.map((item) => {
              const active = isNavItemActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={[
                    'relative px-3 py-2 text-[13.5px] font-semibold transition-colors whitespace-nowrap rounded-lg',
                    'after:absolute after:bottom-0.5 after:left-3 after:right-3 after:h-0.5 after:rounded-full after:transition-transform after:duration-200',
                    active
                      ? 'text-[#005CE6] bg-[#F4F8FF] after:bg-[#005CE6] after:scale-x-100'
                      : 'text-[#1E1E1E] hover:text-[#005CE6] hover:bg-[#F4F8FF]/80 after:bg-[#005CE6] after:scale-x-0 hover:after:scale-x-100',
                  ].join(' ')}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Progress + Login / Sign Up */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setProfileModalOpen(true)}
              aria-label="Open Student Profile"
              className="min-h-[38px] inline-flex items-center gap-1.5 rounded-lg border border-[#C4DAFA] bg-[#F4F8FF] hover:bg-[#E6F0FF] px-2.5 py-1.5 text-xs sm:text-sm font-semibold text-[#061844] transition-colors"
            >
              {student ? (
                <>
                  <Avatar name={student.name} size="sm" className="h-6 w-6 text-[10px]" />
                  <span className="hidden sm:inline max-w-[96px] truncate">{student.name}</span>
                </>
              ) : (
                <>
                  <History className="h-4 w-4 text-[#005CE6]" aria-hidden="true" />
                  <span className="hidden md:inline">Student Pass</span>
                </>
              )}
              {history.length > 0 && (
                <Badge variant="primary" size="sm" className="tabular-nums">
                  {history.length}
                </Badge>
              )}
            </button>

            <Link
              to="/login"
              className="hidden sm:inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3.5 rounded-lg border border-[#C4DAFA] bg-white text-[13px] font-semibold text-[#005CE6] hover:bg-[#F4F8FF] transition-colors whitespace-nowrap"
            >
              <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
              Login
            </Link>

            <Link
              to="/signup"
              className="tr-sheen inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3.5 sm:px-4 rounded-lg bg-gradient-to-r from-[#005CE6] to-[#00A6FF] text-white text-[12px] sm:text-[13px] font-bold shadow-cta-glow hover:from-[#003E9E] hover:to-[#0077FF] transition-all whitespace-nowrap"
            >
              <UserPlus className="h-3.5 w-3.5 hidden sm:inline" aria-hidden="true" />
              Sign Up
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg border border-[#C4DAFA] text-[#061844] hover:bg-[#F4F8FF]"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <div
            className="fixed inset-0 bg-[#041030]/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="fixed inset-y-0 right-0 w-72 max-w-[85vw] bg-white shadow-popover flex flex-col border-l border-[#C4DAFA]">
            <div className="flex items-center justify-between px-5 h-16 border-b border-[#E6F0FF]">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white ring-1 ring-[#C4DAFA]">
                  <img
                    src="/images/examnexa-logo.jpg"
                    alt="ExamNexa"
                    className="h-full w-full object-cover scale-[1.08]"
                  />
                </span>
                <span className="font-display font-bold text-[#061844]">{BRAND.name}</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-[#F4F8FF]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
              {NAV_LINKS.map((item) => {
                const active = isNavItemActive(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={[
                      'flex items-center min-h-[44px] px-3.5 rounded-xl text-sm font-semibold transition-colors',
                      active
                        ? 'bg-[#E6F0FF] text-[#005CE6]'
                        : 'text-slate-700 hover:bg-[#F4F8FF]',
                    ].join(' ')}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="p-4 border-t border-[#E6F0FF] space-y-2.5 bg-[#F4F8FF]">
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  className="flex min-h-[44px] items-center justify-center rounded-xl border border-[#C4DAFA] bg-white text-sm font-bold text-[#005CE6]"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="flex min-h-[44px] items-center justify-center rounded-xl bg-gradient-to-r from-[#005CE6] to-[#00A6FF] text-sm font-bold text-white shadow-sm"
                >
                  Sign Up
                </Link>
              </div>
              <a
                href={CONTACT_INFO.whatsappPrimary.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 text-xs font-semibold"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                24×7 WhatsApp ({CONTACT_INFO.whatsappPrimary.display})
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Student Profile & Local Progress Modal */}
      <Modal
        open={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        title="Student Pass & Saved Profile"
        description="Save your aspirant profile locally or sign in to sync your ExamNexa progress."
        size="md"
      >
        <div className="space-y-6">
          {student ? (
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#C4DAFA] bg-[#F4F8FF] p-4">
              <div className="flex items-center gap-3 min-w-0">
                <Avatar name={student.name} size="md" />
                <div className="min-w-0">
                  <p className="font-display font-bold text-[#061844] truncate">{student.name}</p>
                  <p className="text-xs text-slate-600 truncate">Target: {student.targetExam}</p>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                Sign Out
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handleSaveProfile}
              className="space-y-3 rounded-2xl border border-[#C4DAFA] bg-[#F4F8FF] p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#061844]">
                  <UserCheck className="h-4 w-4 text-[#005CE6]" aria-hidden="true" />
                  <span>Quick Guest Profile</span>
                </div>
                <Link
                  to="/login"
                  onClick={() => setProfileModalOpen(false)}
                  className="text-xs font-bold text-[#005CE6] hover:underline"
                >
                  Login with Account
                </Link>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <Input
                  label="Your Name"
                  placeholder="e.g., Amit Kumar"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  required
                />
                <Input
                  label="Target Exam"
                  placeholder="e.g., Bihar Daroga / SSC CGL"
                  value={targetExamInput}
                  onChange={(e) => setTargetExamInput(e.target.value)}
                />
              </div>
              <Button type="submit" size="sm">
                Save Student Profile
              </Button>
            </form>
          )}

          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display text-sm font-bold text-[#061844] flex items-center gap-2">
                <Award className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                Saved Browser Progress
              </h3>
              <span className="text-xs text-slate-500 tabular-nums">{history.length} saved</span>
            </div>

            {history.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#C4DAFA] p-5 text-center text-sm text-slate-600">
                No completed attempts recorded in this browser yet. Sign up or explore our active mock test categories below.
              </div>
            ) : (
              <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                {history.slice(0, 8).map((item, idx) => (
                  <Link
                    key={`${item.slug}-${item.savedAt}-${idx}`}
                    to="/#featured-tests"
                    onClick={() => setProfileModalOpen(false)}
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#C4DAFA] bg-white p-3 hover:border-[#005CE6]/60 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#061844] truncate">{item.title}</p>
                      <p className="text-xs text-slate-500">
                        {item.correct}/{item.totalQuestions} correct ·{' '}
                        {new Date(item.savedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <Badge variant={item.passed ? 'success' : 'warning'} className="tabular-nums">
                      {item.percentage}%
                    </Badge>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </Modal>
    </>
  );
}

export default Navbar;
