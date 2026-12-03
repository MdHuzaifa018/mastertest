# Verified Live Content Replication Audit: `https://www.mastertest.in/`

> **Audit Method & Verification Date**: Direct HTTP/bundle inspection of `https://www.mastertest.in/` (`index.html`, `asset-manifest.json`, `static/js/main.c7402dc3.js` — 22,124,673 bytes) combined with live headless Chromium DOM rendering across all 49 defined React Router routes plus `/banking` and `/mock-test` (verified 2026-11-30).
> **Zero-Hallucination Rule**: Every route, title, spelling, count, marking scheme, timer, description, contact link, and gap below was directly observed in live `mastertest.in` DOM/bundle output. Any figure not publicly displayed on the live site is explicitly marked **`Unavailable on mastertest.in`**.

---

## 1. Executive Summary & Exam Availability Matrix

### What Exists vs. What Does NOT Exist on `https://www.mastertest.in/`

| Exam / Category | Exists on `mastertest.in`? | Live Status | Exact Routes & Notes |
|---|---|---|---|
| **Bihar State Exams** | **Yes** | **3 Active, 2 Coming Soon** | Hub: `/bihar-exam` (5 items). Active: Bihar Daroga (`/bihar-daroga`), Bihar Police (`/bihar-police`), Bihar STET (`/bstet`). Coming Soon (`Test Coming Soon / ACTIVATING SOON`): Bihar SSC (`/bssc`), Bihar CTET (`/bihar-ctet`). |
| **BSEB Class 10 & 12** | **Yes** | **23 Active** | Hub: `/bseb-10-12` (23 items: 6 Class 10 + 17 Class 12). All 23 routes serve live interactive MCQ quizzes. |
| **CBSE Class 10 & 12** | **Partial / Placeholder** | **2 Reused Live, 21 Redirect to Coming Soon** | Hub: `/cbse-10-12` lists 23 cards (`#1`–`#24`, skipping `#3`, duplicating `12th Economics Test Series` at `#15` and `#20`). Only `10th Social science Test Series` (`/class-10-social-science`) and `10th Science Test Series` (`/class-10-science`) open live quizzes; the remaining **21 cards link to `/bssc` (`Test Coming Soon`)**. |
| **SSC** | **Yes** | **5 Active** | `/ssccgl` (SSC CGL), `/sscchsl` (SSC CHSL), `/sscmts` (SSC MTS), `/ssc-gd` (SSC GD English), `/ssc-gd-hindi` (SSC GD Hindi). *(Note: Homepage search dropdown also lists `"SSC GD"`.)* |
| **Railway** | **Yes** | **1 Active** | `/group-d` (`RRB Group D 10 year + PYQ` / `🚂 RRB Group D Mock Test`). |
| **Teaching** | **Partial** | **1 Active, 1 Coming Soon** | `/bstet` (`Bihar STET Art & Teaching pyq 20+ sets` — active 50-question quiz) and `/bihar-ctet` (`Bihar CTET PYQ` — renders `Test Coming Soon`). |
| **Current Affairs** | **Yes** | **2 Active** | `/daily-current-affairs` (`📰 दैनिक सामयिकी क्विज़` / `Daily Current Affairs Quiz`) and `/current-affairs-2026` (`🗳️ सामयिकी 2026` / `Current Affairs 2026`). |
| **UPSC** | **Placeholder Only** | **Coming Soon** | Listed on `/my-courses` (`#12 UPSC 10 YEAR+ PYQ`) and Homepage category dropdown (`UPSC`). Route `/upsc` renders `Test Coming Soon / ACTIVATING SOON`. |
| **NEET** | **Placeholder Only** | **Coming Soon** | Listed on `/my-courses` (`#11 NEET 10YEAR+ PYQ`). Route `/neet` renders `Test Coming Soon / ACTIVATING SOON`. |
| **BPSC** | **Mentioned in Copy Only** | **Does NOT exist as a route or test** | `"BPSC"` appears ONLY as an option in the static Homepage search dropdown and `"BPSC Topper 2024"` in a Homepage testimonial. No BPSC route, course card, or mock test exists on `mastertest.in`. |
| **Banking (IBPS / SBI / RBI)** | **NO — Does NOT exist** | **Does NOT exist** | **Zero** Banking courses, categories, routes, or mock tests exist anywhere on `mastertest.in`. Searching `/banking` renders an empty `<main>` shell. Across the entire 22.1 MB bundle, `"ibps"` and `"sbi po"`/`"sbi clerk"` have **0 matches**; `"banking"` appears only inside Economics/Current Affairs MCQ question text; `"Bank PO 2024"` appears once solely as a testimonial role label for `Rahul Sharma` on `/`. |
| **Footer "Exam Categories"** | **Broken / Dead Routes** | **Do NOT exist** | Footer links `/exam/aptitude` (`Aptitude Tests`), `/exam/reasoning` (`Reasoning Tests`), `/exam/english` (`English Language`), `/exam/technical` (`Technical Tests`), `/mock-test` (`Mock Test`), `/privacy`, `/terms`, `/safety` all render an empty `<main>` shell (no matching `<Route>`). |

