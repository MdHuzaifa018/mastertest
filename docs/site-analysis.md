# Deep Content & UX Research: `https://www.mastertest.in/`

> **Research Scope**: Complete static bundle inspection (`main.c7402dc3.js`, `main.a90b7141.css`, `asset-manifest.json`, `robots.txt`, `sitemap.xml`) and live headless Chromium DOM verification of `https://www.mastertest.in/`.
> **Technical Architecture Discovered**: Client-rendered React SPA (Create React App + React Router + Tailwind CSS + inline JSX styles + KaTeX math rendering) hosted on Vercel. Contains **49 routes** and **~40,000+ client-side embedded questions** across 34 interactive mock test modules, plus 2 standalone mobile-app compliance routes (`/privacy-policy`, `/delete-account`) connected to `https://api.examnexa.net/api/v1`.

---

## 1. Brand Identity, Value Proposition & Contact Details

### Brand Identity & Domain Discrepancies
The live site exhibits fragmented branding across different pages (which our new frontend should unify cleanly under **MasterTest** while acknowledging the platform ecosystem):
- **Primary Brand / Domain**: `https://www.mastertest.in/` (Instagram handle `@mastertest2`)
- **HTML `<title>`**: `"Free mock test"` (favicon: `/vivek.png`)
- **Hero Badge**: `"Welcome to ExamMaster"`
- **Footer Brand**: `"MOCKTEST"` (`© 2024 MockTest. All rights reserved. | Made with ❤️ in India`)
- **Companion Android App Branding** (`/privacy-policy`, `/delete-account`): **ExamNexa** (`https://api.examnexa.net/api/v1`, `Examnexa2@gmail.com`)
- **Legacy Template Artifact on Contact Page**: `support1@ludogame.com`, `support2@ludogame.com`, and back button `"← Back to Game"`

### Value Proposition & Tagline
- **Hero Headline**: *"Your Journey to Success Begins Here"*
- **Hero Subtitle**: *"Master competitive exams with our comprehensive mock tests, daily current affairs, and expert-curated content. Join 50K+ successful students."*
- **Footer Tagline**: *"Your trusted platform for practice tests, exam preparation, and skill assessment."*
- **About Page Tagline**: *"India's Most Trusted Mock Test Platform — Your Gateway to Success in Bihar's Most Competitive Examinations"*
- **About Mission Quote**: *"Empowering students with high-quality mock tests, comprehensive study materials, and expert guidance to crack Bihar's most competitive examinations."*

### Target Audience
1. **Bihar State Competitive Exam Aspirants**: Bihar Daroga (SI), Bihar Police Constable, Bihar STET (BSTET), BSSC, Bihar CTET.
2. **Central Govt & Railway Exam Aspirants**: SSC CGL, SSC CHSL, SSC MTS, SSC GD Constable (Hindi & English mediums), RRB Group D.
3. **Board Exam Students (BSEB & CBSE)**: Class 10th (6 subjects) and Class 12th (17 subjects across Science, Commerce, Arts).
4. **National Entrance Aspirants (Planned / Coming Soon)**: UPSC CSE, NEET UG.
5. **Current Affairs Readers**: Daily Current Affairs & Current Affairs 2026 quiz takers.

### Contact & Social Details
| Channel | Details Found on Site | Source |
|---|---|---|
| **WhatsApp Support (Primary)** | `+91 7520655059` (`https://wa.me/917520655059`) — 24×7, avg. `< 2 min` response | `/contact` |
| **WhatsApp Support (Alternate)** | `+91 7631309758` (`https://wa.me/917631309758`) — 24×7 | `/contact` |
| **Support Emails** | `Examnexa2@gmail.com` (ExamNexa Privacy/Account Deletion); `support1@ludogame.com`, `support2@ludogame.com` (template artifacts on `/contact`); `info@mocktest.com` (placeholder in footer) | `/privacy-policy`, `/delete-account`, `/contact`, Footer |
| **Address / Hours (Footer Placeholders)** | `123 MockTest St, India`, `+91 1234567890`, `Mon-Fri: 9AM - 6PM` | Footer |
| **Facebook** | `https://www.facebook.com/profile.php?id=61593944892381` | Footer |
| **YouTube** | `https://www.youtube.com/@biharspecialmocktest` | Footer |
| **Telegram** | `https://t.me/+pFsRLpD0wORkZTQ1` | Footer |
| **Instagram** | `https://www.instagram.com/mastertest2?stkn=MW43bjh4a25wOHoxcw==` | Footer |

