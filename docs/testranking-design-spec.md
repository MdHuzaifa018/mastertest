# Visual Design & UI/UX Reference Specification (`testranking.in` Audit)

> **Scope & Boundary Notice:** This document captures **strictly visual design tokens, typography, layout rhythm, component anatomy, motion, and responsive behavior** observed on `https://testranking.in/` at Desktop (`1440×900`) and Mobile (`390×844`), along with its public catalog, live-test, free-test, and `/login/` views. Zero proprietary exam content, brand copywriting, course names, or pricing figures are replicated here—all examples use generic structural placeholders (`[Heading]`, `[Category]`, `[CTA]`).

---

## 1. Color System & Surface Tokens

The visual identity pairs a **clean high-contrast white/lavender-tinted canvas** with a **royal indigo-violet primary brand spectrum**, warmed by **coral** and **amber/gold** accents, and anchored by deep midnight-indigo dark panels (`#0B0F24` / `#181042`).

### 1.1 Core Brand & Accent Palette

| Token Role | CSS Custom Property / Value | Hex / Gradient | Usage |
|---|---|---|---|
| **Primary Brand** | `--color-primary` | `#3A22BF` | Primary CTAs, active nav underlines, active tab indicators, links, focus borders |
| **Primary Dark (Hover/Edge)** | `--color-primary-dark` | `#2D1A99` | Hover/pressed depth states, seal edges |
| **Primary Gradient Start** | `--color-primary-grad` | `#5A3FE0` | Gradient CTA stops, ambient glows |
| **Primary Gradient End** | `--color-primary-grad-2` | `#6A4BFF` | Primary button horizontal gradient (`from-primary to-primary-grad-2`) |
| **Muted Accent / Light Violet** | `--color-muted-accent` / `--color-primary-light` | `#9186E1` | Metadata icons, chevron accents, subtle border highlights (`border-muted-accent/50`) |
| **Primary Tint Background** | `--color-primary-bg` | `#3A22BF1A` (10% alpha) | Soft icon circles, ghost button hover states |
| **Secondary Accent (Coral)** | `--color-coral` | `#FF5A5F` | Live pulsing indicator dots, hero gradient headline end-stop, stat highlights |
| **Coral Tint Surface** | `--color-coral-bg` | `#FF5A5F1A` (10% alpha) | `LIVE` status pill background (`bg-coral-bg text-coral`) |
| **Tertiary Accent (Gold)** | `--color-gold` | `#FBBF24` | Rating stars, promo badge fills, discount pills, dark-surface headline highlights |
| **Gold Deep (Text on Light)** | `--color-gold-deep` | `#D99815` | High-contrast text inside `bg-gold/15` (`POPULAR` pill on white cards) |
| **Text Gradient (Hero Keyword)** | `.tr-gradient-text` | `linear-gradient(96deg, #3A22BF 0%, #6A4BFF 42%, #FF5A5F 100%)` | Clipped display emphasis word inside hero `<h1>` |
| **Dark Surface Gradient Text** | `from-gold to-coral` | `linear-gradient(to right, #FBBF24, #FF5A5F)` | Highlighted keyword on dark indigo promo cards |

*(Note: The stylesheet also defines an alternate Cyan/Teal theme variant `--color-primary: #0187A9` / `#05A3C6` / `#00CCFF` and dark-mode overrides `--color-background: #000000`, `--color-surface-purple: #17142B`, `--color-primary: #7B68F5`, toggled via theme state.)*

### 1.2 Neutral Canvas, Surface & Border Hierarchy (Light Theme Default)