---

## 2. Pricing, Auth & Access Model

- **Pricing Displayed**: **No paid pricing, subscription tiers, INR (`₹`) amounts, checkout flows, or payment gateways exist anywhere on `mastertest.in` (`0` price/currency matches in bundle).**
  - Web access to all 34 active mock tests, 3 hubs, and Teacher's Notes is **100% Free**.
  - Explicit free-access copy observed on site:
    - HTML `<title>`: `"Free mock test"`
    - Homepage BSEB Banner: `"Free practice tests for Bihar Board students - Start now!"` / `"Start Free Practice →"`
    - Homepage Bottom CTA button: `"Start Free Trial"` (navigates to `/my-courses`)
    - About Page (`/about`) CTA card: `"Start Free Trial"` + `"No credit card required • Free forever plan"`
  - *Unavailable pricing/tier fields*: Paid plans, monthly/annual prices, coupon codes, and paid unlock prices for Bihar Daroga Paper Sets 3–4 are **`Unavailable on mastertest.in`** (Sets 3 & 4 simply render disabled with empty question arrays).
- **Web Authentication**: **No Login, Sign Up, or Registration flow exists on the website.**
  - Navbar (`fa`) checks `localStorage.getItem("user")`: when absent, it renders `null` (no auth buttons).
  - Only the standalone mobile-app route `/delete-account` (`ExamNexa`) provides an email OTP deletion flow against `https://api.examnexa.net/api/v1` (`/auth/send-otp`, `/auth/verify-otp`, `DELETE /users/me`).

---

## 3. Brand Identity, Navigation & Footer (Verbatim)

### Brand Identity & Fragmentation Observed Live
- **HTML `<title>`**: `Free mock test` (favicon: `/vivek.png`)
- **Navbar Logo**: `/static/media/vivek.95bb57ec8618bbb61bb5.png` (`alt="Logo"`), no text brand in navbar
- **Homepage Hero Badge**: `Welcome to ExamMaster`
- **Footer Brand**: `MOCKTEST` — `"Your trusted platform for practice tests, exam preparation, and skill assessment."` — `© 2024 MockTest. All rights reserved. | Made with ❤️ in India`
- **Standalone Legal/Account Pages (`/privacy-policy`, `/delete-account`)**: `ExamNexa` (effective date `15 November 2026`, contact `Examnexa2@gmail.com`)
- **Contact Page (`/contact`) Template Leftovers**: Lists `support1@ludogame.com`, `support2@ludogame.com`, and back button `"← Back to Game"` (verbatim on live `/contact`).

### Top Navbar Links (`fa`)
1. `Home` → `/`
2. `My Courses` → `/my-courses`
3. `About` → `/about`
4. `Contact` → `/contact`

### Footer Columns & Exact Links (`wa`)
- **Column 1 (Brand & Socials)**: Logo + `MOCKTEST` + tagline + 4 social links:
  - Facebook: `https://www.facebook.com/profile.php?id=61593944892381`
  - YouTube: `https://www.youtube.com/@biharspecialmocktest`
  - Telegram: `https://t.me/+pFsRLpD0wORkZTQ1`
  - Instagram: `https://www.instagram.com/mastertest2?stkn=MW43bjh4a25wOHoxcw==`
- **Column 2 (`Quick Links`)**: `Home` (`/`), `Mock Test` (`/mock-test` — dead route), `About Us` (`/about`), `Contact` (`/contact`)
- **Column 3 (`Exam Categories`)**: `Aptitude Tests` (`/exam/aptitude` — dead), `Reasoning Tests` (`/exam/reasoning` — dead), `English Language` (`/exam/english` — dead), `Technical Tests` (`/exam/technical` — dead)
- **Column 4 (`Get in Touch`)**: `123 MockTest St, India`, `+91 1234567890`, `info@mocktest.com`, `Mon-Fri: 9AM - 6PM` *(placeholder text on live footer)*
- **Bottom Bar**: `Privacy` (`/privacy` — dead; real route is `/privacy-policy`), `Terms` (`/terms` — dead), `Safety` (`/safety` — dead), `Support` (`/contact`), plus `Back to Top` button.

---

## 4. Exact Exam Categories & Labels Across Pages

1. **Homepage (`/`) Search Filter Dropdowns** *(static UI; no `onChange`/`onClick` search handler wired on live site)*:
   - **Categories**: `All Categories`, `BPSC`, `UPSC`, `Bihar Police`, `SSC GD`, `BSEB 10th`, `BSEB 12th`
   - **Levels**: `All Levels`, `Easy`, `Medium`, `Advanced`