---

## 2. Complete Navigation, Sitemap & Auth / Pricing Reality

### Header Navbar (`fa`)
- **Visual Style**: Sticky dark navy gradient (`#0f1724` → `#1a2332` → `#0f1724`) with gold/yellow (`#facc15`) accent border and active indicator.
- **Left**: Logo image (`/static/media/vivek.95bb57ec8618bbb61bb5.png`, `alt="Logo"`).
- **Center Nav Links (4 items)**:
  1. `Home` (`/`)
  2. `My Courses` (`/my-courses`)
  3. `About` (`/about`)
  4. `Contact` (`/contact`)
- **Right Auth State**: Reads `localStorage.getItem("user")`. If present, renders User pill (`user.name || "User"`) + red `Logout` button; if absent, renders `null` (no Login/Sign Up button exists anywhere on the website!).
- **Mobile Drawer**: Slide-in right drawer (`w-72`) with backdrop blur and same 4 links.

### Footer (`wa`)
4-column dark footer (`gray-900` → `gray-950`):
1. **Brand & Socials**: Logo + `MOCKTEST` + tagline + Facebook, YouTube, Telegram, Instagram icon buttons.
2. **Quick Links**:
   - `Home` (`/`)
   - `Mock Test` (`/mock-test` — **broken/unrouted link on original site**)
   - `About Us` (`/about`)
   - `Contact` (`/contact`)
3. **Exam Categories**:
   - `Aptitude Tests` (`/exam/aptitude` — **broken/unrouted**)
   - `Reasoning Tests` (`/exam/reasoning` — **broken/unrouted**)
   - `English Language` (`/exam/english` — **broken/unrouted**)
   - `Technical Tests` (`/exam/technical` — **broken/unrouted**)
4. **Get in Touch**: Placeholder address, phone, email, hours.
- **Bottom Bar**: Copyright + Legal links (`Privacy` → `/privacy` [broken; actual route is `/privacy-policy`], `Terms` → `/terms` [broken], `Safety` → `/safety` [broken], `Support` → `/contact`) + `Back to Top` button.

### Complete 49-Route Inventory
#### Core & Utility Pages (5)
| Route | Page | Status |
|---|---|---|
| `/` | Home / Landing Page | Active |
| `/my-courses` | My Mock Tests Catalog (14 items) | Active |
| `/about` | About Platform, Mission, Vision, Categories, Testimonials | Active |
| `/contact` | 24×7 WhatsApp/Email Support & Support FAQs | Active (has Ludo template artifacts) |
| `/nots` | Teacher's Notes (4 Google Drive English Grammar PDFs) | Active (typo in route `/nots`) |

#### Hub / Directory Pages (3)
| Route | Page | Items |
|---|---|---|
| `/bihar-exam` | Bihar All Exam Mock Tests Hub | 5 items (Daroga, Police, STET, CTET, BSSC) |
| `/bseb-10-12` | BSEB Class 10 & 12 Mock Tests Hub | 23 subjects (6 Class 10 + 17 Class 12) |
| `/cbse-10-12` | CBSE Class 10 & 12 Mock Tests Hub | 23 items (21 link to `/bssc` Coming Soon; 2 reuse Class 10 Science/Social) |

