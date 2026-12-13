# TCHC — The Complete Health Care | Complete Project Prompt (Start → End)

> **Purpose of this document:** A single, self-contained master prompt/spec for recreating the entire project from scratch — business context, tech stack, design system, every page, every line of content, data model, backend API, assets, and build/run/deploy steps. Paste this into any AI coding assistant (or hand it to a developer) and it should be able to rebuild the project identically.

---

## 1. Project Overview

| Field | Value |
|---|---|
| **Project name** | The Complete Health Care (TCHC) |
| **Repo** | `github.com/abdurrasiq-gen-ai/complete-care` |
| **Live domain** | `www.tchc.in` |
| **Business** | 24/7 home healthcare in Chennai, Tamil Nadu, India — doorstep doctor visits + skilled nursing at home |
| **Tagline / positioning** | "Chennai's First Admission at Home · 24/7 Doctor Visit & Skilled Nursing Services" |
| **Audience** | Families in Chennai needing home nursing, elder care, post-hospital care, doctor home visits |
| **Tone / voice** | Warm, calm, trustworthy, human. Short reassuring sentences. Never salesy. Never invents reviews/medical claims. |
| **Type** | Marketing website (SPA) + small lead-capture backend API |
| **Key conversions** | Phone call (primary), appointment/consultation request form, contact enquiry form, WhatsApp/Facebook/LinkedIn/X share |

### Business contact facts (use verbatim everywhere)
- Phone 1: **+91 91760 03303** → `tel:+919176003303`
- Phone 2: **+91 99622 03303** → `tel:+919962203303`
- Email: **care@tchc.in** → `mailto:care@tchc.in`
- Website: **www.tchc.in** → `https://www.tchc.in`
- Address: **75/6B-1, First Floor, Mugalivakkam, Manapakkam Main Rd, Chennai, Tamil Nadu 600125**

---

## 2. Tech Stack

### Frontend
| Layer | Choice | Version |
|---|---|---|
| Framework | React (JSX, no TypeScript) | `react ^19.3.1`, `react-dom ^19.3.1` |
| Router | `react-router-dom` (BrowserRouter) | `^7.18.4` |
| Build tool | Vite + `@vitejs/plugin-react` (Oxc) | `vite ^8.3.4`, `@vitejs/plugin-react ^6.1.2` |
| CSS | Tailwind CSS v3 (utility-first) + PostCSS + Autoprefixer | `tailwindcss ^3.4.19`, `postcss ^8.5.31`, `autoprefixer ^10.6.1` |
| HTTP (available, currently unused by UI) | `axios` | `^1.20.0` |
| Lint | `oxlint` (react + oxc plugins; rules-of-hooks, only-export-components) | `^1.88.0` |
| Fonts | **Inter** (body/UI); Tailwind default **serif** stack for display headings (`ui-serif, Georgia, Cambria, "Times New Roman"`) | system-loaded |

### Backend
| Layer | Choice | Version |
|---|---|---|
| Framework | FastAPI | `fastapi==0.115.0` |
| Server | Uvicorn | `uvicorn==0.30.6` |
| ORM | SQLAlchemy 2.0 (declarative) | `sqlalchemy==2.0.35` |
| DB driver | PostgreSQL via psycopg v3 binary | `psycopg[binary]==3.2.3` |
| Validation | Pydantic v2 | `pydantic==2.9.2` |

### Project scripts (`package.json`)
```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "lint": "oxlint",
  "preview": "vite preview"
}
```
Package is `"type": "module"`, `"private": true`, name `complete-care`.

---

## 3. Folder Structure

