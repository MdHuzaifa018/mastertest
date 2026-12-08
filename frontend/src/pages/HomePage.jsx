import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  BookMarked,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Facebook,
  FileText,
  GraduationCap,
  Headphones,
  Instagram,
  Languages,
  Layers,
  LogIn,
  Mail,
  MessageCircle,
  Newspaper,
  Pause,
  Play,
  Search,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Target,
  Train,
  TrendingUp,
  UserPlus,
  X,
  Youtube,
  Zap,
} from 'lucide-react';
import {
  BSEB_FEATURED_BANNER,
  CURRENT_AFFAIRS_HIGHLIGHTS,
  EXAM_PREP_CATEGORIES,
  EXPLORE_EXAMS,
  FEATURED_MOCK_TESTS,
  HERO_SLIDES,
  HOME_HERO,
  HOME_SEARCH_FILTERS,
  POPULAR_TEST_SERIES,
  SUPPORT_FAQS,
  TEACHERS_NOTES,
  WHY_CHOOSE_FEATURES,
} from '../data/homeData.js';
import {
  BIHAR_EXAMS,
  BSEB_CLASS_10_SUBJECTS,
  BSEB_CLASS_12_SUBJECTS,
  MY_COURSES,
} from '../data/examCatalog.js';
import { CONTACT_INFO, SOCIAL_LINKS, getStudentProfile } from '../data/siteConfig.js';
import { Container } from '../components/ui/Container.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Badge } from '../components/ui/Badge.jsx';
import { Card } from '../components/ui/Card.jsx';
import { SectionHeader } from '../components/ui/SectionHeader.jsx';
import { Accordion } from '../components/ui/Accordion.jsx';
import { Modal } from '../components/ui/Modal.jsx';

const EXPLORE_ICON_MAP = {
  'bihar-state': ShieldCheck,
  ssc: Target,
  'bseb-10': GraduationCap,
  'bseb-12': BookOpen,
  railway: Train,
  'current-affairs': Newspaper,
  teaching: Award,
  cbse: Layers,
  notes: FileText,
  'upsc-neet': Sparkles,
};

const WHY_ICON_MAP = {
  'curated-content': BookMarked,
  'daily-ca': Newspaper,
  'progress-analytics': BarChart3,
  'competitive-edge': TrendingUp,
};

const SOCIAL_ICON_MAP = {
  youtube: Youtube,
  telegram: Send,
  instagram: Instagram,
  facebook: Facebook,
};

const CATEGORY_TO_PREP_TAB = {
  'Bihar State': 'bihar',
  SSC: 'ssc',
  Railways: 'railway-ca',
  'Current Affairs': 'railway-ca',
  'BSEB 10th': 'bseb-10',
  'BSEB 12th': 'bseb-12',
  National: 'notes-coming-soon',
  Notes: 'notes-coming-soon',
};

const AUTO_SLIDE_MS = 4000;

