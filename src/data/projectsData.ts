import type { PortfolioProjectItem } from "@/types/portfolio";

/**
 * Single editable source of truth for Sheetal Gajjar's featured mobile portfolio projects.
 * References verified against https://albiorixmobileportfolio.web.app/ and local screenshots in /public/images/projects/.
 *
 * To update projects:
 * - Add/replace images inside D:\Sheetal-Personal-Website\public\images\projects\ and reference `/images/projects/...`
 * - Update store links, platform filter tags ("android" | "ios" | "flutter" | "react-native"), or delivery notes here.
 */
export const PORTFOLIO_PROJECTS: PortfolioProjectItem[] = [
  {
    id: "daisy-snappoo",
    title: "Daisy / Snappoo",
    platformTag: "Pet Care · Mobile App",
    category: "Pet Care · Routine & Activity Analytics",
    summary:
      "A specialized canine routine and health tracking application helping pet parents log daily habits, monitor nutrition and behavioral patterns, and receive smart pet-care assistance from a unified mobile experience.",
    capabilities: [
      "Real-time canine bathroom & activity routine logging",
      "Intelligent scheduled push notification reminders",
      "Biometric security & offline-to-cloud synchronization",
      "Tailored behavioral training & pet nutrition guidance plans",
    ],
    roleTitle: "Mobile Project Manager · Delivery Leadership",
    contribution:
      "Guided cross-platform planning, routine telemetry UX alignment, and coordinated Play Store & App Store release sign-offs.",
    responsibilities: [
      "Coordinated sprint planning, milestone estimation, and cross-functional Android & iOS team execution",
      "Managed client communication, requirement alignment reviews, and regular stakeholder progress demos",
      "Directed QA verification cycles and coordinated Google Play & Apple App Store release readiness",
    ],
    challenges: [
      "Synchronizing offline-to-cloud routine tracking reliably alongside scheduled reminder notifications",
      "Keeping Android and iOS UX parity aligned across biometric login and multi-pet profile updates",
    ],
    learning:
      "Strengthened structured milestone estimation and offline-sync QA checklists across consumer mobile apps.",
    deliveryHighlights: [
      "Coordinated end-to-end delivery across design, mobile engineering, and QA squads",
      "Maintained predictable sprint cadence and clear stakeholder delivery governance",
      "Oversaw App Store & Google Play deployment readiness across target devices",
    ],
    stackTags: ["Android & iOS", "Routine Logging", "Push Telemetry", "Biometric Cloud Sync"],
    filterPlatforms: ["android", "ios"],
    androidAvailable: true,
    iosAvailable: true,
    androidStoreUrl: "https://play.google.com/store/apps/details?id=com.app.snappoo",
    iosStoreUrl: "https://apps.apple.com/us/app/snappoo-dog-poop-tracker/id1636629949",
    accentGradient: "from-blue-600/25 via-indigo-600/15 to-purple-600/25",
    screenshots: [
      {
        id: "daisy-1",
        title: "AI Pet Care Assistant",
        caption: "24/7 personalized support for pet health, behavior, nutrition, and daily wellness.",
        imageSrc: "/images/projects/daisy-1.webp",
      },
      {
        id: "daisy-2",
        title: "Personalized Onboarding",
        caption: "Guided pet profile setup welcoming pet parents into Daisy / Snappoo.",
        imageSrc: "/images/projects/daisy-2.webp",
      },
      {
        id: "daisy-3",
        title: "Pet Profile & Chat Hub",
        caption: "Personalized prompt suggestions, pet switcher, and structured care action plans.",
        imageSrc: "/images/projects/daisy-3.webp",
      },
      {
        id: "daisy-4",
        title: "Behavior & Milestone Tracker",
        caption: "Focused behavior tools such as leash reactivity plans and milestone progress.",
        imageSrc: "/images/projects/daisy-4.webp",
      },
      {
        id: "daisy-5",
        title: "All-in-One Care Dashboard",
        caption: "Unified view of nutrition transitions, behavior modules, and pet care prompts.",
        imageSrc: "/images/projects/daisy-5.webp",
      },
    ],
  },
  {
    id: "konga",
    title: "Konga",
    platformTag: "Mobile Commerce",
    category: "E-Commerce · High-Volume Marketplace",
    summary:
      "Nationwide e-commerce marketplace engineered for concurrent buyer traffic, fast product catalog browsing across diverse merchant categories, multi-currency payment checkout flows, and real-time order dispatch tracking.",
    capabilities: [
      "Scalable product catalog with faceted category & instant search suggestions",
      "Secure multi-currency payment checkout integration",
      "Real-time order dispatch telemetry and fulfillment updates",
    ],
    roleTitle: "Mobile Project Manager · Delivery Governance",
    contribution:
      "Aligned multi-squad mobile delivery, release risk governance, and end-to-end store submission discipline.",
    responsibilities: [
      "Coordinated feature delivery roadmaps and cross-team dependencies across mobile engineering and QA",
      "Aligned client stakeholders on release scope, UAT approvals, and production risk mitigation",
      "Managed build validation cadence and cross-platform store release coordination",
    ],
    challenges: [
      "Coordinating checkout, catalog discovery, and real-time order updates across large merchant catalogs",
      "Balancing rapid campaign banners and seasonal release timelines without regressing core shopping flows",
    ],
    learning:
      "Deepened dependency mapping and disciplined UAT gating for high-traffic commerce applications.",
    deliveryHighlights: [
      "Structured multi-team delivery across complex e-commerce storefront and checkout flows",
      "Governed UAT release gates and coordinated multi-device regression readiness",
      "Maintained transparent client communication and predictable sprint execution",
    ],
    stackTags: ["Android & iOS", "High Concurrency", "Secure Checkout", "Delivery Telemetry"],
    filterPlatforms: ["android", "ios"],
    androidAvailable: true,
    iosAvailable: true,
    androidStoreUrl: "https://play.google.com/store/apps/details?id=com.konga.androida&hl=en&gl=US",
    iosStoreUrl: "https://apps.apple.com/us/app/konga/id880918394",
    accentGradient: "from-indigo-600/25 via-blue-600/15 to-cyan-500/25",
    screenshots: [
      {
        id: "konga-1",
        title: "Marketplace Promo Splash",
        caption: "Konga mobile commerce experience — save big and shop smart across Nigeria.",
        imageSrc: "/images/projects/konga-1.webp",
      },
      {
        id: "konga-2",
        title: "Home Discovery & Deals",
        caption: "Live promotions, shopping festival banners, quick categories, and today's deals.",
        imageSrc: "/images/projects/konga-2.webp",
      },
      {
        id: "konga-3",
        title: "Multi-Category Browser",
        caption: "Structured category navigation across electronics, fashion, home, and lifestyle.",
        imageSrc: "/images/projects/konga-3.webp",
      },
      {
        id: "konga-4",
        title: "Smart Search Suggestions",
        caption: "Real-time autocomplete query suggestions paired with instant product cards.",
        imageSrc: "/images/projects/konga-4.webp",
      },
      {
        id: "konga-5",
        title: "Catalog Grid & Cart Flow",
        caption: "Two-column product listings, wishlisting, pricing details, and instant add-to-cart.",
        imageSrc: "/images/projects/konga-5.webp",
      },
    ],
  },
  {
    id: "barbri-study-plan",
    title: "BARBRI Study Plan",
    platformTag: "Legal EdTech Mobile",
    category: "Legal Education · Exam Preparation",
    summary:
      "Specialized study-planning and progress companion for law school graduates preparing for U.S. Bar exams, combining adaptive daily study calendars, downloadable offline video and audio lectures, and structured assignment tracking.",
    capabilities: [
      "Dynamic adaptive calendars adjusting daily assignments automatically",
      "Downloadable offline video and audio-only lectures with resume-state management",
      "Granular topic progress tracking and study plan milestone organization",
    ],
    roleTitle: "Mobile Project Manager · Release & QA Leadership",
    contribution:
      "Directed release readiness, adaptive calendar synchronization checks, and cross-device QA sign-off.",
    responsibilities: [
      "Managed sprint commitments, estimation, and delivery schedules across Android and iOS squads",
      "Coordinated QA regression cycles, issue triage, and stakeholder UAT reviews",
      "Supervised store release governance and post-release stability checks across mobile platforms",
    ],
    challenges: [
      "Validating downloadable audio/video playback and resume state reliability across intermittent connectivity",
      "Ensuring dynamic study schedule recalculations stayed predictable during content updates",
    ],
    learning:
      "Refined regression test matrices for offline-heavy EdTech workflows and learner progress persistence.",
    deliveryHighlights: [
      "Disciplined delivery execution across offline media and adaptive study plan modules",
      "Close QA and UAT coordination ensuring reliable multi-device playback behavior",
      "Consistent stakeholder reporting across milestone releases",
    ],
    stackTags: ["Android & iOS", "Adaptive Calendars", "Offline Media", "EdTech Architecture"],
    filterPlatforms: ["android", "ios"],
    androidAvailable: true,
    iosAvailable: true,
    androidStoreUrl: "https://play.google.com/store/apps/details?id=com.barbri.studyplan&hl=en_IN&gl=US",
    iosStoreUrl: "https://apps.apple.com/us/app/barbri/id1594886450",
    accentGradient: "from-sky-500/25 via-indigo-600/15 to-violet-600/25",
    screenshots: [
      {
        id: "barbri-1",
        title: "Mobile Exam Companion",
        caption: "On-the-go U.S. Bar exam preparation designed for law school graduates.",
        imageSrc: "/images/projects/barbri-1.webp",
      },
      {
        id: "barbri-2",
        title: "Interactive Video Player",
        caption: "Guided legal lecture playback with closed captions, navigation controls, and progress tools.",
        imageSrc: "/images/projects/barbri-2.webp",
      },
      {
        id: "barbri-3",
        title: "Lectures on the Go",
        caption: "Early Start overview lectures with sidebar module progress and note access.",
        imageSrc: "/images/projects/barbri-3.webp",
      },
      {
        id: "barbri-4",
        title: "Offline Media & Handouts",
        caption: "Downloadable video and audio-only lectures paired with accessible PDF handouts.",
        imageSrc: "/images/projects/barbri-4.webp",
      },
      {
        id: "barbri-5",
        title: "Personal Study Plan Assignments",
        caption: "Organized MBE Immersion coursework schedule tracking duration and active progress.",
        imageSrc: "/images/projects/barbri-5.webp",
      },
    ],
  },
  {
    id: "ai-gill",
    title: "AI Gill",
    platformTag: "AI Mental Wellness",
    category: "AI Technology / Mental Wellness",
    summary:
      "AI Gill is an AI-powered anxiety support application designed to help people understand anxiety, explore their thoughts and sensations, and access structured educational and practical support through conversational AI, guided practices and learning resources.",
    capabilities: [
      "AI-powered conversational support",
      "Text and voice chat",
      "Guided practices and visualisations",
      "Anxiety education and learning library",
      "Structured Understand, Apply and Expand learning journey",
      "Educational animations & interoception practice",
    ],
    roleTitle: "Mobile Project Manager · AI Product Delivery",
    contribution:
      "Shaped multi-modal sprint coordination linking conversational AI flows, audio/video learning modules, and mobile release gates.",
    responsibilities: [
      "Led sprint execution and delivery coordination across mobile engineering, UX, and QA teams",
      "Facilitated requirement alignment for conversational AI workflows, media library modules, and guided exercises",
      "Managed cross-platform testing cycles and coordinated Google Play & App Store deployments",
    ],
    challenges: [
      "Structuring text and voice AI guidance smoothly alongside curated anxiety learning pathways",
      "Coordinating gentle animation pacing and accessibility verification across wellness practices",
    ],
    learning:
      "Gained hands-on delivery discipline for AI-powered mobile products balancing empathetic UX with predictable iteration.",
    deliveryHighlights: [
      "Coordinated multi-modal product delivery spanning conversational chat, audio/video learning, and guided practices",
      "Maintained high clarity between stakeholder feedback, iteration velocity, and store release gates",
      "Delivered aligned Android and iOS experiences with smooth cross-device QA sign-off",
    ],
    stackTags: ["Android & iOS", "Conversational AI", "Text & Voice Chat", "Guided Practices"],
    filterPlatforms: ["android", "ios"],
    androidAvailable: true,
    iosAvailable: true,
    androidStoreUrl: "https://play.google.com/store/apps/details?id=com.ai_gill_chat&hl=en_IN",
    iosStoreUrl: "https://apps.apple.com/br/app/ai-gill/id6753942285?l=en-GB",
    accentGradient: "from-purple-600/25 via-indigo-600/15 to-cyan-500/25",
    screenshots: [
      {
        id: "gill-1",
        title: "AI Chat Experience",
        caption: "Compassionate AI conversational support with quick wellness prompts anytime, anywhere.",
        imageSrc: "/images/projects/gill-1.webp",
      },
      {
        id: "gill-2",
        title: "Talk it Through & Library",
        caption: "Text and voice chat alongside an organized anxiety education content library.",
        imageSrc: "/images/projects/gill-2.webp",
      },
      {
        id: "gill-3",
        title: "Structured Learning Journey",
        caption: "Expert-led educational lessons helping users understand anxiety and apply daily tools.",
        imageSrc: "/images/projects/gill-3.webp",
      },
      {
        id: "gill-4",
        title: "Guided Practices & Visualisations",
        caption: "Breathwork guidance, visualisations, interoception practice, and educational animations.",
        imageSrc: "/images/projects/gill-4.webp",
      },
    ],
  },
];