2. **About Page (`/about`) — `Our Exam Categories` (9 Interactive Cards)**:
   - `Bihar Daroga` — `50+ Mock Tests` | `25,000+ Students` → `/bihar-daroga`
   - `Bihar Police` — `40+ Mock Tests` | `30,000+ Students` → `/bihar-police`
   - `Group D` — `35+ Mock Tests` | `20,000+ Students` → `/group-d`
   - `GD (General Duty)` — `30+ Mock Tests` | `18,000+ Students` → `/ssc-gd`
   - `10th BSEB Board` — `45+ Mock Tests` | `35,000+ Students` → `/bseb-10-12`
   - `12th BSEB Board` — `45+ Mock Tests` | `28,000+ Students` → `/bseb-10-12`
   - `Daily Current Affairs` — `365+ Quizzes` | `40,000+ Students` → `/daily-current-affairs`
   - `BSSC Exams` — `30+ Mock Tests` | `22,000+ Students` → `/bssc`
   - `Bihar CTET` — `25+ Mock Tests` | `15,000+ Students` → `/bihar-ctet`
   *(Note: These marketing counts on `/about` and `/` — `800+ Mock Tests` on `/`, `250+ Mock Tests Available` on `/about`, and per-category `50+`/`40+`/`365+` — are static promotional labels on those pages, not matched by actual separate paper-set counts on the test pages themselves.)*
3. **Footer (`Exam Categories`)**: `Aptitude Tests`, `Reasoning Tests`, `English Language`, `Technical Tests` (all 4 dead routes).

---

## 5. Verbatim Course Catalog, Hubs & Notes Listings

### A. `/my-courses` — `My Mock Tests` (`14 tests available for you`)
Search placeholder: `"Search mock test by name..."` | Card badge: `Mock Test` | Button: `Start Practice`

| Display Order | Card `#` | Verbatim Title | Exact Route | Live Status |
|---|---|---|---|---|
| 1 | `#2` | `Bihar All Exam Mock Tests` | `/bihar-exam` | Active Hub |
| 2 | `#1` | `Daily Current Affairs` | `/daily-current-affairs` | Active Quiz (10 Qs) |
| 3 | `#4` | `Current Affairs 2026` | `/current-affairs-2026` | Active Quiz (50 Qs) |
| 4 | `#8` | `SSC CHSL PYQ` | `/sscchsl` | Active CBT (100 Qs) |
| 5 | `#9` | `SSC CGL PYQ` | `/ssccgl` | Active CBT (100 Qs) |
| 6 | `#10` | `SSC MTS PYQ` | `/sscmts` | Active CBT (90 Qs) |
| 7 | `#11` | `NEET 10YEAR+ PYQ` | `/neet` | Coming Soon |
| 8 | `#12` | `UPSC 10 YEAR+ PYQ` | `/upsc` | Coming Soon |
| 9 | `#5` | `RRB Group D 10 year + PYQ` | `/group-d` | Active CBT (100 Qs) |
| 10 | `#6` | `SSC GD 10 year + PYQ Hindi` | `/ssc-gd-hindi` | Active CBT (80 Qs) |
| 11 | `#6` | `SSC GD 10 year + PYQ English` | `/ssc-gd` | Active CBT (80 Qs) |
| 12 | `#3` | `BSEB 10th + 12th Class all Mock Tests` | `/bseb-10-12` | Active Hub |
| 13 | `#13` | `My Teacher's Notes` | `/nots` | Active Notes Page |
| 14 | `#7` | `CBSE 10th + 12th Class all Mock Tests` | `/cbse-10-12` | Hub (21/23 Coming Soon) |

*(Note: `#6` is duplicated in the original array.)*

### B. `/bihar-exam` — `My Mock Tests` (`5 tests available for you`)
Stats bar: `5 Tests Found` | `5 Total Tests` | `⭐ 4.8 Avg Rating`

| Card `#` | Verbatim Title | Exact Link in Code | Live Status |
|---|---|---|---|
| `#2` | `Bihar STET Art & Teaching pyq 20+ sets` | `/Bstet` (matches `/bstet` case-insensitively) | Active (50 Qs; not 20 sets) |
| `#6` | `Bihar CTET PYQ` | `/bihar-ctet` | Coming Soon |
| `#6` | `Bihar Police PYQ` | `/bihar-police` | Active (100 Qs) |
| `#3` | `Pre Bihar Daroga pyq 10 year +` | `/bihar-daroga` | Active (2 Paper Sets) |
| `#7` | `Bihar SSC PYQ` | `/bssc` | Coming Soon |

### C. `/bseb-10-12` — `My Mock Tests` (`23 tests available for you`)
Stats bar: `23 Tests Found` | `23 Total Tests` | `⭐ 4.8 Avg Rating` *(Note: `#20` is skipped in card numbering.)*