| Token Role | CSS Value | Usage |
|---|---|---|
| **Page Background** | `#FFFFFF` (`--color-background`) | Primary canvas, card surfaces, right-side auth panel |
| **Secondary Canvas** | `#F8FAFC` (`--color-background-secondary`) | Subtle page wash / inactive control backgrounds |
| **Tertiary Surface** | `#F1F5F9` (`--color-background-tertiary`) | Muted pill backgrounds, divider strips |
| **Lavender Surface Tint** | `#ECE9F9` (`--color-surface-purple`) | Alternating section bands, icon well backgrounds (`/70` or `/50` alpha), active pill tracks |
| **Hero Mesh Canvas** | `#F6F4FF` + 4 layered `radial-gradient` blooms | Hero background base wash (indigo `#3A22BF29`, coral `#FF5A5F24`, gold `#FBBF2424`, lavender `#9186E129`) |
| **Default Border** | `#E2E8F0` (`--color-border-primary`) | Standard inputs, neutral dividers |
| **Secondary Border** | `#CBD5E1` (`--color-border-secondary`) | Hover input borders |
| **Themed Lavender Border** | `#CAC4ED` (`--color-border-purple`) | Card outlines, dropdown borders (`/70`), row dividers (`divide-border-purple`) |
| **Primary Text** | `#1E1E1E` (`--color-text-primary`) | Headings, card titles, primary nav links |
| **Foreground Ink** | `#0F172A` (`--color-foreground`) | High-contrast labels, dark chips |
| **Secondary Text** | `#475569` (`--color-text-secondary`) | Body copy, subtitles, card descriptions |
| **Muted Foreground / Meta** | `#64748B` / `#868686` (`--color-text-muted`) | Footnotes, dropdown sub-labels, timestamps |
| **Tertiary Text** | `#94A3B8` (`--color-text-tertiary`) | Placeholders, disabled labels |
| **Dark Bento / Promo Surface** | `linear-gradient(135deg, #181042, #2A1A86, #3A22BF)` | Featured analytics bento card & mobile promo banner (`from-primary via-[#4A2FCE] to-[#1A1148]`) |
| **Dark Metrics Strip / Footer** | `#0F0B26` / `#0B0F24` | High-contrast KPI bar and global site footer |

### 1.3 Semantic Status & Badge Tokens

| Semantic State | Text Color | Background Fill | Usage |
|---|---|---|---|
| **Success / Free** | `#16A34A` (`--color-success`) | `#16A34A1A` (`--color-success-bg`) | `FREE` pills, included checklist icons, positive counters |
| **Live / Alert** | `#FF5A5F` (`--color-coral`) | `#FF5A5F1A` (`--color-coral-bg`) | Pulsing `LIVE` status tags on practice cards & live test headers |
| **Popular / Highlight** | `#D99815` (`--color-gold-deep`) | `#FBBF2426` (`bg-gold/15`) | `POPULAR` pill badge, `OFF` promo tags (`bg-gold` solid with dark ink) |
| **Live Rank Delta (Dark)** | `#5CF0A5` | `#2FD27F33` (`bg-[#2fd27f]/20`) | Positive rank-gain pill inside dark bento card |
| **Warning** | `#EA580C` (`--color-warning`) | `#EA580C1A` (`--color-warning-bg`) | Urgency / deadline indicators |
| **Error** | `#DC2626` (`--color-error`) | `#DC26261A` (`--color-error-bg`) | Validation & alert states |
| **Info** | `#2563EB` (`--color-info`) | `#2563EB1A` (`--color-info-bg`) | Informational tags |

---

## 2. Typography Scale & Font Pairing

### 2.1 Font Families
- **Display / Headings (`--font-display`):** `"Bricolage Grotesque", "Noto Sans", "Noto Sans Devanagari", system-ui, sans-serif` (loaded at weights `700`, `800`). Gives headlines an expressive, geometric-humanist EdTech personality.
- **UI & Body (`--font-sans`):** `"Noto Sans", "Noto Sans Devanagari", system-ui, -apple-system, sans-serif` (loaded at weights `400`, `500`, `600`, `700`, `800`). Seamless bilingual Latin + Devanagari script pairing with matched x-height.
- **Monospace (`--font-mono`):** `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace` (with `tabular-nums` on timers, ranks, and counters).

### 2.2 Type Scale, Weights & Line Heights

