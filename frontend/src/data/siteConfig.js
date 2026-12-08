export const BRAND = {
  name: 'ExamNexa',
  companionAppName: 'ExamNexa',
  logoPath: '/images/examnexa-logo.jpg',
  heroBadge: 'Welcome to ExamNexa',
  tagline: 'Your Journey to Success Begins Here',
  shortTagline: 'Practice · Prepare · Succeed',
  footerDescription:
    'Practice · Prepare · Succeed. 100% free web access across Bihar, SSC, Railway, Current Affairs, and BSEB Class 10 & 12 mock tests.',
  domain: 'https://www.mastertest.in',
  instagramHandle: '@mastertest2',
  copyrightYear: 2026,
};

export const CONTACT_INFO = {
  whatsappPrimary: {
    display: '+91 7520655059',
    digits: '917520655059',
    url: 'https://wa.me/917520655059',
    availability: '24×7 Live WhatsApp Support',
    avgResponse: 'Avg. < 2 min on WhatsApp',
  },
  whatsappAlternate: {
    display: '+91 7631309758',
    digits: '917631309758',
    url: 'https://wa.me/917631309758',
    availability: '24×7 Alternate WhatsApp Support',
  },
  supportEmail: 'Examnexa2@gmail.com',
  hours: '24×7 WhatsApp Live Chat Support',
  region: 'Bihar & Pan-India Competitive & Board Exams',
  physicalAddress: 'Unavailable on mastertest.in',
};

export const SOCIAL_LINKS = [
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://www.youtube.com/@biharspecialmocktest',
  },
  {
    id: 'telegram',
    label: 'Telegram',
    href: 'https://t.me/+pFsRLpD0wORkZTQ1',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/mastertest2?stkn=MW43bjh4a25wOHoxcw==',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61593944892381',
  },
];

// Strictly verified live counts from mastertest.in (zero fabricated counts)
export const PLATFORM_STATS = [
  { id: 'active-tests', value: '34', label: 'Active Mock Test Modules' },
  { id: 'bseb-subjects', value: '23', label: 'BSEB Class 10 & 12 Subjects' },
  { id: 'notes', value: '4 PDFs', label: "Teacher's Grammar Notes" },
  { id: 'pricing', value: '100% Free', label: 'No Paid Pricing Displayed' },
];

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Explore Exams', to: '/#explore-exams' },
  { label: 'Test Series', to: '/#popular-series' },
  { label: 'Mock Tests', to: '/#featured-tests' },
  { label: 'Categories', to: '/#prep-categories' },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Explore ExamNexa',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Explore Exam Categories', to: '/#explore-exams' },
      { label: 'Popular Test Series', to: '/#popular-series' },
      { label: 'Featured Mock Tests', to: '/#featured-tests' },
      { label: 'Exam Prep Explorer', to: '/#prep-categories' },
    ],
  },
  {
    title: 'Study & Resources',
    links: [
      { label: 'BSEB 10th & 12th Mock Tests', to: '/#bseb-banner' },
      { label: 'Daily Current Affairs', to: '/#current-affairs' },
      { label: "Teacher's Grammar Notes", to: '/#notes' },
      { label: 'Why ExamNexa', to: '/#why-mastertest' },
      { label: 'Support FAQs', to: '/#faq' },
    ],
  },
  {
    title: 'Account & Support',
    links: [
      { label: 'Student Login', to: '/login' },
      { label: 'Create Free Account', to: '/signup' },
      { label: '24×7 WhatsApp Help', to: '/#support' },
    ],
  },
];

const USER_STORAGE_KEY = 'user';
const HISTORY_STORAGE_KEY = 'mastertest_attempt_history_v1';

export function getStudentProfile() {
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && parsed.name) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveStudentProfile(profile) {
  try {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(profile));
    window.dispatchEvent(new Event('mastertest:auth-change'));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

export function clearStudentProfile() {
  try {
    localStorage.removeItem(USER_STORAGE_KEY);
    window.dispatchEvent(new Event('mastertest:auth-change'));
  } catch {
    // Ignore
  }
}

export function getAttemptHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveAttemptResult(entry) {
  try {
    const existing = getAttemptHistory();
    const next = [
      {
        ...entry,
        savedAt: new Date().toISOString(),
      },
      ...existing,
    ].slice(0, 25);
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event('mastertest:history-change'));
    return next;
  } catch {
    return [];
  }
}