| Card `#` | Verbatim Title | Exact Route |
|---|---|---|
| `#1` | `10th Mathematics Test Series` | `/class-10-math` |
| `#2` | `10th Hindi Test Series` | `/class-10-hindi` |
| `#3` | `10th Sanskrit Test Series` | `/class-10-sanskrit` |
| `#4` | `10th English Test Series` | `/class-10-english` |
| `#5` | `10th Social science Test Series` | `/class-10-social-science` |
| `#6` | `10th Science Test Series` | `/class-10-science` |
| `#7` | `12th Physic Test Series` | `/class-12-physics` |
| `#8` | `12th Chemistry Test Series` | `/class-12-chemistry` |
| `#9` | `12th Biology Test Series` | `/class-12-boilogy` *(verbatim typo)* |
| `#10` | `12th Hindi Test Series` | `/class-12-hindi` |
| `#11` | `12th English Test Series` | `/class-12-english` |
| `#12` | `12th Mathematics Test Series` | `/class-12-math` |
| `#13` | `12th Accountancy Test Series` | `/class-12-accountancy` |
| `#14` | `12th Business Studies Test Series` | `/class-12-business` |
| `#15` | `12th Economics Test Series` | `/class-12-economics` |
| `#16` | `12th Entepreneurship Test Series` | `/class-12-entepreneurship` *(verbatim typo)* |
| `#17` | `12th History Test Series` | `/class-12-history` |
| `#18` | `12th Poltical Science Test Series` | `/class-12-political-science` |
| `#19` | `12th Geography Test Series` | `/class-12-geography` |
| `#21` | `12th Sociology Test Series` | `/class-12-sociology` |
| `#22` | `12th Psychology Test Series` | `/class-12-psychology` |
| `#23` | `12th Philosophy Test Series` | `/class-12-philosophy` |
| `#24` | `12th Home Science Test Series` | `/class-12-home-science` |

### D. `/cbse-10-12` — `My Mock Tests` (`23 tests available for you`)
Lists 23 cards (`#1`, `#2`, `#4`–`#24`, skipping `#3`, and listing `12th Economics Test Series` twice at `#15` and `#20`):
- `#5` `10th Social science Test Series` → `/class-10-social-science` (reuses BSEB Class 10 Social Science)
- `#6` `10th Science Test Series` → `/class-10-science` (reuses BSEB Class 10 Science)
- All other 21 items (`10th Mathematics`, `10th Hindi`, `10th English`, and all 18 `12th ...` entries including `12th Physic`, `12th Entepreneurship`, `12th Poltical Science`) link to `/bssc` (`Test Coming Soon`).

### E. `/nots` — `📚 Teacher's Notes`
Subtitle: `"Select a teacher to open their notes."` | Search placeholder: `"Search by name or subject..."`
Contains 4 items (all linking externally to Google Drive PDFs):
1. `id: 1` | Teacher: `Amit Niraj Sehgal Why Grammar` | Subject: `English(Verb 1)` | Link: `https://drive.google.com/file/d/1CMI_K6toQu1Me_UNEp1leQ62y8ZpgIP-/view?usp=drivesdk`
2. `id: 2` | Teacher: `Amit Niraj Sehgal Why Grammar` | Subject: `English(Tense)` | Link: `https://drive.google.com/file/d/161t3KcF_KXV-KNvUDRpFHxvx7WYgCJS4/view?usp=drivesdk`
3. `id: 3` | Teacher: `Amit Niraj Sehgal Why Grammar` | Subject: `English(Naration)` | Link: `https://drive.google.com/file/d/1NYTO_WONqXflUFS3hFVGj6ovxaGdT5x5/view?usp=drivesdk`
4. `id: 4` | Teacher: `Amit Niraj Sehgal Why Grammar` | Subject: `English(Modal Verb)` | Link: `https://drive.google.com/file/d/1hHMvQKvi3POsL5v90Wyrv3ihz1iaqADs/view?usp=drivesdk`

---

## 6. All 34 Active Mock Test Modules (Exact Specs, Timers, Marking & Pool Sizes)

> **Important Note on Paper Sets**: Only `/bihar-daroga` has a multi-set selector (`Paper Set 1`, `Paper Set 2` active; `Paper Set 3`, `Paper Set 4` disabled/empty). All other 33 active routes draw randomly from a single question pool per test (no multi-set selector). Total sets/series numbers shown on `/about` (`50+`, `40+`, etc.) are promotional marketing labels, not separate named sets.

### A. Competitive Exams & Current Affairs (11 Routes)