| Role | Mobile Size | Desktop Size (`sm:` / `lg:`) | Weight | Line Height | Tracking |
|---|---|---|---|---|---|
| **Hero `<h1>`** | `2.5rem` (`40px`) | `3.375rem` (`54px`) | `800` (Extrabold) | `1.05` | `-0.025em` (`tracking-tight`) |
| **Dark Promo Banner `<h2>`** | `1.625rem` (`26px`) | `2.75rem` (`44px`) | `800` (Extrabold) | `1.10` | `-0.025em` |
| **Section Heading (`<h2>`)** | `1.0625rem` (`17px`) | `1.875rem` (`30px`, `text-3xl`) | `700`–`800` | `1.20` | `-0.025em` |
| **Subpage Page Title (`<h1>`)** | `1.25rem` (`20px`) | `1.5rem` (`24px`, `text-2xl`) | `700` (Bold) | `1.33` | `-0.015em` |
| **Hero / Section Subtitle** | `0.875rem` (`14px`) | `1.0625rem` (`17px`) / `1rem` | `400` (Regular) | `1.625` (`leading-relaxed`) | `0em` |
| **Feature Card Title** | `clamp(0.6875rem, 3.4vw, 0.875rem)` | `1.25rem` (`20px`, `text-xl`) | `600` (mob) / `800` (desk) | `1.25` (`leading-tight`) | `-0.025em` |
| **List Row / Mock Test Title** | `0.9375rem` (`15px`) | `0.9375rem`–`1.0625rem` | `700` (Bold) | `1.375` (`leading-snug`) | `0em` |
| **Navbar Link** | — (Drawer) | `0.8125rem` (`xl`) / `0.9375rem` (`2xl`) | `600` (Semibold) | `1.5` | `0em` |
| **Primary CTA Button** | `0.8125rem`–`0.9375rem` | `0.9375rem` (`15px`) | `700` (Bold) | `1`–`1.25` | `0em` |
| **Metadata Row (`Min · Qs · Marks`)** | `0.75rem` (`12px`) | `0.75rem` (`12px`) | `600` (Semibold) | `1.33` | `0em` |
| **Status Pills / Micro Badges** | `0.5625rem` (`9px`) | `0.6875rem` (`11px`) | `700` (Bold) | `1` | `0.025em`–`0.05em` (`uppercase`) |

---

## 3. Layout & Spacing Rhythm

### 3.1 Global Container & Section Cadence
- **Primary Max-Width Container:** `max-w-[82.5rem]` (`1320px`) centered (`mx-auto`), with horizontal padding `px-4 sm:px-5` or `px-3 sm:px-6` (subpage wide explorer variant reaches `max-w-[92rem]` / `1472px`).
- **Vertical Section Padding:** `py-7 sm:py-18` (`28px` mobile / `72px` desktop), creating generous editorial breathing room between alternating surface bands:
  1. Hero (`tr-hero-mesh` wash, bleeds under navbar via `-mt-14 pt-14 sm:-mt-[4.5rem] sm:pt-[4.5rem]`)
  2. Category Quick Grid (`bg-surface-purple` `#ECE9F9` on desktop; compact horizontal rail on mobile)
  3. Practice Modes (`bg-gradient-to-b from-white to-surface-purple/40`)
  4. Full-Width Promo Banner (`bg-white` canvas with elevated rounded artwork banner)
  5. Daily Checklist Split (`bg-gradient-to-b from-white to-surface-purple/40`)
  6. Daily Quiz List (`bg-white`)
  7. Bento Analytics Showcase + Dark KPI Strip (`bg-white` -> `#0F0B26` bar)
  8. Spotlight Carousel (`bg-white`)
  9. Dark Gradient App Promo Card (`bg-white` outer, deep indigo rounded container)
  10. Footer (`bg-[#0B0F24]` with `3px` top gradient border `from-primary via-coral to-gold`).