```
complete-care/
├── index.html                  # Entry HTML (meta, favicon, title)
├── package.json
├── package-lock.json
├── vite.config.js              # react plugin only
├── tailwind.config.js          # content globs, empty theme extend
├── postcss.config.js           # tailwindcss + autoprefixer
├── .oxlintrc.json              # oxlint config
├── .gitignore                  # node_modules, dist, logs, editor files
├── README.md                   # default Vite template readme (non-branded)
├── public/
│   ├── favicon.svg             # (template leftover, unused — actual icon is tchc-mark.png)
│   ├── icons.svg               # (template leftover social icons sprite, unused)
│   ├── tchc-mark.png           # Brand mark (logo symbol) — used everywhere
│   ├── tchc-wordmark.png       # Brand wordmark graphic — header/footer
│   ├── tchc-logo.jpeg          # full logo image (alternate)
│   ├── tchc-care-mark.jpeg     # care mark image (alternate)
│   ├── tchc-contact-card.jpeg  # contact card image (alternate)
│   └── services/               # 14 care photos (see §13)
│       ├── bedridden-patient-care.webp
│       ├── dressing-care.webp
│       ├── elder-care.webp
│       ├── elder-home-care.webp
│       ├── home-nursing.jpg
│       ├── hospital-visit-assistant.webp
│       ├── injection-infusion.jpg
│       ├── patient-home-care.webp
│       ├── physiotherapy.png
│       ├── ryles-tube-feeding.png
│       ├── slide-doctor.jpg
│       ├── slide-nursing.webp
│       ├── slide-physio.png
│       └── tracheostomy-care.webp
├── src/
│   ├── main.jsx                # ReactDOM root mount
│   ├── App.jsx                 # SiteShell (topbar+header+footer) + Router + Routes
│   ├── index.css               # Tailwind directives + custom animation/design CSS
│   ├── assets/
│   │   ├── hero.png            # (template leftover, unused)
│   │   ├── react.svg           # (template leftover, unused)
│   │   └── vite.svg            # (template leftover, unused)
│   ├── data/
│   │   ├── services.js         # master services array (existing 11 + 12 mapped)
│   │   └── additionalCare.js   # 12 extra care services (slug-keyed detail objects)
│   └── pages/
│       ├── Index.jsx           # Home page ("/")
│       ├── Home.jsx            # alias → renders <Index/>
│       ├── About.jsx
│       ├── Services.jsx
│       ├── ServicePage.jsx     # dynamic service detail (3 layout variants)
│       ├── Appointment.jsx
│       ├── Contact.jsx
│       ├── Testimonial.jsx
│       └── *ServicesInAnnaNagar.jsx  ×11  # thin wrappers → <ServicePage service="key"/>
└── backend/
    ├── requirements.txt
    └── app/
        └── main.py             # FastAPI app (health, appointments, contacts)
```

---

## 4. Design System

### 4.1 Brand Palette (exact hex — use arbitrary Tailwind values, no theme tokens defined)