| Route | Verbatim Title (EN / HI) | Subtitle (EN / HI) | Displayed Qs | Actual Embedded Bank Size | Timer | Marking Scheme | Sections & Language |
|---|---|---|---|---|---|---|---|
| `/bihar-daroga` | `Bihar Daroga` (`Mock Test`) | `Pre Police Exam Practice` | `100` | **Set 1**: 100 HI + 100 EN; **Set 2**: 100 HI + 100 EN; **Sets 3–4**: `0` (disabled) | `2 Hrs` (`7200s`) | Displayed: `+2 / -0.2 / Unattempted: 0` *(Note: code counts raw correct `e` on result)* | 4 Paper Sets (`Paper Set 1–4`); language chosen after set (`hindi`/`english`). Pass `>= 60%`. |
| `/bihar-police` | `📝 Bihar Police Mock Test` / `📝 बिहार पुलिस मॉक टेस्ट` | `Bihar Police Constable - Mock Test` / `बिहार पुलिस आरक्षी - मॉक टेस्ट` | `100` | HI/EN pools: Soc Sci 334/334, Sci 150/150, Math 143/143, HI 355, EN 269, CA 114/114 | `120 min` (`7200s`) | `+1` / `No negative marking`, Total Marks `100` | 6 sections: Social Science (40), Science (25), Math (10), Hindi (10), English (5), Current Affairs (10). Bilingual `HI/EN` toggle. Pass `>= 60%`. |
| `/bstet` | `Bihar STET Mock Test` | *(none)* | `50` | `Ia`: 931, `Sa`: 13, `Ba`: 13, `Ha`: 12 | `50 min` (`3000s`) | `+1` / `No negative marking` | Draws 30 + 7 + 7 + 6 = 50 mixed Qs (Teaching/Art, Reasoning, Math, GK). No language toggle. Pass `>= 60%`. |
| `/group-d` | `🚂 RRB Group D Mock Test` | `Indian Railways Recruitment` / `भारतीय रेलवे भर्ती` | `100` | HI/EN pools: Math 143/143, Reasoning 180/121, Sci 150/150, CA 114/114 | `90 min` (`5400s`) | `+1` / `-1/3` (`1*e - n*(1/3)`), Total Marks `100` | 4 sections: Math (25) → Reasoning (30) → General Science (25) → Current Affairs (20). Bilingual `HI/EN` toggle. Pass `>= 60%`. |
| `/ssc-gd` | `SSC GD Mock Test` | `Constable General Duty` | `80` | Math 342, Reasoning 254, GK 334, English 269 | `60 min` (`3600s`) | `+1` / `No negative marking` | 4 sections: Mathematics (20), Reasoning (20), General Knowledge (20), English (20). English only. Pass `>= 60%`. |
| `/ssc-gd-hindi` | `SSC GD Mock Test` | `Constable General Duty` | `80` | Math 342, Reasoning 254, GK 334, Hindi 355 | `60 min` (`3600s`) | `+1` / `No negative marking` | 4 sections: गणित (20), तर्कशक्ति (20), सामान्य ज्ञान (20), हिन्दी (20). Hindi questions (mixed EN/HI UI). Pass `>= 60%`. |
| `/sscmts` | `📝 SSC MTS Mock Test` | `Staff Selection Commission` / `कर्मचारी चयन आयोग` | `90` | HI/EN pools: Math 204/204, Reasoning 159/159, GK 283/283, EN 248, Comp 228 | `90 min` (`5400s`) | `+3` / `No negative marking`, Total Marks `270` | UI says `Math (20) → Reasoning (20) → GK (25) → English (25)`; code serves 20 Math + 20 Reasoning + 25 GK + 20 English + 5 Comprehension. Bilingual `HI/EN` toggle. Pass `>= 60%`. |
| `/ssccgl` | `📝 SSC CGL Mock Test` | `Staff Selection Commission - CGL` / `कर्मचारी चयन आयोग - CGL` | `100` | HI/EN pools: Math 277/276, Reasoning 271/271, GK 275/275, EN 219, Comp 228 | `60 min` (4 × `15 min` = `900s` locked per section) | `+2` / `-0.50`, Total Marks `200` | 4 **locked sectional timers** (`15 min` each): Mathematics (25) → Reasoning (25) → GK (25) → English (20 EN + 5 Comprehension). Bilingual `HI/EN` toggle. Pass `>= 60%`. |
| `/sscchsl` | `📝 SSC CHSL Mock Test` | `Staff Selection Commission - CHSL` / `कर्मचारी चयन आयोग - CHSL` | `100` | HI/EN pools: Math 286/379, Reasoning 312/305, GK 275/275, EN 269, Comp 228 | `60 min` (`3600s`) | `+2` / `-0.50`, Total Marks `200` | UI says `Math (25) → Reasoning (25) → GK (25) → English (25)`; code serves 25 Math + 25 Reasoning + 25 GK + 20 English + 5 Comprehension. Bilingual `HI/EN` toggle. Pass `>= 60%`. |
| `/current-affairs-2026` | `🗳️ Current Affairs 2026` / `🗳️ सामयिकी 2026` | `Stay Updated with 2026 Events` / `2026 की घटनाओं के साथ अपडेट रहें` | `50` | `397` HI / `335` EN | `30 Mins` (`1800s`) | `+1` / `No negative marking` | Bilingual `HI/EN` toggle. Pass `>= 60%`. |
| `/daily-current-affairs` | `📰 Daily Current Affairs Quiz` / `📰 दैनिक सामयिकी क्विज़` | `Test Your Knowledge` / `अपने ज्ञान को परखें` | **Displays `कुल प्रश्न: 10` & `पूछे गए: 34`** | **`10` HI / `10` EN** (serves max 10 Qs!) | `30 min` (`1800s`) | `+1` / `No negative marking` | Bilingual `HI/EN` toggle. Pass `>= 60%`. |