### 3.2 Sticky Navigation Bar (`.site-bar`)
- **Height:** `56px` (`h-14`) on mobile; `72px` (`sm:h-[4.5rem]`) on desktop.
- **Sticky Glass Behavior:** Transparent over hero at `scrollY = 0`; transitions via `.site-bar[data-glass]::before` to `rgba(255,255,255,0.85)` (`#FFFFFFD9`) with `backdrop-filter: blur(12px)` and `1px` `#ECE9F9` bottom border.
- **3-Zone Horizontal Grouping:**
  - **Left:** Brand logo mark + wordmark (`h-7 sm:h-9`).
  - **Center (`hidden xl:flex xl:gap-6 2xl:gap-8`):** 5 primary navigation items (`[Dropdown A ▾]`, `[Link B]`, `[Link C]`, `[Link D]`, `[Dropdown E ▾]`). Hovering a link grows a bottom indicator (`after:h-0.5 after:bg-primary after:w-0 -> hover:after:w-full`). Dropdown triggers open a `35rem` (`560px`) 2-column frosted popover panel (`.dd-panel`, `rounded-2xl`, `p-2.5`) with a rotated `12px` top pointer diamond and `size-11` lavender icon wells.
  - **Right (`flex items-center gap-2`):** Circular theme toggle (`size-10` desktop / `size-8` mobile, `rounded-full border`), optional partner switch pill (`hidden md:inline-flex h-10 rounded-md border`), primary gradient auth CTA (`h-8 sm:h-10 rounded-sm px-3 sm:px-5 text-[11.5px] sm:text-[13.5px] font-bold`), and `< xl` hamburger trigger (`size-9`).

### 3.3 Responsive Breakpoints & Grid Columns

| Section / View | Mobile (`390px`) | Tablet (`md` / `sm`) | Desktop (`lg` / `xl` `1440px`) |
|---|---|---|---|
| **Hero Layout** | 1-col stacked (Headline -> Center Cutout Visual -> 2-col CTA grid) | 1-col centered | 2-col asymmetric `lg:grid-cols-[1.05fr_0.95fr]`, `gap-12`, `pb-20` |
| **Explore Categories** | Horizontal swipe strip (~3.3 visible tiles, uppercase header) | 3-col grid | **6-col grid** (`grid-cols-6 gap-4`), 2 rows |
| **Start Practice Modes** | Horizontal/compact 3-up cards with `-top-5` overlapping top icons | 3-col horizontal cards (`gap-6`) | **3-col horizontal cards** (`grid-cols-3 gap-6`), inline left `size-28` art |
| **Daily Checklist Split** | Stacked (Card top, CTA button centered below) | Stacked | 2-col equal `lg:grid-cols-2 lg:gap-14` |
| **Bento Feature Grid** | 2-col compact (`grid-cols-2 gap-2.5`, Hero bento spans `col-span-2`) | 2-col | **6-col asymmetric bento** (`lg:grid-cols-6`, top row `4+2`, bottom row `2+4`, 3-col KPI footer) |
| **Live Test Cards** | 1-col stacked | 2-col (`md:grid-cols-2`) | **3-col grid** (`lg:grid-cols-3 gap-4`) |
| **Catalog Explorer** | Stacked drawer/tabs | 2-col | **3-pane split** (Left `w-64` rail + Middle series list + Right test feed) |
| **Footer** | 1-col stacked | `md:grid-cols-12` (`4 + 4 + 4` cols) | `md:grid-cols-12`, `py-16`, `gap-10` |

---

## 4. Component Visual Patterns

### 4.1 Hero Showcase, Promotional Banners & Spotlight Carousel
*(Note: The live homepage uses a **static asymmetric split Hero** at the top rather than a multi-slide arrow/dot hero carousel, paired with a **full-width horizontal Promo Banner** and a **5-item Spotlight Carousel** mid/lower page.)*

- **Top Split Hero:**
  - Background: `.tr-hero-mesh` soft pastel radial wash layered behind a grayscale editorial collage (`opacity`, `.tr-hero-mask` directional alpha fade from left `#000` solid to right `transparent`), topped with a `h-40` top-down background fade so the sticky navbar reads cleanly.
  - Left column (`max-w-xl`): `<h1>` with `.tr-gradient-text` accent word, `mt-5` supporting paragraph (`hidden lg:block` on mobile to keep CTA above the fold), dual CTA row (`[Primary CTA ->]` `h-[3.25rem] rounded-md bg-gradient-to-r from-primary to-primary-grad-2` + dark `#0F0F0F` Store badge `rounded-xl`), 3 horizontal metric chips (`size-8 rounded-full bg-primary-bg text-primary`), and circular mini-emblem stack (`size-9 rounded-full border bg-white shadow-sm`) + `+ N more` label.
  - Right column: Overlapping transparent PNG subject portrait extending cleanly to the bottom edge of the hero band.