#### Active Competitive Exam & Current Affairs Mock Tests (10)
| Route | Exam | Questions/Test | Duration | Marking | Language |
|---|---|---|---|---|---|
| `/bihar-daroga` | Bihar Daroga Pre Police Exam | 100 | 120 min (2 Hrs) | `+2 / -0.2 / 0` | Paper Set 1 & 2 (Sets 3–4 locked), Hindi & English |
| `/bihar-police` | Bihar Police Constable | 100 (40 Soc Sci + 25 Sci + 10 Math + 10 Hindi + 5 Eng + 10 CA) | 120 min | `+1 / no negative` | Bilingual (HI/EN toggle) |
| `/bstet` | Bihar STET (Art & Teaching) | 50 (30 Teaching/Art + 7 Reasoning + 7 Math + 6 GK) | 50 min | `+1 / no negative` | Hindi/English mixed |
| `/group-d` | RRB Group D | 100 (25 Math + 30 Reasoning + 25 Sci + 20 CA) | 90 min | `+1 / -0.33 (1/3)` | Bilingual (HI/EN toggle) |
| `/ssc-gd` | SSC GD Constable (English) | 80 (20 Math + 20 Reasoning + 20 GK + 20 English) | 60 min | `+1 / no negative` | English |
| `/ssc-gd-hindi` | SSC GD Constable (Hindi) | 80 (20 Math + 20 Reasoning + 20 GK + 20 Hindi) | 60 min | `+1 / no negative` | Hindi |
| `/sscmts` | SSC MTS | 90 (20 Math + 20 Reasoning + 25 GK + 20 Eng + 5 Comp) | 90 min | `+3 / no negative`, 270 marks | Bilingual (HI/EN toggle) |
| `/ssccgl` | SSC CGL (Tier-1 Pattern) | 100 (25 Math + 25 Reasoning + 25 GK + 20 Eng + 5 Comp) | 60 min (15 min **locked sectional timers**) | `+2 / -0.50`, 200 marks | Bilingual (HI/EN toggle) |
| `/sscchsl` | SSC CHSL | 100 (25 Math + 25 Reasoning + 25 GK + 20 Eng + 5 Comp) | 60 min | `+2 / -0.50`, 200 marks | Bilingual (HI/EN toggle) |
| `/current-affairs-2026` | Current Affairs 2026 | 50 | 30 min | `+1 / no negative` | Bilingual (HI/EN toggle) |
| `/daily-current-affairs` | Daily Current Affairs Quiz | 34 | 30 min | `+1 / no negative` | Bilingual (HI/EN toggle) |

*(Note: 11 items above including `/ssc-gd` & `/ssc-gd-hindi` and both Current Affairs routes.)*

#### Active BSEB Class 10 Mock Tests (6)
All 60 min, 100 Qs, `+1 / no negative`, pass threshold `>= 33%`:
- `/class-10-math` (Math, includes KaTeX LaTeX formulas)
- `/class-10-hindi` (Hindi)
- `/class-10-sanskrit` (Sanskrit)
- `/class-10-science` (Science)
- `/class-10-english` (English)
- `/class-10-social-science` (Social Science)

#### Active BSEB Class 12 Mock Tests (17)
All 60 min, 100 Qs, `+1 / no negative`, pass threshold `>= 60%`, bilingual HI/EN (except English & Hindi):
- Science: `/class-12-physics`, `/class-12-chemistry`, `/class-12-boilogy` *(note spelling `boilogy`)*, `/class-12-math`
- Commerce: `/class-12-accountancy`, `/class-12-business`, `/class-12-economics`, `/class-12-entepreneurship` *(note spelling `entepreneurship`)*
- Arts / Languages: `/class-12-hindi`, `/class-12-english`, `/class-12-history`, `/class-12-political-science`, `/class-12-geography`, `/class-12-sociology`, `/class-12-psychology`, `/class-12-philosophy`, `/class-12-home-science`

#### "Coming Soon" Placeholder Routes (4)
All render identical dark-slate *"🚀 Test Coming Soon / ACTIVATING SOON"* card:
- `/upsc` (UPSC 10 YEAR+ PYQ)
- `/neet` (NEET 10YEAR+ PYQ)
- `/bssc` (Bihar SSC PYQ — also target of 21 CBSE links)
- `/bihar-ctet` (Bihar CTET PYQ)