### B. BSEB Class 10 Mock Tests (6 Routes)
All 6 routes: `60 min` (`3600s`), `+1 mark`, `No negative marking`, pass threshold `>= 33%`, no `HI/EN` toggle.

| Route | Verbatim Title | Verbatim Subtitle | Displayed Qs | Actual Pool Size | Language |
|---|---|---|---|---|---|
| `/class-10-math` | `BSEB Class 10 Math Mock Test` | `Bihar School Examination Board - 2026` | `100` (`100` served) | `772` | Hindi (uses math symbols/KaTeX) |
| `/class-10-hindi` | `हिंदी मॉक टेस्ट` | `बिहार विद्यालय परीक्षा समिति - कक्षा 10` | `100` (`100` served) | `1,170` | Hindi |
| `/class-10-sanskrit` | `संस्कृत मॉक टेस्ट` | `बिहार विद्यालय परीक्षा समिति - कक्षा 10` | `100` (`100` served) | `461` | Sanskrit / Hindi |
| `/class-10-science` | `विज्ञान मॉक टेस्ट` | `बिहार विद्यालय परीक्षा समिति - कक्षा १०` | `100` (`1,190` loaded directly!) | `1,190` | Hindi |
| `/class-10-english` | `English Mock Test` | `Bihar School Examination Board - Class 10` | `100` (`100` served) | `667` | English |
| `/class-10-social-science` | `सामाजिक विज्ञान मॉक टेस्ट` | `बिहार विद्यालय परीक्षा समिति - कक्षा 10` | `100` (code slices `0,100`) | **`36`** (serves max 36!) | Hindi |

### C. BSEB Class 12 Mock Tests (17 Routes)
All 17 routes: `100` questions served (`slice(0, 100)`), `60 Mins` (`3600s`), `+1 mark`, `No negative marking`, pass threshold `>= 60%`. All except `/class-12-hindi` (HI only) and `/class-12-english` (EN only) have `HI/EN` toggle (default `hi`).

| Route | Verbatim Title (EN / HI) | Subtitle (EN / HI) | Bank Size (HI / EN) |
|---|---|---|---|
| `/class-12-physics` | `⚛️ Physics 12th` / `⚛️ भौतिकी 12वीं` | `Class 12 Physics Science Quiz` / `कक्षा 12 भौतिकी विज्ञान प्रश्नोत्तरी` | `1,186` / `1,186` |
| `/class-12-chemistry` | `🧪 Chemistry 12th` / `🧪 रसायन विज्ञान 12वीं` | `Class 12 Chemistry Science Quiz` / `कक्षा 12 रसायन विज्ञान प्रश्नोत्तरी` | `1,671` / `1,671` |
| `/class-12-boilogy` | `🧬 Biology 12th` / `🧬 जीव विज्ञान 12वीं` | `Class 12 Biology Science Quiz` / `कक्षा 12 जीव विज्ञान प्रश्नोत्तरी` | `1,741` / `1,741` |
| `/class-12-math` | `📐 Mathematics 12th` / `📐 गणित 12वीं` | `Class 12 Mathematics Quiz` / `कक्षा 12 गणित प्रश्नोत्तरी` | `594` / `594` |
| `/class-12-accountancy` | `📊 Accountancy 12th` / `📊 लेखाशास्त्र 12वीं` | `Class 12 Accountancy Quiz` / `कक्षा 12 लेखाशास्त्र प्रश्नोत्तरी` | `555` / `555` |
| `/class-12-business` | `💼 Business Studies 12th` / `💼 व्यवसाय अध्ययन 12वीं` | `Class 12 Business Studies Quiz` / `कक्षा 12 व्यवसाय अध्ययन प्रश्नोत्तरी` | `497` / `497` |
| `/class-12-economics` | `💰 Economics 12th` / `💰 अर्थशास्त्र 12वीं` | `Class 12 Economics Quiz` / `कक्षा 12 अर्थशास्त्र प्रश्नोत्तरी` | `557` / `557` |
| `/class-12-entepreneurship` | `💼 Entrepreneurship 12th` / `💼 उद्यमशीलता 12वीं` | `Class 12 Entrepreneurship Quiz` / `कक्षा 12 उद्यमशीलता प्रश्नोत्तरी` | `336` / `336` |
| `/class-12-hindi` | `📖 हिंदी 12वीं` *(HI only)* | `कक्षा 12 हिंदी प्रश्नोत्तरी` *(description notes `आरोह + वितान`)* | `1,287` (HI) |
| `/class-12-english` | `📚 English 12th` *(EN only)* | `Class 12 English Quiz` | `949` (EN) |
| `/class-12-history` | `🏛️ History 12th` / `🏛️ इतिहास 12वीं` | `Class 12 History Quiz` / `कक्षा 12 इतिहास प्रश्नोत्तरी` | `725` / `725` |
| `/class-12-political-science` | `🏛️ Political Science 12th` / `🏛️ राजनीति विज्ञान 12वीं` | `Class 12 Political Science Quiz` / `कक्षा 12 राजनीति विज्ञान प्रश्नोत्तरी` | `641` / `641` |
| `/class-12-geography` | `🌍 Geography 12th` / `🌍 भूगोल 12वीं` | `Class 12 Geography Quiz` / `कक्षा 12 भूगोल प्रश्नोत्तरी` | `613` / `557` |
| `/class-12-sociology` | `👥 Sociology 12th` / `👥 समाजशास्त्र 12वीं` | `Class 12 Sociology Quiz` / `कक्षा 12 समाजशास्त्र प्रश्नोत्तरी` | `666` / `666` |
| `/class-12-psychology` | `🧠 Psychology 12th` / `🧠 मनोविज्ञान 12वीं` | `Class 12 Psychology Quiz` / `कक्षा 12 मनोविज्ञान प्रश्नोत्तरी` | `501` / `501` |
| `/class-12-philosophy` | `🕉️ Philosophy 12th` / `🕉️ दर्शनशास्त्र 12वीं` | `Class 12 Philosophy Quiz` / `कक्षा 12 दर्शनशास्त्र प्रश्नोत्तरी` | `498` / `498` |
| `/class-12-home-science` | `🏠 Home Science 12th` / `🏠 गृह विज्ञान 12वीं` | `Class 12 Home Science Quiz` / `कक्षा 12 गृह विज्ञान प्रश्नोत्तरी` | `428` / `428` |