- **Full-Width Promotional Banner:**
  - `rounded-2xl` / `rounded-3xl` container inside `max-w-[82.5rem]` with subtle ambient drop shadow, soft radial blue/lavender light gradient backdrop, left cutout portrait, bold geometric center typography, right offer callout pill (`bg-white` badge + bold display value), and solid rounded-full dark/primary action pill.
- **Spotlight Showcase Carousel:**
  - Horizontal 5-card focus stage: center card is full opacity (`scale-100`, crisp portrait cutout extending above card top, white bordered bottom caption box with pill tag + bold title + 1-line quote); flanking cards step down in scale/opacity with soft edge blur to create depth without heavy arrow chrome.

### 4.2 Explore Exams / Category Tiles
- **Homepage 6-Column Tile (`/`):**
  - Card: `rounded-2xl border border-border-purple bg-white p-5 shadow-card transition-all` with `hover:border-primary/40 hover:shadow-card-hover`.
  - Icon framing: Centered circular badge (`size-14 rounded-full border border-surface-purple bg-white shadow-sm`) with `object-contain` emblem.
  - Label: Single-line centered bold text (`text-[0.9375rem] font-bold text-text-primary`), keeping card height uniform (`~132px`).
- **Catalog Hub 2-Column Category Tile (`/test-series/`):**
  - Outer panel: `rounded-3xl border border-surface-purple bg-white p-3 sm:p-4 shadow-[0_18px_40px_-32px_rgba(58,34,191,0.35)]`.
  - Inner tile: Horizontal pill-card (`rounded-xl border border-surface-purple px-3 py-2.5 flex items-center gap-3`), left `size-10` circular icon with `border-surface-purple`, bold title on right, `hover:border-primary/40 hover:bg-surface-purple/40`.
  - Paired right-side **Sticky Summary / Pass Card** (`w-full xl:w-80 rounded-3xl bg-white border border-border-purple overflow-hidden`): Top dark-indigo gradient header (`p-5 text-white`) with micro eyebrow, bold title, gold offer pill (`bg-gold text-[#2A1D00]`), and translucent icon box; body has green checkmark feature list, coupon input + apply pill, crossed-out vs bold `#3A22BF` value + green savings pill, and full-width primary gradient CTA.

### 4.3 Practice Mode Cards, Stacked Quiz Rows & Mock Test Cards
1. **Practice Mode Cards (3-Up Row):**
   - Desktop: `rounded-xl border border-border-purple bg-white px-5 py-6 shadow-card flex gap-6`, left `size-28` 3D illustration, top-right `absolute right-4 top-4` status pill (`[LIVE]` with `.tr-pulse-ring` coral dot, `[FREE]` green pill, `[POPULAR]` gold pill), `font-display text-xl font-extrabold` title, 2-line description, and bottom-left `[Action ->]` link (`text-primary font-bold`) with `group-hover:translate-x-1` arrow.
   - Mobile: 3-column compact tiles (`pt-[3.25rem] pb-3 text-center`) where the `size-[3.75rem]` icon breaks the top border (`absolute -top-5 left-1/2 -translate-x-1/2`)—creating high visual density without overflow.
