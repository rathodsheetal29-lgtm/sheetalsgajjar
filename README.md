# Sheetal Gajjar — Personal Portfolio Website

Personal portfolio web application for **Sheetal Gajjar** (Mobile Project Manager & Technical Project Manager based in Ahmedabad, India), showcasing mobile delivery leadership alongside creative ventures.

- **Preferred Production Domain:** `https://sheetalsgajjar.com`
- **Framework:** Next.js 16.4.6 (App Router, Turbopack) + React 19 + TypeScript

---

## Key Features & Sections

- **Hero & Impact Highlights:** Interactive glassmorphism Hero with Dark & Light themes, animated delivery highlights (`13+` years IT, `100+` mobile apps delivered, `15–20` concurrent projects, `15+` team members led, `3×` Top Performer).
- **About Me (`#about`):** Personal narrative from Surat to Ahmedabad, interactive highlight cards, personal timeline, and professional/creative personality lenses.
- **Skills & Technical Expertise (`#skills`):** Filterable capabilities across Mobile Development (`Flutter`, `React Native`, `Native Android`, `Native iOS`, `Kotlin`, `Java`, `Jetpack Compose`, `KMM`, `Swift`, `Objective-C`), Cloud & Technology (`AWS`, `Microsoft Azure`, `Firebase`, `REST APIs`, `CI/CD`), Project & Delivery Leadership (`Agile`, `Scrum`, `JIRA`, `Team Leadership`, `Client Management`), and AI & Innovation.
- **Projects & Delivery Case Studies (`#projects`):** Interactive phone screenshot mockups, filter tabs, verified Play Store & App Store links, and detailed Case Study modals for **Daisy / Snappoo**, **Konga**, **BARBRI Study Plan**, and **AI Gill**.
- **Interactive Career Journey (`#career`):** Chapter-by-chapter progression (`2013 Surat` -> `2016 Pune` -> `2017 Surat` -> `2019 Ahmedabad` -> `2023 Ahmedabad`) featuring custom avatar illustrations and a full 5-milestone horizontal timeline.
- **Achievements, Certifications & Corporate Moments (`#achievements`, `#special-moments`):** Animated delivery metrics, Professional & AI certification badges with certificate image preview/upload support, and the verified photo gallery (**Moments That Made My Journey Special**) with lightbox viewer.
- **Creative World (`#creative-world`):** Seven independent creative initiatives including **KidsPro**, **Rishi & The Magic Bag**, YouTube & Instagram Content Creation, Music & Songwriting, AI Tools & Creative Experiments, Photography/Videography/Video Editing, and Lifestyle & Travel.
- **CorporateUnfiltered29 (`#corporate-unfiltered`):** Dedicated social media initiative section separate from corporate Albiorix recognition moments, linking to `@corporate.unfiltered29`.
- **Multilingual Support (`EN`, `हिन्दी`, `ગુજરાતી`):** Instant client-side switching with `localStorage` persistence, English fallback safety, and Google Font Devanagari/Gujarati support.
- **Contact & Let's Connect (`#contact`):** Validated inquiry form backed by `POST /api/contact` (Formspree / Resend integration via environment variables with `mailto:` fallback), plus direct Email, WhatsApp, LinkedIn, and Instagram actions.
- **SEO & Accessibility:** Canonical metadata (`https://sheetalsgajjar.com`), Schema.org JSON-LD (`Person` & `ProfilePage`), `/opengraph-image`, `/sitemap.xml`, `/robots.txt`, keyboard focus outlines, skip-to-content link, and `prefers-reduced-motion` support.

---

## Tech Stack

- **Core:** Next.js 16.4.6, React 19.3.0, TypeScript 5
- **Styling:** Tailwind CSS v4 (`@tailwindcss/turbopack`)
- **Animations:** Framer Motion (`reducedMotion="user"`), GSAP + ScrollTrigger (lazy-loaded via `IntersectionObserver`)
- **Icons:** Lucide React + custom brand/skill SVGs

---

## Local Setup & Commands

1. **Install dependencies:**

```bash
npm install
```

2. **Configure optional environment variables:**

Copy `.env.example` to `.env.local` if you want direct contact form delivery via Formspree:

```bash
cp .env.example .env.local
```

> Without `NEXT_PUBLIC_FORMSPREE_ENDPOINT` configured, the form validates inputs and provides a pre-filled `mailto:` draft fallback. Never commit `.env.local` or secrets.

3. **Run in development:**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

4. **Lint & build static output (`out/`):**

```bash
npm run lint
npm run build
```

---

## Editable Content Files

- `src/data/siteConfig.ts` — portrait paths, career summary config, social URLs
- `src/data/careerJourney.ts` & `src/data/locales/careerTranslations.ts` — career milestones (`2013`–`2023`)
- `src/data/projectsData.ts` & `src/data/locales/projectsTranslations.ts` — mobile projects, store URLs, screenshots
- `src/data/achievementsData.ts` & `src/data/locales/achievementsTranslations.ts` — counters, certifications, moment photographs
- `src/data/creativeWorldData.ts` & `src/data/locales/creativeTranslations.ts` — Creative World ventures (`KidsPro`, `Rishi & The Magic Bag`, etc.)
- `src/data/corporateUnfilteredData.ts` — `CorporateUnfiltered29` bio & editable Reel slots
- `src/data/contactData.ts` — contact details, inquiry options, validation rules
- `src/data/translations.ts` — core UI translations (`en`, `hi`, `gu`)

---

## Firebase Hosting Deployment

Configured for **Firebase Hosting** (project `sheetal-s-gajjar`) using Next.js static export (`output: "export"` -> `out/`):

1. Set optional `NEXT_PUBLIC_FORMSPREE_ENDPOINT` in `.env.local` before building if direct form submission is desired.
2. Build static production assets: `npm run build`
3. Deploy to Firebase Hosting: `firebase deploy --only hosting`
4. Preview URL: `https://sheetal-s-gajjar.web.app` (attach custom domain `sheetalsgajjar.com` in Firebase Console → Hosting → Add custom domain).