---

## 7. Homepage (`/`) Verbatim Sections, Copy & Announcements

1. **Hero Section**:
   - Badge: `Welcome to ExamMaster`
   - Heading: `Your Journey to Success Begins Here`
   - Subtitle: `Master competitive exams with our comprehensive mock tests, daily current affairs, and expert-curated content. Join 50K+ successful students.`
   - Primary CTA: `Get Started` → `/my-courses`
   - Secondary CTA: `Daily Affairs` → `/daily-current-affairs`
   - Tertiary CTA: `📚 BSEB 10 & 12 Mock Test` → `/bseb-10-12`
   - Hero Stats Strip: `50K+ Students` | `800+ Mock Tests` | `4.8 Rating`
2. **BSEB Announcement / Featured Banner**:
   - Title: `📚 BSEB 10th & 12th Class All Mock Tests`
   - Copy: `Free practice tests for Bihar Board students - Start now!`
   - Button: `Start Free Practice →` → `/bseb-10-12`
3. **Search & Filter Bar**:
   - Placeholder: `Search mock tests, categories, exams...`
   - Category Dropdown: `All Categories`, `BPSC`, `UPSC`, `Bihar Police`, `SSC GD`, `BSEB 10th`, `BSEB 12th`
   - Level Dropdown: `All Levels`, `Easy`, `Medium`, `Advanced`
   - Button: `Search` *(no handler wired on original live site)*
4. **Daily Update — `Current Affairs`** (`View All →` → `/daily-current-affairs`):
   - Subtitle: `Stay updated with today's most important news and events`
   - 4 Cards (all dated `March 14, 2025`, all route to `/daily-current-affairs`):
     1. `🔥 TOP STORY` — `Union Budget 2025-26 Highlights` — `Key announcements and policy changes including tax reforms and infrastructure spending.` — `📅 March 14, 2025` | `📝 25 Questions`
     2. `📰 IMPORTANT` — `New Education Policy Updates` — `Major reforms in higher education and research initiatives.` — `📅 March 14, 2025` | `📝 18 Questions`
     3. `🌍 GLOBAL` — `International Relations Updates` — `Diplomatic developments and strategic partnerships.` — `📅 March 14, 2025` | `📝 20 Questions`
     4. `💼 ECONOMY` — `GDP Growth & Economic Outlook` — `Analysis of India's economic performance and projections.` — `📅 March 14, 2025` | `📝 22 Questions`
5. **Why Choose Us — `Built for Your Success`**:
   - Subtitle: `Everything you need to crack competitive exams in one place`
   - Cards:
     1. `📊 Expert Curated Content`: `800+ mock tests designed by experienced educators and subject matter experts.`
     2. `🎯 Daily Current Affairs`: `Stay ahead with daily updates on national and international events.`
     3. `📈 Progress Tracking`: `Monitor your performance with detailed analytics and personalized insights.`
     4. `🏅 Competitive Edge`: `Regular practice and expert tips to help you outperform the competition.`