2. **Stacked Quiz / Test Row Cards (Daily Quiz & Category Explorer):**
   - Outer frame: `rounded-2xl border border-border-purple bg-white shadow-card divide-y divide-border-purple`.
   - Row anatomy: `flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 p-4 sm:p-5`.
   - Left: `size-10` circular emblem or `bg-surface-purple/70` list-icon circle.
   - Middle (`flex-1 min-w-0`): Bold `text-[0.9375rem] font-bold` title + metadata row (`mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.75rem] font-semibold text-muted-accent` with `size-4` clock/question/target icons) + inline green `[FREE]` tag (`bg-success-bg text-success px-2 py-0.5 rounded-full text-[10px] font-bold uppercase`).
   - Right CTA hierarchy:
     - **Free / Available Test:** Solid primary button (`bg-primary text-white rounded-lg h-9 px-4 font-bold`) or outlined primary button on homepage (`border border-primary text-primary hover:bg-primary-bg`).
     - **Locked / Premium Test:** Tinted lavender ghost-lock button (`bg-surface-purple text-primary rounded-lg h-9 px-4 font-semibold` with lock icon) clearly distinguishing locked from unlocked without aggressive visual clutter.
3. **Live Test Grid Cards (`/live-quiz/`):**
   - Container: `rounded-2xl border border-border-purple bg-white p-5` housing `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4`.
   - Card: `rounded-xl border border-border-primary bg-white p-4` with:
     - Top header bar: Left `● [LIVE STATUS]` (`text-coral text-xs font-bold uppercase`), right `[Time Remaining]` (`text-xs text-text-muted`), separated by `border-b border-border-primary pb-2.5`.
     - Title: 2-line bold `text-[0.9375rem] font-bold text-text-primary`.
     - Metadata block: Row 1 calendar icon + window label/date; Row 2 split 2-column strip (`[Metric A]` | `[Metric B]`) with vertical `border-r` divider and `size-7` circular icon accents.
     - Bottom CTA: Full-width `w-full h-10 rounded-lg bg-primary text-white font-bold`.

### 4.4 Exam Preparation Category Tabs, Sidebar & Filters
- **3-Pane Category Explorer (`/test-series/category/`):**
  - **Left Category Rail (`w-full lg:w-64`):** Vertical list of rounded-xl category items (`px-3 py-2.5 flex items-center gap-3`). Active category uses solid `bg-gradient-to-r from-primary to-primary-grad-2 text-white shadow-md` with a white circular emblem; inactive uses transparent/white surface with hover tint. Anchored at bottom by a compact dark-indigo `rounded-2xl` summary card (`bg-[#181042] text-white` + white CTA pill).
  - **Middle Series Sub-List (`w-full lg:w-72`):** Vertical stack of test-series selector cards (`rounded-xl border p-3.5`). Active series card inverts to solid `#3A22BF` fill with white title and crisp `[Total] | [Free]` sub-count; inactive cards are white with bold title and muted total count + green `#16A34A` free count.
  - **Right Filter + Feed Panel (`flex-1`):**
    1. **Top Primary Tabs (2-up equal width):** Clean underline switcher (`border-b border-border-primary`); active tab has `text-primary font-bold` + `2px` `#3A22BF` bottom indicator bar; inactive has `text-text-secondary`.
    2. **Secondary Sub-Filter Pills:** Horizontal pill strip (`rounded-full px-3.5 py-1.5 text-xs font-semibold`). Active pill has white fill + `1px` `#3A22BF` border (`text-primary shadow-sm`); inactive pills use subtle `#F1F5F9` / borderless neutral styling.
- **Centered Segmented Pill Switch (`/live-quiz/`):**
  - `inline-flex rounded-full bg-surface-purple p-1`: Active pill has solid `bg-primary text-white rounded-full px-5 py-2 text-sm font-bold shadow-sm`; inactive uses `text-text-secondary px-5 py-2`.