| Token role | Hex | Usage |
|---|---|---|
| **Primary blue** | `#0756a5` | Brand blue — eyebrows, links, primary buttons, accents |
| Primary blue (topbar) | `#064b9b` | Top announcement bar background |
| Primary blue (hover) | `#03437f` | Button hover state |
| **Deep navy** | `#04142d` | Dark section/footer backgrounds, hero base |
| Navy gradient mid | `#06264c` | Hero gradient middle stop |
| Navy text-on-light | `#10243c` | Headings on light backgrounds |
| Navy button text | `#062846` | Text on green buttons |
| **Cream** | `#f5f3ec` | Warm off-white section background (About/Contact/editorial) |
| **Pale blue wash** | `#eaf2f8` | Light section background (Appointment, portrait variant) |
| **Accent green** | Tailwind `green-400` (#4ade80) / `green-300` (#86efac) | Primary CTA buttons, highlights, checkmarks |
| **Accent cyan** | Tailwind `cyan-300` (#67e8f9) | Hero headline accent word, eyebrow labels on dark, active carousel dot |
| Legacy teal (page-wrapper only) | `#0f766e`, `#134e4a`, `#0f3d3a`, `#f0fdfa` | Old template pages (see §4.6) |
| Body text | Tailwind `slate-700` / `slate-600` | Paragraphs |
| Heading text | Tailwind `slate-950` / `#10243c` | H1/H2/H3 |
| Muted text | `slate-500` / `slate-400` | Secondary copy, footer note |

Hero gradient (exact): `radial-gradient(ellipse_at_15%_0%,rgba(7,86,165,.45),transparent_48%), linear-gradient(115deg,#04142d_0%,#06264c_62%,#0756a5_100%)`. Footer top sheen: `bg-gradient-to-r from-blue-600 via-cyan-400 to-green-500` (1px, animated `motion-sheen`).

### 4.2 Typography
- **Body/UI font:** `Inter, ui-sans-serif, system-ui, -apple-system, BlinkMac…, "Segoe UI", sans-serif` (set on `body`; antialiased). No webfont is loaded — Inter resolves if installed, else system sans.
- **Display headings:** Tailwind `font-serif` (system serif stack) — used for all H1s and most H2s, with `font-medium`/`font-semibold`, tight tracking (`tracking-tight`), line-height `1.04–1.06`.
- **Eyebrow labels:** `text-xs font-bold uppercase tracking-[.2em]–[.24em]`, colored `#0756a5` (light bg) or `green-300`/`cyan-300` (dark bg).
- **Type scale (responsive):** H1 `text-5xl sm:text-6xl lg:text-7xl`; H2 `text-3xl sm:text-4xl` (or `text-4xl` on editorial pages); body intro `text-lg leading-8`; body `text-slate-600 leading-7`.

### 4.3 Layout & Spacing
- **Container:** `mx-auto max-w-7xl px-5 sm:px-8` (max-width 80rem, gutter 1.25rem → 2rem).
- **Section rhythm:** `py-16 sm:py-20` (light sections), `py-14 sm:py-24` (editorial), hero `py-16 sm:py-20 lg:py-24`.
- **Border radius language:** buttons/cards `rounded-lg` (0.5rem) / `rounded-2xl` (1rem); large media cards `rounded-[1.6rem]`–`rounded-[2rem]`; hero image `rounded-[1.7rem]`.
- **Shadows:** soft & colored — `shadow-xl shadow-slate-900/10`, `shadow-2xl shadow-blue-950/15`, `shadow-lg shadow-green-950/20`.
- **Breakpoints:** `sm` 640px, `md` 768px, `lg` 1024px (Tailwind defaults). Mobile-first, single column → multi-column grids at `sm`/`md`/`lg`.
- **Min body width:** 320px. Smooth scroll on `html`.

### 4.4 Motion & Animation (`src/index.css` + `App.jsx` effects)
1. **Page enter:** each route change replays `page-arrive` (opacity 0→1, translateY 8px→0, 480ms `cubic-bezier(.2,.7,.2,1)`) via `.page-enter` on `<main key={pathname}>`.
2. **Scroll reveal:** `App.jsx` `IntersectionObserver` (threshold `0.12`, rootMargin `0px 0px -36px`) adds `scroll-reveal` to every `<section>` on route change, staggered by `--reveal-delay: (index % 3) * 90ms`; `.is-visible` transitions opacity/translateY over 650ms. Falls back to visible if no IntersectionObserver.
3. **Hero slideshow:** 4 images cross-fade (`.hero-slide`, opacity 900ms), auto-advance every **5000ms**, pauses on hover/focus (`isPaused` state).
4. **Carousel controls:** `.carousel-arrow` (translucent white bordered buttons, hover lift), `.carousel-dot` (pill that widens to 1.75rem & turns `#67e8f9` when active).
5. **Float:** `.motion-float` — `soft-float` keyframes (translateY ±7px, 6s ease-in-out infinite) on decorative elements.
6. **Sheen:** `.motion-sheen` — footer top gradient bar uses `light-sweep` (background-position 100%→-100%, 8s alternate).
7. **Hover micro-interactions** (global in `main`): links/buttons transition color/bg/border/shadow/transform 220ms; images inside links scale to `1.035` on hover (except the brand mark); cards `hover:-translate-y-1` + shadow.
8. **Reduced motion:** `@media (prefers-reduced-motion: reduce)` — disables smooth scroll, collapses all animations/transitions to ~0ms, forces `.scroll-reveal` visible.

### 4.5 Core UI Components (patterns to replicate)
- **Primary CTA button (green):** `rounded-lg bg-green-400 px-6/7 py-3.5/4 font-bold text-[#062846] shadow-lg transition hover:-translate-y-0.5 hover:bg-green-300` — e.g. "Plan care at home", "Plan a visit", "Request a call back".
- **Primary button (blue):** `rounded-lg bg-[#0756a5] px-5 py-3 text-sm font-semibold text-white hover:bg-[#03437f]` — header "Book a consultation", Contact "Send an enquiry".
- **Ghost/outline button (dark):** `rounded-lg border border-white/25 bg-white/5 px-7 py-4 font-bold text-white hover:border-white/60 hover:bg-white/10` — "Explore services".
- **Text link with underline:** `border-b-2 border-green-500 pb-2 font-semibold text-[#0756a5]` or `underline decoration-green-400 decoration-2 underline-offset-4`.
- **Eyebrow + Serif H2 block** (reused on every page): eyebrow (`#0756a5`, uppercase, tracking .2em) → `mt-3 font-serif text-3xl/4xl font-medium text-[#10243c]` heading → paragraph `leading-7 text-slate-600`.
- **Service card:** white, `rounded-2xl border border-slate-200`, image header `h-64 object-cover` + brand-mark chip top-right, body = bold name, `text-sm text-slate-500` summary, "#0756a5" "Learn more". Hover: border-blue-300 + shadow; image scale 1.02. `objectPosition` tweaks: Injection `50% 26%`, Dressing `50% 18%`. Image `onError` fallback → `/services/patient-home-care.webp`.
- **Brand mark chip:** `<img src="/tchc-mark.png">` in a white rounded square (`rounded-lg bg-white p-1.5/2 shadow`) overlaid on images — recurring brand device.
- **Form inputs:** two styles — (a) *boxed* (Appointment): `rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 focus:border-[#0756a5] focus:bg-white focus:ring-2 ring-blue-100`; (b) *underline* (Contact): `border-0 border-b border-slate-300 bg-transparent px-0 py-3 focus:border-[#0756a5]`.
- **Numbered feature list:** `01/02/03` serif numerals in `green-600` (ServicePage) or blue-50 chips (Home benefits).

### 4.6 Legacy `.page-wrapper` theme (in `index.css`)
A compatibility layer restyling old HTML-template markup (kept so any legacy page copy stays readable inside the new shell — currently **unused by any active page**, since all pages were rebuilt; but preserve it in the CSS):
- `.page-wrapper` base color `#475569`, line-height 1.75.
- Hides embedded legacy header/footer/nav (`.page-title` area bg `#f0fdfa`, h1 `#134e4a`).
- `.container` → `width: min(100% - 2.5rem, 76rem)`.
- Grid `.row` → auto-fit minmax(18rem,1fr); cards `.service-block/.feature-block/.testimonial-block/.contact-info-block` white rounded-1.25rem with soft shadow.
- Buttons pill-shaped teal `#0f766e`. Links `#0f766e`. Inputs bordered rounded. FAQ questions separated by bottom border.
- Mobile (<640px): container `100% - 2rem`, title padding 3rem.

---

## 5. Global Shell (`src/App.jsx` — the `SiteShell` component)

Every page renders inside this shell. Structure top→bottom:

### 5.1 Top announcement bar
- Background `#064b9b`, white text, `text-xs sm:text-sm`, container padded.
- Left: **"Chennai's First Admission at Home · 24/7 Doctor Visit & Skilled Nursing Services"**
- Right (hidden on home `/`): phone link **"Call: +91 91760 03303 / +91 99622 03303"** (semibold, hover blue-100).

### 5.2 Sticky header
- `sticky top-0 z-30 border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur`.
- **Logo lockup** (links home): `/tchc-mark.png` (h-12 w-12) + `/tchc-wordmark.png` (w-44 → sm:w-56). `aria-label="The Complete Health Care home"`.
- **Mobile menu button** (`md:hidden`): bordered "Menu"/"Close" toggle; nav panel drops down absolute under header on mobile.
- **Nav links** (semibold sm): Home `/`, About `/about`, Services `/services`, Testimonials `/testimonial`, Contact `/contact`. Active = `text-blue-800`, else `text-slate-600`; hover blue-50 bg (mobile) / blue-800 (desktop).
- **CTA:** "Book a consultation" → `/appointment`, `#0756a5` button.

### 5.3 Main + routing
- `<main ref key={pathname} className="page-enter">` (re-triggers page animation + scroll-reveal observer per §4.4).
- `BrowserRouter` wraps `SiteShell`. `AdditionalCareRoute` reads `:service` param → `<ServicePage service={service}/>`.

### 5.4 Footer (dark navy `#04142d`)
- Animated gradient sheen bar on top edge (§4.1).
- 3-column grid (`md:grid-cols-[1.2fr_.8fr_1fr]`):
  1. **Brand:** white rounded logo card (mark + wordmark + "CHENNAI HOME HEALTHCARE" micro-label `#0756a5`), blurb *"24/7 doorstep doctor visits and skilled nursing services, delivered with care and respect across Chennai."*, then **"SHARE TCHC"** label + 4 social share icon buttons (40px, bordered translucent, hover lift + blue bg).
  2. **Explore:** nav links + "Book a visit" → `/appointment`.
  3. **"Talk with our care team":** both phone numbers (large bold — hidden on home `/`), `care@tchc.in`, `www.tchc.in`, full address line.
- Bottom bar: `border-t border-white/10` — **"© {year} The Complete Health Care. All rights reserved."**

### 5.5 Social share (exact targets)
| Network | URL |
|---|---|
| Facebook | `https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fwww.tchc.in` |
| WhatsApp | `https://wa.me/?text=https%3A%2F%2Fwww.tchc.in` |
| LinkedIn | `https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fwww.tchc.in` |
| X | `https://twitter.com/intent/tweet?url=https%3A%2F%2Fwww.tchc.in` |

Each renders an inline SVG path icon (24×24, `fill-current`), `aria-label="Share The Complete Health Care on {name}"`.

---

## 6. Routing Table

| Path | Component | Notes |
|---|---|---|
| `/` | `Index` | Home (also the `*` fallback) |
| `/home` | `Home` | Alias → renders `Index` |
| `/about` | `About` | |
| `/services` | `Services` | |
| `/appointment` | `Appointment` | Lead form |
| `/contact` | `Contact` | Lead form |
| `/testimonial` | `Testimonial` | |
| `/care/:service` | `ServicePage` via `AdditionalCareRoute` | 12 additional-care slugs (§9.2) |
| `/injectionAndInfusionServicesInAnnaNagar` | wrapper → `ServicePage service="injection"` | SEO landing |
| `/dressingCareServicesInAnnaNagar` | wrapper → `service="dressing"` | SEO landing |
| `/homeNursingServicesInAnnaNagar` | wrapper → `service="nursing"` | SEO landing |
| `/elderCareServicesInAnnaNagar` | wrapper → `service="elder"` | SEO landing |
| `/patientHomeCareServicesInAnnaNagar` | wrapper → `service="patient"` | SEO landing |
| `/tracheostomyNursingCareServicesInAnnaNagar` | wrapper → `service="tracheostomy"` | SEO landing |
| `/rylesTubeFeedingServicesInAnnaNagar` | wrapper → `service="ryles"` | SEO landing |
| `/bedriddenPatientServicesInAnnaNagar` | wrapper → `service="bedridden"` | SEO landing |
| `/physiotherapyServicesInAnnaNagar` | wrapper → `service="physio"` | SEO landing |
| `/elderHomeCareServicesInAnnaNagar` | wrapper → `service="elderHome"` | SEO landing |
| `/hospitalVisitAssistantServicesInAnnaNagar` | wrapper → `service="hospital"` | SEO landing |
| `*` (any) | `Index` | Catch-all → home |

> **Pattern:** The 11 `*ServicesInAnnaNagar.jsx` files are 5-line wrappers, each just `<ServicePage service="<key>"/>` — keep them only for their SEO URLs; all content lives in `ServicePage.jsx`'s `serviceDetails` map.

---

## 7. Pages — Full Specification

### 7.1 Home (`src/pages/Index.jsx`) — route `/`
**Hero (dark navy, gradient §4.1):** two-column grid (`lg:grid-cols-[1.05fr_.95fr]`).
- Left: glass badge *"● Chennai's home healthcare team · available 24/7"* (pulsing green dot) → H1 serif *"Better care begins **at home.**"* ("at home." in cyan-300) → sub *"Doctor visits, skilled nursing, and everyday support, thoughtfully brought to the people you love."* → CTAs: green **"Plan care at home"** → `/appointment`; ghost **"Explore services"** → `/services` → trust row: *✓ Doctor visits · ✓ Skilled nursing · ✓ Care at home*.
- Right: **autoplaying slideshow** (§4.4) in a rotated-border frame; each slide = full-bleed image + bottom gradient + top-right brand mark + bottom-left label + bottom-right "24/7 / Doorstep care" glass chip. Controls below: prev/next arrows + dots. Floating white chip bottom-left: *"Serving families across / **Chennai, Tamil Nadu**"*.
- **Slides (4):**
  1. `/services/home-nursing.jpg` — "Indian nurse checking an older patient at home" — label **Nursing at home**
  2. `/services/slide-nursing.webp` — "Indian nurse supporting an older adult" — label **Elder care**
  3. `/services/slide-physio.png` — "Doctor caring for an older Indian woman…" — label **Doctor home visit**
  4. `/services/slide-doctor.jpg` — "Home healthcare professional in an Indian home" — label **Care at home**

**"Why families choose TCHC" section** (white): centered eyebrow+H2 *"Reliable care, delivered with kindness"* + intro. 3 benefit cards (numbered blue-50 chips):
- `01` **Skilled, attentive care** — "Experienced nursing professionals who bring thoughtful clinical support into your home."
- `02` **Care shaped around you** — "A plan built around your family's needs, routines, comfort, and recovery goals."
- `03` **Peace of mind for family** — "Clear communication and dependable support help your loved ones feel cared for."

**Services preview** (`bg-slate-50`): header row (eyebrow "Our services" + H2 *"Support for every stage of care"* + "Explore all services" link) → grid of **first 9 services** as cards (§4.5).

**Split section:** left blue-50 panel (eyebrow "A familiar place to heal", H2 *"Professional support. The comfort of home."*, copy, blue button "Get to know our team" → `/about`); right *"Simple to get started / A clear path to care"* with 3 numbered steps:
1. **Tell us what you need** — "Share a little about the care and support your family is looking for."
2. **Speak with our team** — "We'll understand your situation and answer your questions."
3. **Plan your care at home** — "Together, we'll arrange the next step
...[truncated 8188 chars]