6. **Testimonials — `What Our Students Say`**:
   - `Amit Kumar` (`BPSC Topper 2024`, avatar `AK`, 5★): `"The daily current affairs section is a game-changer! It helped me stay updated and ace my exams."`
   - `Priya Singh` (`UPSC CSE 2024`, avatar `PS`, 5★): `"Best platform for exam preparation. The mock tests are challenging and very relevant."`
   - `Rahul Sharma` (`Bank PO 2024`, avatar `RS`, 5★): `"Daily practice with current affairs boosted my confidence. Highly recommended!"`
7. **Bottom CTA Section**:
   - Heading: `Ready to Ace Your Exams?`
   - Subtitle: `Join thousands of aspirants and start your journey to success today`
   - Buttons: `Start Free Trial` (`/my-courses`), `📚 BSEB 10 & 12 Mock Test` (`/bseb-10-12`), `Explore Daily Affairs` (`/daily-current-affairs`)

---

## 8. About (`/about`), Contact (`/contact`) & Legal Pages

- **About (`/about`)**:
  - Hero: `🎯 India's Most Trusted Mock Test Platform` / `About Our Mock Test Platform` / `Your Gateway to Success in Bihar's Most Competitive Examinations`
  - Quote: `"Empowering students with high-quality mock tests, comprehensive study materials, and expert guidance to crack Bihar's most competitive examinations."`
  - Stats Banner: `50,000+ Active Students` | `250+ Mock Tests Available` | `98% Success Rate` | `7+ Exam Categories` *(promotional stats differ from `/` `800+`)*
  - Success Stories (distinct from `/` roles): `Amit Kumar` (`Bihar Daroga 2023`), `Priya Singh` (`BSEB 12th Board 2024`), `Rahul Sharma` (`Bihar Police 2023`).
- **Contact (`/contact`)**:
  - Header: `📞 Contact Us` / `We're here to help you 24×7`
  - **WhatsApp Live Chat Support (Available 24×7)**:
    - Primary: `+91 7520655059` (`https://wa.me/917520655059`)
    - Alternate: `+91 7631309758` (`https://wa.me/917631309758`)
  - **Response Highlights**: `Quick Response` (`Avg. < 2 min on WhatsApp`), `24×7 Support` (`Available all day, every day`)
  - **Support FAQs**: 3 items (How do I contact support?, Is the support really 24×7?, How quickly will I get a response?)
  - **Template Leftovers Found Live**: `support1@ludogame.com`, `support2@ludogame.com`, button `← Back to Game`.
- **Legal & Account Routes (Standalone, no Navbar/Footer)**:
  - `/privacy-policy`: `ExamNexa` Privacy Policy (`Effective date: 15 November 2026`), 9 numbered sections, contact `Examnexa2@gmail.com`.
  - `/delete-account`: `ExamNexa` 3-step self-service deletion (`Email` → `Code` → `Done`) via `https://api.examnexa.net/api/v1` (`/auth/send-otp`, `/auth/verify-otp`, `DELETE /users/me`), contact `Examnexa2@gmail.com`.

---

## 9. Explicit `Unavailable on mastertest.in` Checklist

The following items are **not** publicly displayed or do **not** exist on `https://www.mastertest.in/` and must NEVER be fabricated:
1. **Banking Exams (IBPS PO/Clerk, SBI PO/Clerk, RBI)**: `Unavailable on mastertest.in` (does not exist).
2. **BPSC Mock Tests**: `Unavailable on mastertest.in` (only appears as a static dropdown option and testimonial label on `/`).
3. **UPSC, NEET, BSSC, Bihar CTET Question Counts, Timers, Marking Schemes & Paper Sets**: `Unavailable on mastertest.in` (all 4 routes display only `Test Coming Soon / ACTIVATING SOON`).
4. **CBSE Original Subject Mock Tests (21 of 23 listed subjects)**: `Unavailable on mastertest.in` (redirect to `/bssc` `Test Coming Soon`; only Class 10 Science and Class 10 Social Science link to BSEB tests).
5. **Paid Pricing, Plans, Subscription Fees, INR (`₹`) Amounts, or Unlock Prices for Bihar Daroga Sets 3–4**: `Unavailable on mastertest.in` (platform is 100% free on web; Daroga Sets 3–4 are disabled with empty arrays).
6. **Footer "Exam Categories" (`/exam/aptitude`, `/exam/reasoning`, `/exam/english`, `/exam/technical`) & `/mock-test`, `/terms`, `/safety`**: `Unavailable on mastertest.in` (unrouted empty views).
7. **Verified Physical Street Address / Landline / Official MasterTest Email**: `Unavailable on mastertest.in` (footer uses placeholders `123 MockTest St, India`, `+91 1234567890`, `info@mocktest.com`; `/contact` uses `support1@ludogame.com`; only real emails/phones are WhatsApp `+91 7520655059`, `+91 7631309758`, and ExamNexa's `Examnexa2@gmail.com`).
