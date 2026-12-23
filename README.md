# Sheetal Gajjar – Mobile Project Manager

[![Live Portfolio](https://img.shields.io/badge/Live_Portfolio-sheetal--s--gajjar.web.app-1D5143?style=flat-square&logo=firebase&logoColor=B9A477)](https://sheetal-s-gajjar.web.app/)
[![Next.js](https://img.shields.io/badge/Next.js-16.4.6-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3.0-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.3-0F172A?style=flat-square&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com/)

Personal portfolio web application for **Sheetal Gajjar** — a **Mobile Project Manager** and **Technical Project Manager** based in Ahmedabad, Gujarat, India. Built to showcase **13+ years of IT experience** and **3.6+ years of Project & Delivery Management experience**, combining hands-on mobile engineering roots with agile product delivery leadership and creative storytelling.

---

## Live Website

- **Live Portfolio:** [https://sheetal-s-gajjar.web.app/](https://sheetal-s-gajjar.web.app/)

---

## About Me

Originally from Surat and currently leading mobile delivery in Ahmedabad, I transitioned from full-cycle Android engineering (`2013`–`2019`) into cross-functional team leadership and end-to-end **Mobile Project Management**. My work bridges engineering architecture, sprint governance, estimation, App Store and Google Play release coordination, and transparent client collaboration—alongside creative exploration in storytelling, music, AI workflows, and video content.

---

## Key Highlights

- **100+ mobile applications delivered** across Android, iOS, and cross-platform product releases.
- **15–20 concurrent client projects managed** with structured sprint planning, estimation, and stakeholder alignment.
- **Cross-functional teams of 15+ members led** spanning mobile engineers, UI/UX designers, and QA specialists.
- **Recognized as Top Performer three times (`3×`)** for consistent delivery execution, client trust, and leadership.

---

## Technical Expertise

- **Mobile Engineering:** Android, iOS, Flutter, React Native, Kotlin, Java, Jetpack Compose, KMM, Swift, Objective-C
- **Cloud & Release Infrastructure:** AWS, Microsoft Azure, Firebase, REST APIs, CI/CD
- **Project & Delivery Leadership:** Agile, Scrum, JIRA, Project Management, Delivery Management, Team Leadership, Client Management
- **AI & Innovation:** Generative AI, Prompt Engineering, AI Tools, Creative Experiments

---

## Portfolio Sections

| Section | Anchor | Overview |
| --- | --- | --- |
| **About Me** | `#about` | Personal story from Surat to Ahmedabad, Resume PDF download, and work philosophy (*People First*, *Ownership*, *Continuous Learning*, *Creative Thinking*). |
| **Career Journey** | `#career` | Interactive winding-road career progression (`2013` Surat → `2016` Pune → `2017` Surat → `2019` & `2023` Ahmedabad) with chapter avatars and full timeline view. |
| **Skills & Expertise** | `#skills` | Filterable capability matrix across Mobile Development, Cloud & Technology, Delivery Leadership, and AI & Innovation. |
| **Projects** | `#projects` | Delivery case studies for **Daisy / Snappoo**, **Konga**, **BARBRI Study Plan**, and **AI Gill**, featuring device screen galleries and verified store links. |
| **Creative World** | `#creative-lab` | Creative initiatives including **KidsPro**, **Rishi & The Magic Bag**, YouTube & Instagram content, Music & Songwriting, AI tools, Photography/Video, Lifestyle, and **CorporateUnfiltered29**. |
| **Achievements & Certifications** | `#achievements` | Impact counters, Scrum/PM/Generative AI certifications, and **M.Sc. IT** academic background (`Veer Narmad South Gujarat University`, `2013`). |
| **Corporate Moments** | `#special-moments` | Verified recognition and anniversary milestone photography gallery with interactive lightbox preview. |
| **Contact** | `#contact` | Minimal personal **Let's Connect!** section with direct Email, LinkedIn, Instagram, WhatsApp, and downloadable Resume PDF links. |

Additional site capabilities include instant **English / हिन्दी / ગુજરાતી** language switching (`localStorage` persisted), custom **Dark & Light** Emerald & Champagne themes, static SEO metadata (`sitemap.xml`, `robots.txt`, JSON-LD `Person` schema), and `prefers-reduced-motion` accessibility support.

---

## Technology Stack

Verified directly from [package.json](package.json), [next.config.ts](next.config.ts), and [firebase.json](firebase.json):

| Layer | Technologies |
| --- | --- |
| **Framework** | Next.js `16.4.6` (App Router, Turbopack, static `output: "export"`) |
| **UI & Language** | React `19.3.0`, React DOM `19.3.0`, TypeScript `^5` |
| **Styling & Typography** | Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`), Google Fonts (`Cormorant Garamond`, `Plus Jakarta Sans`, `JetBrains Mono`, `Noto Sans Devanagari`, `Noto Sans Gujarati`) |
| **Motion & Icons** | Framer Motion `^14.14.0`, GSAP `^3.15.1` (`ScrollTrigger`), Lucide React `^1.86.0` |
| **Code Quality** | ESLint `^9`, `eslint-config-next` `16.4.6` |
| **Hosting** | Firebase Hosting (`sheetal-s-gajjar`, serving static `out/` with clean URLs and security/cache headers) |

---

## Local Setup

### Prerequisites

- **Node.js:** `v20+`
- **Package Manager:** `npm`
- **Firebase CLI** *(optional, for local Firebase Hosting preview & deployment)*: `npm install -g firebase-tools`

### Installation

```bash
git clone https://github.com/rathodsheetal29-lgtm/sheetalsgajjar.git
cd sheetalsgajjar
npm install
```

### Environment Variables

The repository includes [`.env.example`](.env.example) defining the optional contact endpoint variable:

```env
NEXT_PUBLIC_FORMSPREE_ENDPOINT=
```

To configure it locally before running a production build, copy `.env.example` to `.env.local` (never commit `.env.local`):

```bash
cp .env.example .env.local
```

> **Note:** The live site runs as a static export on Firebase Hosting with direct personal contact actions (`mailto:`, WhatsApp, LinkedIn, Instagram, and Resume PDF download), so no environment variables are required to run or build the project.

### Running Locally & Building

```bash
# Start development server at http://localhost:3000
npm run dev

# Run ESLint checks
npm run lint

# Build static production output into out/
npm run build

# Preview static production build via Firebase Hosting on http://localhost:3000
firebase serve --only hosting --port 3000
```

### Firebase Hosting Deployment

Configured via [firebase.json](firebase.json) and [.firebaserc](.firebaserc) for project `sheetal-s-gajjar`:

```bash
npm run build
firebase deploy --only hosting
```

### Editable Data & Asset Structure

All portfolio copy, assets, and translations are separated cleanly from UI components:

- `public/resume/Sheetal-Gajjar-Resume.pdf` — downloadable PDF resume
- `src/data/siteConfig.ts` — portrait paths, career history entries, social URLs, resume link
- `src/data/careerJourney.ts` & `src/data/locales/careerTranslations.ts` — career road milestones (`2013`–`2023`)
- `src/data/projectsData.ts` & `src/data/locales/projectsTranslations.ts` — featured mobile case studies and store links
- `src/data/achievementsData.ts` & `src/data/locales/achievementsTranslations.ts` — counters, certifications, education, corporate photographs
- `src/data/creativeWorldData.ts` & `src/data/locales/creativeTranslations.ts` — Creative World initiatives (`KidsPro`, `Rishi & The Magic Bag`, etc.)
- `src/data/corporateUnfilteredData.ts` — `CorporateUnfiltered29` profile configuration
- `src/data/contactData.ts` — verified contact channels
- `src/data/translations.ts` — multilingual dictionary (`en`, `hi`, `gu`)

---

## Project Links

- **Live Website:** [https://sheetal-s-gajjar.web.app/](https://sheetal-s-gajjar.web.app/)
- **GitHub Repository:** [https://github.com/rathodsheetal29-lgtm/sheetalsgajjar](https://github.com/rathodsheetal29-lgtm/sheetalsgajjar)

---

## Contact & Social Links

- **Location:** Ahmedabad, Gujarat, India
- **Email:** [rathodsheetal29@gmail.com](mailto:rathodsheetal29@gmail.com)
- **Phone / WhatsApp:** [+91 9909789956](https://wa.me/919909789956)
- **LinkedIn:** [linkedin.com/in/sheetal-rathod-4181a76a](https://www.linkedin.com/in/sheetal-rathod-4181a76a/)
- **Instagram (Personal):** [@sheetal1229](https://www.instagram.com/sheetal1229)
- **Instagram (Corporate Unfiltered):** [@corporate.unfiltered29](https://www.instagram.com/corporate.unfiltered29)
- **YouTube (Personal):** [@sheetalsrathodgajjar518](https://www.youtube.com/@sheetalsrathodgajjar518)
- **YouTube (Rishi & The Magic Bag):** [@rishimagicbag03](https://youtube.com/@rishimagicbag03?feature=shared)