#### Standalone Legal & Account Routes (2 — No Navbar/Footer)
- `/privacy-policy` (ExamNexa Privacy Policy, effective 15 November 2026)
- `/delete-account` (ExamNexa Passwordless Email OTP Account Deletion via `https://api.examnexa.net/api/v1`)

### Pricing & Auth Flows
- **Pricing**: **100% Free** on the web platform. There are no paid tiers, checkout flows, Razorpay/Stripe integrations, or locked paywalls. About page states: *"No credit card required • Free forever plan"*.
- **Auth**: No web login/signup flow exists. Only ExamNexa mobile app users can verify email OTP on `/delete-account` (`POST /auth/send-otp`, `POST /auth/verify-otp`, `DELETE /users/me`).

---

## 3. Section-by-Section Content Inventory

### A. Home Page (`/`)
1. **Hero Section**:
   - Badge: `Welcome to ExamMaster` (with pulsing green dot)
   - Heading: `Your Journey to Success Begins Here`
   - Description: `Master competitive exams with our comprehensive mock tests, daily current affairs, and expert-curated content. Join 50K+ successful students.`
   - CTAs: `Get Started →` (`/my-courses`), `Daily Affairs` (`/daily-current-affairs`), `📚 BSEB 10 & 12 Mock Test` (`/bseb-10-12`)
   - Stats Strip: `50K+ Students` | `800+ Mock Tests` | `4.8 Rating`
2. **BSEB Featured Banner**:
   - `📚 BSEB 10th & 12th Class All Mock Tests` — *"Free practice tests for Bihar Board students - Start now!"* → `Start Free Practice →` (`/bseb-10-12`)
3. **Search & Filter Bar**:
   - Input: `"Search mock tests, categories, exams..."`
   - Category Dropdown: `All Categories`, `BPSC`, `UPSC`, `Bihar Police`, `SSC GD`, `BSEB 10th`, `BSEB 12th`
   - Level Dropdown: `All Levels`, `Easy`, `Medium`, `Advanced`
   - Button: `Search` *(Note: non-functional static UI on original site)*
4. **Daily Update — Current Affairs Section**:
   - Header: `📅 Daily Update` / `Current Affairs` / *"Stay updated with today's most important news and events"* + `View All →` (`/daily-current-affairs`)
   - 4 Cards (all dated `March 14, 2025`, linking to `/daily-current-affairs`):
     1. *🔥 Top Story* (featured full-width): `Union Budget 2025-26 Highlights` — *"Key announcements and policy changes including tax reforms and infrastructure spending."* (`25 Questions`)
     2. *📰 Important*: `New Education Policy Updates` — *"Major reforms in higher education and research initiatives."* (`18 Questions`)
     3. *🌍 Global*: `International Relations Updates` — *"Diplomatic developments and strategic partnerships."* (`20 Questions`)
     4. *💼 Economy*: `GDP Growth & Economic Outlook` — *"Analysis of India's economic performance and projections."* (`22 Questions`)
5. **Why Choose Us — "Built for Your Success"**:
   - `📊 Expert Curated Content`: 800+ mock tests designed by experienced educators and subject matter experts.
   - `🎯 Daily Current Affairs`: Stay ahead with daily updates on national and international events.
   - `📈 Progress Tracking`: Monitor your performance with detailed analytics and personalized insights.
   - `🏅 Competitive Edge`: Regular practice and expert tips to help you outperform the competition.
6. **Testimonials — "What Our Students Say"**:
   - `Amit Kumar` (*BPSC Topper 2024*): *"The daily current affairs section is a game-changer! It helped me stay updated and ace my exams."* (5★)
   - `Priya Singh` (*UPSC CSE 2024*): *"Best platform for exam preparation. The mock tests are challenging and very relevant."* (5★)
   - `Rahul Sharma` (*Bank PO 2024*): *"Daily practice with current affairs boosted my confidence. Highly recommended!"* (5★)
7. **Bottom CTA Section**:
   - `Ready to Ace Your Exams?` — *"Join thousands of aspirants and start your journey to success today"*
   - Buttons: `Start Free Trial →` (`/my-courses`), `📚 BSEB 10 & 12 Mock Test` (`/bseb-10-12`), `Explore Daily Affairs` (`/daily-current-affairs`)