### 4.5 Login & Signup UI (`/login/`)
- **Layout Architecture (`grid min-h-[100dvh] grid-cols-1 bg-white md:grid-cols-[1.05fr_1fr]`):**
  - **No outer modal box or centered card on desktop**—instead uses a full-bleed **50/50 architectural split screen**:
  - **Left Brand & Trust Panel (`hidden md:flex`, `1.05fr`):**
    - Surface: Rich royal-indigo gradient (`bg-primary` `#3A22BF` deepened with `#241482` radial depth).
    - Top-left: White inverted logo lockup (`brightness-0 invert`).
    - Center: Large geometric brand emblem (`~120px`) + crisp white wordmark.
    - Bottom-left: Editorial display headline (`font-display font-extrabold text-white`) with the final emphasis word in bright gold (`#FBBF24`), 2-line supporting subcopy (`text-white/80`), and subtle bilingual micro-caption.
  - **Right Auth Form Panel (`1fr`, `#FFFFFF`):**
    - Top-right corner: Circular close/back icon button (`size-9 rounded-full border border-border-primary text-text-secondary hover:bg-surface-purple`).
    - Centered column (`max-w-[24rem] mx-auto`):
      - Compact brand logo lockup (`h-8`) above bold left-aligned `<h1>` (`[Auth Heading]`, `text-2xl font-extrabold text-text-primary`) and 1-line subtitle (`text-sm text-text-secondary`).
      - **Mode Switcher (`[Method A]` | `[Method B]`):** Full-width segmented pill bar (`grid grid-cols-2 rounded-xl bg-surface-purple p-1`). Active segment gets solid `bg-primary text-white font-semibold rounded-lg py-2 shadow-sm`; inactive is transparent `text-text-secondary`.
      - **Split Prefix Input Field:** Single unified `h-12 rounded-xl border` container (`border-primary ring-[3px] ring-[#3A22BF2E]` on focus) with left `[Country Code]` prefix badge (`px-3.5 border-r border-border-primary text-sm font-semibold text-text-primary`) and clean borderless `<input>` on the right (`placeholder:text-text-tertiary`).
      - **Primary Action Button:** Full-width `h-12 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold text-[0.9375rem] shadow-[0_10px_24px_-10px_rgba(58,34,191,0.7)]`.
      - **Footer Legal Micro-copy:** Centered `text-xs text-text-muted` with underlined legal links.
  - **Mobile Auth (`< 768px`):** Left trust panel collapses completely (`hidden md:block`), leaving a full-height clean white single-column auth view with generous top/bottom whitespace (`100dvh`).

---

## 5. Motion, Shadows, Micro-Interactions & Mobile Polish

### 5.1 Shadow & Elevation System
- **Base Card Shadow (`--shadow-card`):** `0 1px 3px rgba(0,0,0,0.06), 0 1px 2px -1px rgba(0,0,0,0.06)` — crisp, whisper-light elevation paired with `1px` `#CAC4ED` borders.
- **Hover Card Shadow (`--shadow-card-hover`):** `0 12px 28px -12px rgba(58,34,191,0.25)` — subtle indigo-tinted lift on hover.
- **Primary CTA Glow:** `0 16px 36px -12px rgba(58,34,191,0.6)` (large CTAs) and `0 12px 28px -12px rgba(58,34,191,0.6)` (medium CTAs).
- **Floating Popover / Dropdown:** `0 24px 60px -20px rgba(58,34,191,0.35)` with `backdrop-blur-xl`.
- **Dark Bento / App Banner:** `0 30px 70px -30px rgba(28,18,90,0.7)` and `0 40px 100px -30px rgba(58,34,191,0.75)`.

### 5.2 Keyframe Animations & Micro-Interactions
- **Diagonal Button Sheen (`.tr-sheen`):** `::after` pseudo-element with `linear-gradient(115deg, transparent 30%, #ffffff59 50%, transparent 70%)` sweeps across primary gradient buttons on hover (`0.9s tr-shine`), paired with `hover:scale-[1.03] active:scale-95` (`duration-150`).
- **Dropdown Staggered Reveal (`.dd-panel`):** Clip-path wipe (`inset(-24px -24px -48px round 16px)`) over `280ms cubic-bezier(.16,1,.3,1)` with `22ms` staggered child item entrance (`--i`).
- **Live Pulse Ring (`.tr-pulse-ring`):** Expanding coral ring (`box-shadow: 0 0 0 10px #ff5a5f00`, `2.4s ease-out infinite`) on live test badges.
- **Hero & Ambient Motion:**
  - `.tr-reveal`: `translateY(18px) -> 0` + `opacity: 0 -> 1` (`0.7s cubic-bezier(.22,.61,.36,1)`).
  - `.tr-float-slow`: `translateY(0) -> -12px` (`9s ease-in-out infinite`) on phone device mockups.
  - `.tr-blob` & `.tr-aurora`: Slow organic `16s–18s` background glow drift inside dark promo containers.
  - `.tr-dot-grid`: Subtle `22px × 22px` radial dot matrix (`opacity-[0.12]`–`0.15`) inside dark cards.