function SlideBadge({ variant, label }) {
  if (variant === 'live') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-coral/40 bg-coral/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
        <span className="h-2 w-2 rounded-full bg-coral tr-pulse-ring shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  if (variant === 'popular') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-200">
        <Star className="h-3 w-3 fill-current" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-200">
      <span>{label}</span>
    </span>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const searchInputId = useId();
  const listboxId = useId();
  const searchContainerRef = useRef(null);

  // Horizontal Hero Auto-Scroll Carousel state (only pauses when user explicitly clicks Pause)
  const [slideIndex, setSlideIndex] = useState(0);
  const [sliderPaused, setSliderPaused] = useState(false);
  const [slideProgress, setSlideProgress] = useState(0);
  const slideStartRef = useRef(Date.now());

  // Verified Exam Preview Modal state
  const [previewExam, setPreviewExam] = useState(null);

  // Search combobox state
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  // Exam Preparation Categories tab state
  const [activePrepTabId, setActivePrepTabId] = useState(
    EXAM_PREP_CATEGORIES[0]?.id || 'bihar'
  );

  // Logged-in student indicator
  const [student, setStudent] = useState(() => getStudentProfile());

  useEffect(() => {
    const syncAuth = () => setStudent(getStudentProfile());
    window.addEventListener('mastertest:auth-change', syncAuth);
    return () => window.removeEventListener('mastertest:auth-change', syncAuth);
  }, []);

  // Reliable 4000ms auto-scroll carousel using wall-clock elapsed time
  useEffect(() => {
    if (sliderPaused || HERO_SLIDES.length <= 1) return undefined;

    slideStartRef.current = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - slideStartRef.current;
      if (elapsed >= AUTO_SLIDE_MS) {
        slideStartRef.current = Date.now();
        setSlideProgress(0);
        setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
      } else {
        setSlideProgress((elapsed / AUTO_SLIDE_MS) * 100);
      }
    }, 80);

    return () => clearInterval(interval);
  }, [sliderPaused, slideIndex]);

  // Unified search index routing strictly to valid Home anchors
  const searchIndex = useMemo(() => {
    const courseItems = MY_COURSES.map((c) => ({
      id: `course-${c.id}`,
      title: c.title,
      subtitle: `${c.category} · ${c.questionsCount} · ${c.duration}`,
      category: c.category,
      secondaryCategory: c.secondaryCategory,
      level: c.level,
      status: c.status,
      categoryTab: CATEGORY_TO_PREP_TAB[c.category] || 'bihar',
      to: c.category === 'Notes' ? '/#notes' : '/#prep-categories',
      keywords: `${c.title} ${c.category} ${c.description} ${c.language}`.toLowerCase(),
    }));

    const biharItems = BIHAR_EXAMS.map((b) => ({
      id: `bihar-${b.id}`,
      title: b.title,
      subtitle: `Bihar State · ${b.questionsCount} · ${b.duration}`,
      category: 'Bihar State',
      level: 'Medium',
      status: b.status,
      categoryTab: 'bihar',
      to: '/#prep-categories',
      keywords: `${b.title} ${b.subtitle} bihar state`.toLowerCase(),
    }));

    const bseb10Items = BSEB_CLASS_10_SUBJECTS.map((s) => ({
      id: `bseb10-${s.id}`,
      title: s.name,
      subtitle: `BSEB Class 10 · ${s.hindiName} · ${s.questions} Qs`,
      category: 'BSEB 10th',
      level: 'Easy',
      status: 'active',
      categoryTab: 'bseb-10',
      to: '/#prep-categories',
      keywords: `bseb class 10 10th ${s.name} ${s.hindiName} bihar board`.toLowerCase(),
    }));

    const bseb12Items = BSEB_CLASS_12_SUBJECTS.map((s) => ({
      id: `bseb12-${s.id}`,
      title: s.name,
      subtitle: `BSEB Class 12 · ${s.stream} · ${s.questions} Qs`,
      category: 'BSEB 12th',
      level: 'Easy',
      status: 'active',
      categoryTab: 'bseb-12',
      to: '/#prep-categories',
      keywords: `bseb class 12 12th ${s.name} ${s.hindiName} ${s.stream} bihar board`.toLowerCase(),
    }));

    const notesItems = TEACHERS_NOTES.map((n) => ({
      id: `note-${n.id}`,
      title: n.title,
      subtitle: `Teacher's Notes · ${n.teacher}`,
      category: 'Notes',
      level: 'Easy',
      status: 'active',
      categoryTab: 'notes-coming-soon',
      to: '/#notes',
      keywords: `${n.title} ${n.shortTitle} ${n.topic} ${n.teacher} notes grammar pdf`.toLowerCase(),
    }));

    return [...courseItems, ...biharItems, ...bseb10Items, ...bseb12Items, ...notesItems];
  }, []);

  const filteredSuggestions = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return searchIndex
      .filter((item) => {
        const matchesCat =
          selectedCategory === 'all' ||
          item.category === selectedCategory ||
          item.secondaryCategory === selectedCategory;
        const matchesLevel = selectedLevel === 'all' || item.level === selectedLevel;
        const matchesQuery = !trimmed || item.keywords.includes(trimmed);
        return matchesCat && matchesLevel && matchesQuery;
      })
      .slice(0, 8);
  }, [searchIndex, query, selectedCategory, selectedLevel]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
        setDropdownOpen(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const jumpToSectionAndTab = (to, categoryTab) => {
    if (categoryTab) {
      setActivePrepTabId(categoryTab);
    }
    setDropdownOpen(false);
    setActiveIndex(-1);
    if (to && to.startsWith('/#')) {
      const targetId = to.slice(2);
      navigate(to);
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return;
    }
    navigate(to || '/#prep-categories');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (activeIndex >= 0 && filteredSuggestions[activeIndex]) {
      const chosen = filteredSuggestions[activeIndex];
      jumpToSectionAndTab(chosen.to, chosen.categoryTab);
      return;
    }
    if (filteredSuggestions.length > 0) {
      const first = filteredSuggestions[0];
      jumpToSectionAndTab(first.to, first.categoryTab);
      return;
    }
    const fallbackTab = CATEGORY_TO_PREP_TAB[selectedCategory] || 'bihar';
    jumpToSectionAndTab('/#prep-categories', fallbackTab);
  };

  const handleSearchKeyDown = (e) => {
    if (!dropdownOpen && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      setDropdownOpen(true);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev < filteredSuggestions.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : filteredSuggestions.length - 1));
    } else if (e.key === 'Escape') {
      setDropdownOpen(false);
      setActiveIndex(-1);
    }
  };

  const activePrepCategory =
    EXAM_PREP_CATEGORIES.find((cat) => cat.id === activePrepTabId) ||
    EXAM_PREP_CATEGORIES[0];

  const handlePrevSlide = () => {
    slideStartRef.current = Date.now();
    setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
    setSlideProgress(0);
  };

  const handleNextSlide = () => {
    slideStartRef.current = Date.now();
    setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    setSlideProgress(0);
  };

  const handleSelectSlide = (idx) => {
    slideStartRef.current = Date.now();
    setSlideIndex(idx);
    setSlideProgress(0);
  };

  const handleHeroKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrevSlide();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNextSlide();
    }
  };

  return (
    <div className="overflow-x-hidden bg-white">
      {/* 1. Full-Width Horizontal Auto-Scrolling Hero Slider with Background Artwork */}
      <section
        tabIndex={0}
        onKeyDown={handleHeroKeyDown}
        aria-roledescription="carousel"
        aria-label="ExamNexa Featured Exam Categories Slider"
        className="relative w-full overflow-hidden text-white focus:outline-none"
      >
        {/* Hero Background Photo + ExamNexa Midnight Navy & Electric Blue Scrim */}
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center scale-[1.02] -hue-rotate-15 saturate-110"
          style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#041030]/90 via-[#061844]/78 to-[#0052D4]/72"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 tr-dot-grid opacity-45" aria-hidden="true" />

        <Container className="relative max-w-[82.5rem] pt-6 pb-8 sm:pt-9 sm:pb-11">
          {/* Top Bar: Brand Trust Pill & Carousel Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/15">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm pl-1.5 pr-3.5 py-1 text-xs font-semibold text-white">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white ring-1 ring-white/25">
                <img
                  src="/images/examnexa-logo.jpg"
                  alt="ExamNexa"
                  className="h-full w-full object-cover scale-[1.08]"
                />
              </span>
              <span className="h-2 w-2 rounded-full bg-gold shrink-0" aria-hidden="true" />
              <span>{HOME_HERO.statusLabel} · {HOME_HERO.headline}</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-white/85 tabular-nums mr-1">
                {slideIndex + 1} / {HERO_SLIDES.length}
              </span>
              <button
                type="button"
                onClick={() => {
                  slideStartRef.current = Date.now();
                  setSliderPaused((p) => !p);
                }}
                aria-label={sliderPaused ? 'Resume hero auto-scroll' : 'Pause hero auto-scroll'}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors"
              >
                {sliderPaused ? (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={handlePrevSlide}
                aria-label="Previous hero slide"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNextSlide}
                aria-label="Next hero slide"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Horizontal Sliding Track Viewport */}
          <div className="mt-6 sm:mt-8 overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-out will-change-transform"
              style={{ transform: `translateX(-${slideIndex * 100}%)` }}
            >
              {HERO_SLIDES.map((slide, idx) => (
                <div
                  key={slide.id}
                  aria-hidden={idx !== slideIndex}
                  className="w-full shrink-0 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center"
                >
                  {/* Left Column: Focused Slide Headline, 1-Line Copy & CTAs */}
                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <SlideBadge variant={slide.badgeVariant} label={slide.badgeLabel} />
                      <span
                        className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold ${slide.accentPillClass}`}
                      >
                        {slide.tag}
                      </span>
                    </div>

                    {idx === 0 ? (
                      <h1 className="font-display text-3xl sm:text-4xl lg:text-[3.15rem] font-extrabold tracking-tight leading-[1.08] text-white">
                        {slide.title}
                      </h1>
                    ) : (
                      <h2 className="font-display text-3xl sm:text-4xl lg:text-[3.15rem] font-extrabold tracking-tight leading-[1.08] text-white">
                        {slide.title}
                      </h2>
                    )}

                    <p className="text-sm sm:text-base lg:text-lg text-white/85 leading-relaxed max-w-xl">
                      {slide.subtitle}
                    </p>

                    <div className="flex flex-wrap items-center gap-2">
                      {slide.stats.map((st) => (
                        <span
                          key={st}
                          className="rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white"
                        >
                          {st}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        tabIndex={idx === slideIndex ? 0 : -1}
                        onClick={() => jumpToSectionAndTab(slide.ctaTo, slide.categoryTab)}
                        className="tr-sheen group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gold hover:bg-amber-300 px-6 py-3 text-sm sm:text-base font-extrabold text-[#041030] shadow-lg transition-all"
                      >
                        <span>{slide.ctaLabel}</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>

                      {student ? (
                        <span className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white">
                          <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                          Signed in as {student.name}
                        </span>
                      ) : (
                        <>
                          <Link
                            to="/signup"
                            tabIndex={idx === slideIndex ? 0 : -1}
                            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 hover:bg-white/20 px-5 py-3 text-sm font-bold text-white transition-colors"
                          >
                            <UserPlus className="h-4 w-4" aria-hidden="true" />
                            Create Free Account
                          </Link>
                          <Link
                            to="/login"
                            tabIndex={idx === slideIndex ? 0 : -1}
                            className="inline-flex min-h-[44px] items-center gap-1.5 px-3 text-sm font-bold text-amber-200 hover:text-white transition-colors"
                          >
                            <LogIn className="h-4 w-4" aria-hidden="true" />
                            Login
                          </Link>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Framed Visual Showcase Image + Compact Test Chips */}
                  <div className="lg:col-span-5">
                    <div className="rounded-3xl border border-white/20 bg-white/10 backdrop-blur-md p-3.5 sm:p-4 space-y-3 shadow-bento">
                      <div className="relative overflow-hidden rounded-2xl border border-white/15">
                        <img
                          src={slide.image || '/images/hero-showcase.jpg'}
                          alt={`${slide.tag} exam preparation showcase`}
                          className="h-40 sm:h-44 w-full object-cover -hue-rotate-15 saturate-105"
                        />
                        <div
                          className="absolute inset-0 bg-gradient-to-t from-[#041030]/85 via-[#061844]/25 to-transparent"
                          aria-hidden="true"
                        />
                        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-white">{slide.tag}</span>
                          <span className="rounded-full bg-gold px-2.5 py-0.5 text-[11px] font-extrabold text-[#041030]">
                            100% Free
                          </span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        {slide.highlights.map((hl) => (
                          <button
                            key={hl.name}
                            type="button"
                            tabIndex={idx === slideIndex ? 0 : -1}
                            onClick={() =>
                              setPreviewExam({
                                title: hl.name,
                                category: slide.tag,
                                meta: hl.meta,
                                sourceRoute: hl.sourceRoute,
                                status: hl.meta.includes('Coming Soon') ? 'coming-soon' : 'active',
                                pricing: '100% Free Web Access',
                              })
                            }
                            className="group w-full text-left flex items-center justify-between gap-3 rounded-xl bg-white px-3.5 py-2.5 text-[#1E1E1E] shadow-sm hover:ring-2 hover:ring-gold transition-all"
                          >
                            <div className="min-w-0">
                              <p className="font-display text-sm font-bold text-[#1E1E1E] group-hover:text-primary truncate">
                                {hl.name}
                              </p>
                              <p className="text-[11px] font-medium text-slate-500 truncate">
                                {hl.meta}
                              </p>
                            </div>
                            <ArrowRight
                              className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 5-Tab Slide Selector Pills with Animated Progress Bar */}
          <div
            className="mt-7 flex flex-wrap items-center justify-between gap-3"
            role="tablist"
            aria-label="Choose hero slide category"
          >
            <div className="flex flex-wrap items-center gap-2">
              {HERO_SLIDES.map((s, idx) => {
                const isActive = idx === slideIndex;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectSlide(idx)}
                    className={[
                      'relative overflow-hidden min-h-[38px] rounded-full px-4 py-1.5 text-xs font-bold transition-all',
                      isActive
                        ? 'bg-white text-[#041030] shadow-sm'
                        : 'border border-white/20 bg-white/10 text-white/85 hover:bg-white/20',
                    ].join(' ')}
                  >
                    <span className="relative z-10">{s.tag}</span>
                    {isActive && (
                      <span
                        className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-primary via-coral to-gold transition-all duration-75"
                        style={{ width: `${sliderPaused ? 100 : Math.min(100, slideProgress)}%` }}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="hidden sm:flex items-center gap-1.5">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={`dot-${s.id}`}
                  type="button"
                  aria-label={`Jump to slide ${idx + 1}`}
                  onClick={() => handleSelectSlide(idx)}
                  className={[
                    'h-2 rounded-full transition-all',
                    idx === slideIndex ? 'w-7 bg-gold' : 'w-2 bg-white/35 hover:bg-white/60',
                  ].join(' ')}
                />
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Docked Live Search & Non-Clipping Quick Stats Strip */}
      <section className="relative tr-hero-mesh border-b border-lavender-border/80">
        <Container className="max-w-[82.5rem] py-5 sm:py-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            {/* Search Combobox */}
            <div ref={searchContainerRef} className="lg:col-span-7 relative">
              <form
                onSubmit={handleSearchSubmit}
                className="rounded-2xl bg-white p-2 shadow-card border border-lavender-border focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15 transition-all"
              >
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1 flex items-center">
                    <Search
                      className="pointer-events-none absolute left-3.5 h-4 w-4 text-primary-light"
                      aria-hidden="true"
                    />
                    <label htmlFor={searchInputId} className="sr-only">
                      Search mock tests, subjects, or exams
                    </label>
                    <input
                      id={searchInputId}
                      type="text"
                      role="combobox"
                      aria-expanded={dropdownOpen}
                      aria-controls={listboxId}
                      aria-activedescendant={
                        activeIndex >= 0 && filteredSuggestions[activeIndex]
                          ? `search-opt-${filteredSuggestions[activeIndex].id}`
                          : undefined
                      }
                      aria-autocomplete="list"
                      value={query}
                      onFocus={() => setDropdownOpen(true)}
                      onChange={(e) => {
                        setQuery(e.target.value);
                        setDropdownOpen(true);
                        setActiveIndex(-1);
                      }}
                      onKeyDown={handleSearchKeyDown}
                      placeholder="Search Bihar Daroga, SSC CGL, 12th Physics, Tense..."
                      className="w-full min-h-[44px] rounded-xl bg-lavender-wash/70 pl-10 pr-9 py-2.5 text-sm text-[#1E1E1E] placeholder:text-slate-400 border border-transparent focus:bg-white focus:border-lavender-border focus:outline-none"
                    />
                    {query.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setQuery('');
                          setActiveIndex(-1);
                          setDropdownOpen(true);
                        }}
                        aria-label="Clear search"
                        className="absolute right-2.5 rounded-lg p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-200/70"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <label htmlFor="hero-category-select" className="sr-only">
                      Exam category
                    </label>
                    <select
                      id="hero-category-select"
                      value={selectedCategory}
                      onChange={(e) => {
                        setSelectedCategory(e.target.value);
                        setDropdownOpen(true);
                        setActiveIndex(-1);
                      }}
                      className="min-h-[44px] rounded-xl border border-lavender-border bg-lavender-wash/60 px-3 py-2 text-xs sm:text-sm font-semibold text-[#1E1E1E] focus:border-primary focus:outline-none max-w-[160px]"
                    >
                      {HOME_SEARCH_FILTERS.categories.map((cat) => (
                        <option key={cat.value} value={cat.value}>
                          {cat.label}
                        </option>
                      ))}
                    </select>

                    <button
                      type="submit"
                      className="tr-sheen min-h-[44px] inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-primary to-primary-grad2 px-5 py-2.5 text-sm font-bold text-white shadow-cta-glow hover:shadow-cta-glow-lg active:scale-[0.98] transition-all shrink-0"
                    >
                      Search
                    </button>
                  </div>
                </div>
              </form>

              {dropdownOpen && (
                <div
                  id={listboxId}
                  role="listbox"
                  aria-label="Matching mock tests and study resources"
                  className="absolute left-0 right-0 top-full mt-2 z-30 rounded-2xl border border-lavender-border bg-white text-[#1E1E1E] shadow-popover overflow-hidden"
                >
                  <div className="flex items-center justify-between px-4 py-2 bg-lavender-wash border-b border-lavender-surface text-xs text-slate-600">
                    <span className="font-medium">
                      {query.trim()
                        ? `Matches for "${query.trim()}"`
                        : 'Quick Jump — Verified ExamNexa Exams'}
                    </span>
                    <div className="flex items-center gap-2">
                      <label htmlFor="hero-level-select" className="sr-only">
                        Difficulty level
                      </label>
                      <select
                        id="hero-level-select"
                        value={selectedLevel}
                        onChange={(e) => setSelectedLevel(e.target.value)}
                        className="rounded-lg border border-lavender-border bg-white px-2 py-1 text-xs font-medium text-[#1E1E1E]"
                      >
                        {HOME_SEARCH_FILTERS.levels.map((lvl) => (
                          <option key={lvl.value} value={lvl.value}>
                            {lvl.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {filteredSuggestions.length === 0 ? (
                    <div className="px-4 py-6 text-center text-sm text-slate-600">
                      No direct match found.{' '}
                      <button
                        type="button"
                        onClick={() => {
                          setQuery('');
                          setSelectedCategory('all');
                          setSelectedLevel('all');
                        }}
                        className="font-semibold text-primary hover:underline"
                      >
                        Reset filters
                      </button>
                    </div>
                  ) : (
                    <ul className="max-h-72 overflow-y-auto divide-y divide-lavender-surface">
                      {filteredSuggestions.map((item, idx) => {
                        const isHighlighted = idx === activeIndex;
                        return (
                          <li
                            key={item.id}
                            id={`search-opt-${item.id}`}
                            role="option"
                            aria-selected={isHighlighted}
                          >
                            <button
                              type="button"
                              onClick={() => jumpToSectionAndTab(item.to, item.categoryTab)}
                              className={[
                                'w-full text-left flex items-center justify-between gap-3 px-4 py-3 transition-colors',
                                isHighlighted ? 'bg-lavender-surface' : 'hover:bg-lavender-wash',
                              ].join(' ')}
                            >
                              <div className="min-w-0">
                                <p className="text-sm font-bold text-[#1E1E1E] truncate">
                                  {item.title}
                                </p>
                                <p className="text-xs text-slate-500 truncate">{item.subtitle}</p>
                              </div>
                              <div className="flex items-center gap-2 shrink-0">
                                <Badge
                                  variant={item.status === 'coming-soon' ? 'warning' : 'primary'}
                                  size="sm"
                                >
                                  {item.status === 'coming-soon' ? 'Coming Soon' : item.category}
                                </Badge>
                                <ArrowRight className="h-4 w-4 text-primary-light" aria-hidden="true" />
                              </div>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              )}
            </div>

            {/* Clean Non-Clipping Verified Stats */}
            <dl className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {HOME_HERO.quickHighlights.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-lavender-border bg-white px-3 py-2.5 shadow-card"
                >
                  <dt className="text-[11px] font-semibold text-slate-500 leading-tight">
                    {stat.label}
                  </dt>
                  <dd className="mt-0.5 font-display text-base sm:text-lg font-extrabold text-[#1E1E1E] tabular-nums">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* 2. Explore Exams (Crisp Icon + Title + Short Count Pill) */}
      <section
        id="explore-exams"
        className="scroll-mt-20 py-11 sm:py-14 bg-lavender-surface border-b border-lavender-border/60"
      >
        <Container className="max-w-[82.5rem]">
          <SectionHeader
            title="Explore Exams"
            subtitle="Verified exam categories and study material hubs on ExamNexa."
            action={
              <Button
                as={Link}
                to="/#prep-categories"
                variant="outline"
                size="sm"
                className="border-lavender-border bg-white text-[#1E1E1E] hover:border-primary/40"
              >
                All Categories
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />

          <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5 sm:gap-4">
            {EXPLORE_EXAMS.map((exam) => {
              const Icon = EXPLORE_ICON_MAP[exam.id] || BookOpen;
              return (
                <button
                  key={exam.id}
                  type="button"
                  onClick={() => jumpToSectionAndTab(exam.to, exam.categoryTab)}
                  className="group rounded-2xl border border-lavender-border bg-white p-4 sm:p-5 shadow-card hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card-hover transition-all flex flex-col items-center text-center"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-lavender-surface bg-lavender-wash text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3 font-display text-sm font-bold text-[#1E1E1E] group-hover:text-primary transition-colors">
                    {exam.name}
                  </h3>
                  <span
                    className={[
                      'mt-1.5 inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                      exam.status === 'coming-soon'
                        ? 'bg-amber-50 text-amber-800 border border-amber-200'
                        : exam.status === 'partial'
                        ? 'bg-cobalt-50 text-primary border border-lavender-border'
                        : 'bg-[#16A34A]/10 text-[#16A34A]',
                    ].join(' ')}
                  >
                    {exam.shortMeta || exam.countLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Full-Width Elevated ExamNexa App Promo Banner */}
      <section
        id="examnexa-app"
        className="scroll-mt-20 py-8 sm:py-10 bg-white border-b border-lavender-surface"
      >
        <Container className="max-w-[82.5rem]">
          <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-[#C4DAFA] bg-[#061844] shadow-elevated">
            <img
              src="/images/examnexa-app-banner.jpg"
              alt="ExamNexa — Practice, Prepare, Succeed. Online MCQ Practice & Mock Test App on Google Play Store"
              className="w-full h-auto block"
            />
            <div className="bg-[#F4F8FF] border-t border-[#C4DAFA] px-4 py-3 sm:px-6 sm:py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary text-white">
                  <Smartphone className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="font-display text-xs sm:text-sm font-bold text-[#061844]">
                  ExamNexa App — 100% Free MCQ &amp; Mock Test Practice
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <Button
                  as="a"
                  href="https://play.google.com/store/search?q=Exam%20Nexa&c=apps"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="navy"
                  size="sm"
                >
                  Find on Google Play
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
                <Button
                  as={Link}
                  to={student ? '/#popular-series' : '/signup'}
                  variant="primary"
                  size="sm"
                >
                  Practice Free on Web
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Popular Test Series (Clean Cards with 1-Line Subtitle & Spec Row) */}
      <section
        id="popular-series"
        className="scroll-mt-20 py-11 sm:py-14 bg-gradient-to-b from-white to-lavender-wash/50 border-b border-lavender-surface"
      >
        <Container className="max-w-[82.5rem]">
          <SectionHeader
            title="Popular Test Series"
            subtitle="Full-length Bihar, SSC, Railway, and BSEB board series."
            action={
              <Button as={Link} to="/signup" size="sm">
                Create Free Account
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />

          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {POPULAR_TEST_SERIES.map((series) => {
              const badgeTone =
                series.badge === 'Popular'
                  ? 'bg-gold/15 text-gold-deep border-gold/30'
                  : series.badge === 'Sectional Timer'
                  ? 'bg-primary-bg text-primary border-lavender-border'
                  : 'bg-[#16A34A]/10 text-[#16A34A] border-[#16A34A]/20';

              return (
                <Card
                  key={series.id}
                  variant="interactive"
                  className="flex flex-col justify-between border-lavender-border hover:border-primary/40"
                >
                  <div className="p-5 space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-500">{series.category}</span>
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${badgeTone}`}
                      >
                        {series.badge}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-lg font-extrabold text-[#1E1E1E] leading-snug">
                        {series.title}
                      </h3>
                      {series.description && (
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                          {series.description}
                        </p>
                      )}
                    </div>

                    <dl className="grid grid-cols-3 gap-2 rounded-xl bg-lavender-wash/70 border border-lavender-surface p-3 text-xs">
                      <div>
                        <dt className="text-slate-500">Questions</dt>
                        <dd className="mt-0.5 font-mono font-bold text-[#1E1E1E] tabular-nums">
                          {series.questionsLabel}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">Duration</dt>
                        <dd className="mt-0.5 font-mono font-bold text-[#1E1E1E]">
                          {series.durationLabel}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">Marking</dt>
                        <dd className="mt-0.5 font-mono font-bold text-[#1E1E1E]">
                          {series.markingLabel}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="px-5 py-3.5 border-t border-lavender-surface bg-lavender-wash/30 flex items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded-full bg-[#16A34A]/10 px-2.5 py-1 text-[11px] font-bold text-[#16A34A]">
                      {series.pricingLabel}
                    </span>
                    <Button
                      type="button"
                      size="sm"
                      className="group"
                      onClick={() =>
                        setPreviewExam({
                          title: series.title,
                          category: series.category,
                          questions: series.questionsLabel,
                          duration: series.durationLabel,
                          marking: series.markingLabel,
                          language: series.languageLabel,
                          pricing: series.pricingLabel,
                          sourceRoute: series.sourceRoute,
                          status: 'active',
                        })
                      }
                    >
                      Preview &amp; Practice
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 4. Featured Mock Tests (Clean 3-Col Grid) */}
      <section
        id="featured-tests"
        className="scroll-mt-20 py-11 sm:py-14 bg-white border-b border-lavender-surface"
      >
        <Container className="max-w-[82.5rem]">
          <SectionHeader
            title="Featured Mock Tests"
            subtitle="Active bilingual CBT mock tests ready to practice."
            action={
              <Button
                as={Link}
                to="/#current-affairs"
                variant="outline"
                size="sm"
                className="border-lavender-border text-[#1E1E1E] hover:border-primary/40"
              >
                Current Affairs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />

          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURED_MOCK_TESTS.map((test) => {
              const isLive = test.status === 'LIVE';
              return (
                <div
                  key={test.id}
                  className="rounded-2xl border border-lavender-border bg-white p-5 shadow-card hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card-hover transition-all flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
                      <span
                        className={[
                          'inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider',
                          isLive ? 'text-coral' : 'text-[#16A34A]',
                        ].join(' ')}
                      >
                        <span
                          className={[
                            'h-2 w-2 rounded-full',
                            isLive ? 'bg-coral tr-pulse-ring' : 'bg-[#16A34A]',
                          ].join(' ')}
                          aria-hidden="true"
                        />
                        {test.status}
                      </span>
                      <span className="font-mono text-xs font-bold text-primary">
                        {test.markingLabel}
                      </span>
                    </div>

                    <h3 className="font-display text-base sm:text-lg font-bold text-[#1E1E1E] leading-snug">
                      {test.title}
                    </h3>

                    {test.description && (
                      <p className="text-xs text-slate-600">{test.description}</p>
                    )}

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-slate-600 pt-1">
                      <span className="inline-flex items-center gap-1">
                        <FileText className="h-3.5 w-3.5 text-primary-light" aria-hidden="true" />
                        {test.questionsLabel}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-primary-light" aria-hidden="true" />
                        {test.durationLabel}
                      </span>
                      <span className="text-slate-500">{test.languageLabel}</span>
                    </div>
                  </div>

                  <Button
                    type="button"
                    className="w-full group"
                    onClick={() =>
                      setPreviewExam({
                        title: test.title,
                        category: test.category,
                        questions: test.questionsLabel,
                        duration: test.durationLabel,
                        marking: test.markingLabel,
                        language: test.languageLabel,
                        pricing: '100% Free Web Access',
                        sourceRoute: test.sourceRoute,
                        status: 'active',
                      })
                    }
                  >
                    Preview &amp; Practice
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Button>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 5. Exam Preparation Categories Interactive Explorer */}
      <section
        id="prep-categories"
        className="scroll-mt-20 py-11 sm:py-14 bg-lavender-wash/70 border-b border-lavender-surface"
      >
        <Container className="max-w-[82.5rem] space-y-6">
          <SectionHeader
            title="Exam Preparation Categories"
            subtitle="Browse verified exams and board subjects by category."
            action={
              <Button as={Link} to={activePrepCategory.hubTo} variant="primary" size="sm">
                Start {activePrepCategory.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />

          <div
            role="tablist"
            aria-label="Exam preparation categories"
            className="flex flex-wrap items-center gap-2 rounded-2xl border border-lavender-border bg-white p-2 shadow-card"
          >
            {EXAM_PREP_CATEGORIES.map((cat) => {
              const isSelected = cat.id === activePrepTabId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActivePrepTabId(cat.id)}
                  className={[
                    'min-h-[40px] rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-all',
                    isSelected
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-slate-600 hover:bg-lavender-surface/70 hover:text-[#1E1E1E]',
                  ].join(' ')}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            aria-label={activePrepCategory.label}
            className="rounded-3xl border border-lavender-border bg-white p-5 sm:p-6 shadow-card space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-lavender-surface">
              <div>
                <h3 className="font-display text-lg font-bold text-[#1E1E1E]">
                  {activePrepCategory.label}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  {activePrepCategory.description}
                </p>
              </div>
              <span className="text-xs font-mono font-semibold text-primary tabular-nums">
                {activePrepCategory.items.length} entries
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {activePrepCategory.items.map((item) => {
                const isSoon = item.status === 'coming-soon';
                return (
                  <button
                    key={`${activePrepCategory.id}-${item.title}`}
                    type="button"
                    onClick={() =>
                      item.to === '/#notes'
                        ? jumpToSectionAndTab('/#notes')
                        : setPreviewExam({
                            title: item.title,
                            category: activePrepCategory.label,
                            meta: item.meta,
                            sourceRoute: item.sourceRoute,
                            status: item.status,
                            pricing: '100% Free Web Access',
                          })
                    }
                    className="group w-full text-left flex items-center justify-between gap-4 rounded-2xl border border-lavender-surface bg-lavender-wash/40 p-4 hover:bg-white hover:border-primary/40 hover:shadow-card-hover transition-all"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={[
                            'inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase',
                            isSoon
                              ? 'bg-amber-50 text-amber-800 border border-amber-200'
                              : 'bg-[#16A34A]/10 text-[#16A34A]',
                          ].join(' ')}
                        >
                          {isSoon ? 'Coming Soon' : 'Active'}
                        </span>
                        {item.sourceRoute && (
                          <span className="font-mono text-[10px] text-slate-500">
                            {item.sourceRoute}
                          </span>
                        )}
                      </div>
                      <p className="font-display text-sm sm:text-base font-bold text-[#1E1E1E] group-hover:text-primary transition-colors">
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-600">{item.meta}</p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white border border-lavender-border text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* 6. BSEB & Prep Visual Banner + Compact Current Affairs & Notes */}
      <section className="py-11 sm:py-14 bg-white border-b border-lavender-surface">
        <Container className="max-w-[82.5rem] space-y-12">
          {/* BSEB Visual Banner with /images/prep-banner.jpg */}
          <div
            id="bseb-banner"
            className="scroll-mt-20 relative rounded-3xl tr-dark-bento text-white p-6 sm:p-8 lg:p-10 shadow-bento overflow-hidden"
          >
            <div className="pointer-events-none absolute inset-0 tr-dot-grid" aria-hidden="true" />
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="inline-flex items-center rounded-full bg-gold px-3 py-1 text-xs font-extrabold text-[#041030]">
                    {BSEB_FEATURED_BANNER.badge}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-[#2FD27F]/20 px-3 py-1 text-xs font-bold text-[#5CF0A5]">
                    {BSEB_FEATURED_BANNER.subjectCount}
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                  {BSEB_FEATURED_BANNER.title}
                </h2>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-xl">
                  {BSEB_FEATURED_BANNER.description}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => jumpToSectionAndTab('/#prep-categories', 'bseb-10')}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-gold hover:bg-amber-300 px-5 py-2.5 text-sm font-extrabold text-[#041030] shadow-sm transition-colors"
                  >
                    <span>{BSEB_FEATURED_BANNER.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <Link
                    to="/signup"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-white/30 bg-white/10 hover:bg-white/20 px-5 py-2.5 text-sm font-bold text-white transition-colors"
                  >
                    Create Free Account
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-2xl border border-white/20 shadow-elevated">
                  <img
                    src={BSEB_FEATURED_BANNER.image || '/images/prep-banner.jpg'}
                    alt="BSEB Class 10 and 12 board exam preparation"
                    className="h-48 sm:h-56 w-full object-cover -hue-rotate-15 saturate-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#041030]/45 via-transparent to-[#005CE6]/20"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Current Affairs Spotlight */}
          <div id="current-affairs" className="scroll-mt-20">
            <SectionHeader
              title="Daily Update — Current Affairs"
              subtitle="Top national, policy, international & economy quiz topics."
              action={
                <Button
                  as={Link}
                  to="/#featured-tests"
                  variant="outline"
                  size="sm"
                  className="border-lavender-border text-[#1E1E1E] hover:border-primary/40"
                >
                  Practice Quizzes
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              }
            />

            <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {CURRENT_AFFAIRS_HIGHLIGHTS.filter((item) => item.featured).map((item) => (
                <Card
                  key={item.id}
                  variant="interactive"
                  className="lg:col-span-6 p-6 flex flex-col justify-between bg-lavender-wash/60 border-lavender-border"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant={item.variant || 'danger'}>{item.tag}</Badge>
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                        <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.dateLabel}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-extrabold text-[#1E1E1E] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.summary}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-lavender-border flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold text-primary">
                      {item.questionsCount} Questions
                    </span>
                    <Button as={Link} to={item.to} size="sm">
                      Open Quiz
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                  </div>
                </Card>
              ))}

              <div className="lg:col-span-6 flex flex-col gap-3.5">
                {CURRENT_AFFAIRS_HIGHLIGHTS.filter((item) => !item.featured).map((item) => (
                  <Card
                    key={item.id}
                    variant="interactive"
                    className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 flex-1 border-lavender-border"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge variant={item.variant || 'primary'} size="sm">
                          {item.tag}
                        </Badge>
                        <span className="text-xs text-slate-500">{item.dateLabel}</span>
                      </div>
                      <h3 className="font-display text-base font-bold text-[#1E1E1E]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 line-clamp-1">{item.summary}</p>
                    </div>
                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-1.5 shrink-0">
                      <span className="font-mono text-xs font-semibold text-slate-600 whitespace-nowrap">
                        {item.questionsCount} Qs
                      </span>
                      <Link
                        to={item.to}
                        className="inline-flex items-center gap-1 rounded-lg bg-lavender-surface hover:bg-primary hover:text-white px-3 py-1.5 text-xs font-bold text-primary transition-colors whitespace-nowrap"
                      >
                        Quiz <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 7. Why ExamNexa & Teacher's Notes */}
      <section className="py-11 sm:py-14 bg-lavender-wash/60 border-b border-lavender-surface">
        <Container className="max-w-[82.5rem] space-y-12">
          <div id="why-mastertest" className="scroll-mt-20">
            <SectionHeader
              title="Why Choose ExamNexa"
              subtitle="Practice · Prepare · Succeed — built for bilingual exam confidence."
            />

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {WHY_CHOOSE_FEATURES.map((feat) => {
                const Icon = WHY_ICON_MAP[feat.id] || Sparkles;
                return (
                  <Card
                    key={feat.id}
                    className="p-5 space-y-2.5 border-lavender-border bg-white"
                  >
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-lavender-surface text-primary"
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-base font-bold text-[#1E1E1E]">{feat.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {feat.description}
                    </p>
                  </Card>
                );
              })}
            </div>
          </div>

          <div id="notes" className="scroll-mt-20">
            <SectionHeader
              title="Teacher's Notes & Grammar PDFs"
              subtitle="4 English Grammar Drive PDFs by Amit Niraj Sehgal Why Grammar."
              action={
                <Button as={Link} to="/signup" variant="primary" size="sm">
                  Create Free Account
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              }
            />

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {TEACHERS_NOTES.map((note) => (
                <Card
                  key={note.id}
                  variant="interactive"
                  className="p-5 flex flex-col justify-between space-y-3 border-lavender-border"
                >
                  <div className="space-y-1.5">
                    <Badge variant="primary" size="sm">
                      {note.format}
                    </Badge>
                    <h3 className="font-display text-base font-bold text-[#1E1E1E]">
                      {note.title}
                    </h3>
                    <p className="text-xs font-medium text-primary">{note.teacher}</p>
                    <p className="text-xs text-slate-600">{note.summary}</p>
                  </div>
                  <div className="pt-3 border-t border-lavender-surface flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-500">{note.exams.join(' · ')}</span>
                    <a
                      href={note.driveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-primary hover:underline shrink-0"
                    >
                      Open PDF <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 8. Compact 24x7 Support & Short FAQ + Bottom CTA */}
      <section className="py-11 sm:py-14 bg-white">
        <Container className="max-w-[82.5rem] space-y-12">
          <div id="support" className="scroll-mt-20 space-y-6">
            <SectionHeader
              title="24×7 Student Support"
              subtitle="Instant WhatsApp helpdesk and official ExamNexa channels."
              action={
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16A34A]/10 px-3 py-1.5 text-xs font-bold text-[#16A34A]">
                  <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                  {CONTACT_INFO.whatsappPrimary.avgResponse}
                </span>
              }
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="p-5 flex flex-col justify-between gap-4 border-lavender-border">
                <div className="space-y-2">
                  <Badge variant="success" dot>
                    {CONTACT_INFO.whatsappPrimary.availability}
                  </Badge>
                  <p className="font-display text-xl font-extrabold text-[#1E1E1E] tabular-nums">
                    {CONTACT_INFO.whatsappPrimary.display}
                  </p>
                </div>
                <Button
                  as="a"
                  href={CONTACT_INFO.whatsappPrimary.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="success"
                  size="sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Chat on WhatsApp
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Card>

              <Card className="p-5 flex flex-col justify-between gap-4 border-lavender-border">
                <div className="space-y-2">
                  <Badge variant="primary">{CONTACT_INFO.whatsappAlternate.availability}</Badge>
                  <p className="font-display text-xl font-extrabold text-[#1E1E1E] tabular-nums">
                    {CONTACT_INFO.whatsappAlternate.display}
                  </p>
                </div>
                <Button
                  as="a"
                  href={CONTACT_INFO.whatsappAlternate.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="navy"
                  size="sm"
                >
                  <Headphones className="h-4 w-4" aria-hidden="true" />
                  Alternate WhatsApp
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Card>

              <Card className="p-5 flex flex-col justify-between gap-4 border-lavender-border bg-lavender-wash/50">
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Email &amp; Community
                  </span>
                  <a
                    href={`mailto:${CONTACT_INFO.supportEmail}`}
                    className="block font-display text-base font-bold text-[#1E1E1E] hover:text-primary truncate"
                  >
                    {CONTACT_INFO.supportEmail}
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {SOCIAL_LINKS.map((item) => {
                    const Icon = SOCIAL_ICON_MAP[item.id] || Send;
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.label}
                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-lavender-border bg-white text-primary hover:bg-primary hover:text-white transition-colors"
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </Card>
            </div>
          </div>

          <div id="faq" className="scroll-mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E1E1E]">
                Quick FAQs
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Free access, bilingual support, and 24×7 student help.
              </p>
              <Button
                as={Link}
                to="/login"
                variant="outline"
                size="sm"
                className="border-lavender-border text-[#1E1E1E]"
              >
                Student Login
              </Button>
            </div>

            <div className="lg:col-span-7">
              <Accordion defaultOpen={[SUPPORT_FAQS[0]?.id]} className="border-lavender-border">
                {SUPPORT_FAQS.map((faq) => (
                  <Accordion.Item key={faq.id} value={faq.id}>
                    <Accordion.Trigger>{faq.question}</Accordion.Trigger>
                    <Accordion.Content>{faq.answer}</Accordion.Content>
                  </Accordion.Item>
                ))}
              </Accordion>
            </div>
          </div>
        </Container>
      </section>

      {/* Verified Exam Preview Modal */}
      <Modal
        open={Boolean(previewExam)}
        onClose={() => setPreviewExam(null)}
        title={previewExam?.title}
        description={
          previewExam
            ? `${previewExam.category}${previewExam.sourceRoute ? ` · mastertest.in${previewExam.sourceRoute}` : ''}`
            : undefined
        }
        size="md"
      >
        {previewExam && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={previewExam.status === 'coming-soon' ? 'warning' : 'success'}>
                  {previewExam.status === 'coming-soon'
                    ? 'Coming Soon on ExamNexa'
                    : 'Active Mock Test'}
                </Badge>
                <Badge variant="primary">{previewExam.pricing || '100% Free Web Access'}</Badge>
              </div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#061844]">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white ring-1 ring-lavender-border shadow-sm">
                  <img
                    src="/images/examnexa-logo.jpg"
                    alt="ExamNexa"
                    className="h-full w-full object-cover scale-[1.08]"
                  />
                </span>
                <span>ExamNexa</span>
              </div>
            </div>

            {previewExam.meta ? (
              <div className="rounded-2xl border border-lavender-border bg-lavender-wash/60 p-4 text-sm font-medium text-[#1E1E1E]">
                {previewExam.meta}
              </div>
            ) : (
              <dl className="grid grid-cols-2 gap-3 rounded-2xl border border-lavender-border bg-lavender-wash/60 p-4 text-xs">
                <div>
                  <dt className="text-slate-500">Questions</dt>
                  <dd className="mt-0.5 font-mono font-bold text-[#1E1E1E]">
                    {previewExam.questions || 'Verified Pattern'}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Duration</dt>
                  <dd className="mt-0.5 font-mono font-bold text-[#1E1E1E]">
                    {previewExam.duration || 'Timed CBT'}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Marking Scheme</dt>
                  <dd className="mt-0.5 font-mono font-bold text-[#1E1E1E]">
                    {previewExam.marking || 'Exam Pattern'}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Language</dt>
                  <dd className="mt-0.5 font-semibold text-primary flex items-center gap-1">
                    <Languages className="h-3.5 w-3.5" aria-hidden="true" />
                    {previewExam.language || 'Bilingual'}
                  </dd>
                </div>
              </dl>
            )}

            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 flex items-start gap-2.5 text-xs text-emerald-950">
              <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                100% Free Web Access — create your free ExamNexa student account to start practicing.
              </span>
            </div>

            <Modal.Footer>
              <Button type="button" variant="outline" onClick={() => setPreviewExam(null)}>
                Close
              </Button>
              <Button as={Link} to="/login" variant="secondary" onClick={() => setPreviewExam(null)}>
                Student Login
              </Button>
              <Button as={Link} to="/signup" onClick={() => setPreviewExam(null)}>
                Sign Up Free to Practice
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Modal.Footer>
          </div>
        )}
      </Modal>
    </div>
  );
}