### B. My Courses / Mock Tests (`/my-courses`)
- Header: `My Mock Tests` — `14 tests available for you`
- Live Search Input: `"Search mock test by name..."` with clear (`✕`) button and empty state.
- 14 Test Series Cards:
  1. `#2` Bihar All Exam Mock Tests (`/bihar-exam`)
  2. `#1` Daily Current Affairs (`/daily-current-affairs`)
  3. `#4` Current Affairs 2026 (`/current-affairs-2026`)
  4. `#8` SSC CHSL PYQ (`/sscchsl`)
  5. `#9` SSC CGL PYQ (`/ssccgl`)
  6. `#10` SSC MTS PYQ (`/sscmts`)
  7. `#11` NEET 10YEAR+ PYQ (`/neet`)
  8. `#12` UPSC 10 YEAR+ PYQ (`/upsc`)
  9. `#5` RRB Group D 10 year + PYQ (`/group-d`)
  10. `#6` SSC GD 10 year + PYQ Hindi (`/ssc-gd-hindi`)
  11. `#6` SSC GD 10 year + PYQ English (`/ssc-gd`)
  12. `#3` BSEB 10th + 12th Class all Mock Tests (`/bseb-10-12`)
  13. `#13` My Teacher's Notes (`/nots`)
  14. `#7` CBSE 10th + 12th Class all Mock Tests (`/cbse-10-12`)

### C. About Page (`/about`)
1. **Hero**: `🎯 India's Most Trusted Mock Test Platform`, `About Our Mock Test Platform`, quote card, `Explore Tests` (`/my-courses`) & `Contact Us` (`/contact`).
2. **Mission & Vision**:
   - *Our Mission*: Provide accessible, high-quality, and affordable mock test preparation to every student in Bihar to level the playing field.
   - *Our Vision*: Become the preferred mock test platform for students across Bihar, known for quality content, innovative features, and proven track record.
3. **Why Choose Our Platform? (4 Cards)**: Comprehensive Test Series, Real Exam Simulation, 24/7 Access, Detailed Performance Analysis.
4. **Stats Banner**: `50,000+` Active Students | `250+` Mock Tests Available | `98%` Success Rate | `7+` Exam Categories.
5. **Exam Categories Grid (9 Interactive Cards)**:
   - Bihar Daroga (`50+ Mock Tests`, `25,000+ Students`, `/bihar-daroga`)
   - Bihar Police (`40+ Mock Tests`, `30,000+ Students`, `/bihar-police`)
   - Group D (`35+ Mock Tests`, `20,000+ Students`, `/group-d`)
   - GD General Duty (`30+ Mock Tests`, `18,000+ Students`, `/ssc-gd`)
   - 10th BSEB Board (`45+ Mock Tests`, `35,000+ Students`, `/bseb-10-12`)
   - 12th BSEB Board (`45+ Mock Tests`, `28,000+ Students`, `/bseb-10-12`)
   - Daily Current Affairs (`365+ Quizzes`, `40,000+ Students`, `/daily-current-affairs`)
   - BSSC Exams (`30+ Mock Tests`, `22,000+ Students`, `/bssc`)
   - Bihar CTET (`25+ Mock Tests`, `15,000+ Students`, `/bihar-ctet`)
6. **Student Success Stories (3 Cards)**: Amit Kumar (*Bihar Daroga 2023*), Priya Singh (*BSEB 12th Board 2024*), Rahul Sharma (*Bihar Police 2023*).
7. **Benefits Checklist + Free Plan Card**: 6 bullet benefits (Latest exam pattern, Detailed solutions, Performance tracking, Expert tips, PYQs, Bilingual Hindi & English support) + *"Start Free Trial — No credit card required • Free forever plan"*.
8. **Final CTA**: `Start Your Exam Preparation Today!` → `Explore Tests` & `View All Exams` (`/bihar-exam`).