- **Arrow Nudge:** `group-hover:translate-x-1` on all card/CTA right arrows (`ArrowRight`, `ChevronRight`).
- **Reduced Motion Compliance:** Explicitly resets `.tr-reveal`, `.tr-float`, `.tr-blob`, `.tr-pulse-ring`, `.tr-marquee` to `animation: none !important; opacity: 1 !important; transform: none !important;` under `prefers-reduced-motion: reduce`.

### 5.3 Floating Action Rail & Mobile Adaptation
- **Floating Social Dock (Desktop Right Edge):** `fixed bottom-6 right-6 z-40` vertical stack of `size-10` circular brand icons (`ring-2 ring-white`, `shadow-[3px_4px_8px_-2px_rgba(0,0,0,0.35)]`, `hover:scale-110`) with left-sliding dark tooltip pills (`#1E1E24`, `translate-x-2 -> 0`), anchored by a `size-13` `#3A22BF` share/toggle FAB.
- **Mobile (`390×844`) Visual Simplifications:**
  - Hero subtitle, stat chips, and mini-badge stack hide (`hidden lg:block` / `hidden lg:flex`) so the headline, portrait cutout, and 2-column CTA row fit completely above the fold.
  - Category grid switches from 6-col desktop grid to horizontal touch-scrollable quick-access tiles.
  - Section descriptions hide on `< 640px` (`hidden sm:block`) to keep vertical scroll tight.
  - Stacked quiz row CTAs expand to `w-full` below metadata on mobile, and split auth hides the left brand panel (`hidden md:block`).

---

## 6. Reference Screenshots Captured (Local Brain Folder)
- Desktop Homepage (`1440×900` Hero): `C:\Users\Dell\.gemini\antigravity\brain\0e98a3a9-c18e-4d98-b574-f55e11e1accd\tr-cli-desktop.png`
- Desktop Homepage (Full Page): `C:\Users\Dell\.gemini\antigravity\brain\0e98a3a9-c18e-4d98-b574-f55e11e1accd\tr-cli-desktop-full.png`
- Mobile Homepage (`390×844`): `C:\Users\Dell\.gemini\antigravity\brain\0e98a3a9-c18e-4d98-b574-f55e11e1accd\tr-cli-mobile.png`
- Desktop Test Series Catalog (`/test-series/`): `C:\Users\Dell\.gemini\antigravity\brain\0e98a3a9-c18e-4d98-b574-f55e11e1accd\tr-cli-test-series.png`
- Desktop 3-Pane Category Explorer (`/test-series/category/`): `C:\Users\Dell\.gemini\antigravity\brain\0e98a3a9-c18e-4d98-b574-f55e11e1accd\tr-cli-ssc-cat.png`
- Desktop Live Tests Grid (`/live-quiz/`): `C:\Users\Dell\.gemini\antigravity\brain\0e98a3a9-c18e-4d98-b574-f55e11e1accd\tr-cli-live-quiz.png`
- Desktop Free Tests Directory (`/free-content/tests/`): `C:\Users\Dell\.gemini\antigravity\brain\0e98a3a9-c18e-4d98-b574-f55e11e1accd\tr-cli-free-tests.png`
- Desktop Split Login (`/login/`): `C:\Users\Dell\.gemini\antigravity\brain\0e98a3a9-c18e-4d98-b574-f55e11e1accd\tr-cli-login-desktop.png`
- Mobile Login (`390×844`): `C:\Users\Dell\.gemini\antigravity\brain\0e98a3a9-c18e-4d98-b574-f55e11e1accd\tr-cli-login-mobile.png`