### D. Contact Page (`/contact`)
- Header: `📞 Contact Us — We're here to help you 24×7`
- **WhatsApp Live Chat Support (Available 24×7)**: Primary `+91 7520655059`, Alternate `+91 7631309758` (`Chat Now` links).
- **Email Support**: Lists `support1@ludogame.com` / `support2@ludogame.com` *(should be cleaned up to authentic MasterTest/ExamNexa support email `Examnexa2@gmail.com` or `support@mastertest.in`)*.
- **Response Highlights**: `Quick Response (Avg. < 2 min on WhatsApp)` & `24×7 Support (Available all day, every day)`.
- **Support FAQs (3 items)**:
  1. *How do I contact support?* — Click any WhatsApp number above to start live chat instantly.
  2. *Is the support really 24×7?* — Yes, 24 hours a day, 7 days a week.
  3. *How quickly will I get a response?* — Typically within 2 minutes on WhatsApp.

### E. Teacher's Notes (`/nots`)
- Purple glassmorphic page titled `📚 Teacher's Notes` (*"Select a teacher to open their notes."*).
- Live search filter by teacher name or subject.
- 4 resource items by **Amit Niraj Sehgal Why Grammar** (linking externally to Google Drive PDFs):
  - `English(Verb 1)`, `English(Tense)`, `English(Naration)`, `English(Modal Verb)`.

### F. Legal & Account Pages (`/privacy-policy`, `/delete-account`)
- `/privacy-policy`: 9-section ExamNexa Privacy Policy (Information collected, Usage, Storage & Android Keystore security, Third-party sharing, 30-day data retention, Rights, Children's privacy 13+, Changes, Contact `Examnexa2@gmail.com`).
- `/delete-account`: 3-step stepper (`Email` → `Code` → `Done`) calling `https://api.examnexa.net/api/v1` (`/auth/send-otp`, `/auth/verify-otp`, `DELETE /users/me`).

---

## 4. Functional UX Flows & CBT Mock Test Engine Analysis

The live mock test interface follows a 3-stage (or 4-stage for Bihar Daroga) flow:

1. **Stage 1 — Pre-Test Instruction Card**:
   - Displays Exam Title, Subtitle, Language Toggle (`हिन्दी` ↔ `English` on bilingual tests), Key Stats (`Questions`, `Time`, `Total Marks`), Rules list (compulsory questions, marks/question, negative marking, section order), and `🚀 Start Exam` button.
   - *Bihar Daroga (`/bihar-daroga`) Variation*: Includes an intermediate **Paper Set Selector** (`Paper Set 1` & `Paper Set 2` active; `Paper Set 3` & `Paper Set 4` disabled/locked) + Language Select screen.
2. **Stage 2 — Active CBT Exam Interface**:
   - **Top Header Bar**: Question counter (`Q 1/100`), Answered count (`Answered: X/100`), Countdown timer (`MM:SS`, turns red with warning banner when `< 60s` remaining; auto-submits on `0:00`).
   - **Sectional Locking (`/ssccgl` only)**: 4 sections of 15 min each (`Mathematics` → `Reasoning` → `General Knowledge` → `English`). Once a section timer expires or user submits a section (`window.confirm`), previous sections are locked (`🔒`).
   - **Question Card**: Renders question number badge, section tag, comprehension passage box (if `"Read the following passage"` is detected), and **KaTeX LaTeX math** (`$...$`, `\( ... \)`, `\[ ... \]`).
   - **Options List**: 4 clickable MCQ option cards (A–D) highlighting selected state.
   - **Navigation & Submit**: `⬅ Prev`, `Next ➡`, and `📤 Submit` / `✅ Submit Test`.
   - **Question Navigator Grid**: Numbered button palette color-coded by status:
     - 🟢 Answered
     - 🔵 Current
     - ⚪ Unanswered
     - 🔒 Locked (SSC CGL)
3. **Stage 3 — Result & Answer Review Screen**:
   - Pass/Fail status banner (`>= 60%` for competitive/Class 12; `>= 33%` for Class 10).
   - Score card showing `Final Score / Total Marks`, percentage, and pill breakdown (`Correct`, `Wrong`, `Not Attempted` + negative marking formula).
   - **Section-wise Breakdown** (on multi-section exams like Bihar Police / SSC CGL).
   - **Print / Download Result** (`window.print()` or printable popup window).
   - **Detailed Answer Review List**: Every question with User Answer vs Correct Answer color-coded green/red/amber.
   - **Retake Button**: `🔄 Take New Test` (resets and re-shuffles questions).

---

## 5. Critical UX Gaps & Modernization Opportunities

Our new React frontend should preserve 100% of the authentic domain content, exam categories, bilingual Hindi/English support, KaTeX math rendering, and CBT mechanics while solving these major flaws in the original site:

1. **Inconsistent Branding & Template Leftovers**:
   - Unify *"ExamMaster"*, *"MOCKTEST"*, *"Free mock test"* under a cohesive **MasterTest** brand identity (while noting ExamNexa app links cleanly).
   - Remove embarrassing template bugs on `/contact` (`support1@ludogame.com`, `"← Back to Game"`).
2. **Broken Navigation & Dead Links**:
   - Fix Footer links (`/mock-test`, `/exam/aptitude`, `/exam/reasoning`, `/exam/english`, `/exam/technical`, `/privacy`, `/terms`, `/safety`) so every link routes to a real, useful view or filtered catalog!
   - Fix `/bihar-exam` link casing (`/Bstet` → `/bstet`), typo routes (`/nots` → support `/notes` + alias `/nots`; support clean spellings alongside legacy URLs if needed), and duplicate IDs (`id: 6` duplicated in `/my-courses` and `/bihar-exam`).
   - Fix `window.location.href` hard reloads in catalog cards → use React Router `<Link>` / `navigate()` for instant SPA transitions.
3. **Non-Functional Home Search & Filter Bar**:
   - The Home page's search bar + Category/Level dropdowns do nothing on `mastertest.in`. Wire them to live filtering or route directly to filtered `/my-courses?q=...&category=...&level=...`!
4. **Hardcoded / Stale Dates & Repeated Data**:
   - Home Current Affairs cards are hardcoded to `March 14, 2025` and all 4 route to the exact same generic quiz. Make them dynamic/well-structured with topic filtering and realistic metadata.
   - Stats contradict each other (`800+ Mock Tests` on Home vs `250+` on About vs `14` cards on My Courses). Reconcile stats cleanly across pages.
5. **Monolithic Visual Clutter & Inline Style Inconsistency**:
   - The original site mixes 5+ wildly different visual themes (navy/yellow Navbar, dark gray Footer, light blue Home, purple-pink gradient About, dark purple glassmorphic Notes, bright purple Contact, dark slate Coming Soon) and embeds raw `<style jsx>` tags per component.
   - **Opportunity**: Build a unified, authoritative EdTech design system with consistent typography, crisp contrast, clean CBT exam workspace (distraction-free split layout on desktop: question panel on left, sticky question palette & timer on right), proper `Mark for Review` & `Clear Response` CBT controls (standard in SSC/RRB/NTA exams!), keyboard navigation, and mobile-friendly bottom sheets.
6. **Enhanced CBT & Analytics UX**:
   - Add **Mark for Review** (purple badge) and **Clear Response** buttons alongside Prev/Next in the CBT engine.
   - Add **Time Spent** tracking and **Accuracy / Section-wise Analytics** bars on the Result screen, plus filter tabs in Answer Review (`All`, `Correct`, `Incorrect`, `Unattempted`).
   - Add **localStorage Progress History** (recent test scores & attempts) so students can actually track their progress over time (which the Home/About pages promise!).
7. **Graceful "Coming Soon" & CBSE Hub Experience**:
   - Replace generic blank "Test Coming Soon" screens with rich exam-info & syllabus preview cards + sample practice questions or waitlist/notify state + quick links back to active tests.
8. **Missing Global Features**:
   - Add a working **Student Profile / Quick Guest Session** (replacing the orphaned Navbar `localStorage.getItem("user")` check) and clean **Breadcrumb / Back Navigation** inside exams so users aren't trapped without knowing how to exit a test safely (with a confirm modal).
