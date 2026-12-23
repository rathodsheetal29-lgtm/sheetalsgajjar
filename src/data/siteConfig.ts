import type { CareerEntry, CertificationEntry, SocialProfileConfig } from "@/types/portfolio";

/**
 * Centralized editable assets & profile config for Sheetal Gajjar's portfolio.
 * Replace local image paths (stored in /public/images/) or profile URLs here without touching components.
 */
export const SITE_ASSETS = {
  // Place image files in D:\Sheetal-Personal-Website\public\images\ and set paths like "/images/portrait.jpg"
  heroPortraitSrc: "/images/sheetal-hero-portrait.jpg" as string | null,
  aboutPortraitSrc: "/images/sheetal-about-portrait.webp" as string | null,
  suratCitySrc: "/images/cities/surat-tapi-riverfront.webp",
  ahmedabadCitySrc: "/images/cities/ahmedabad-sabarmati-riverfront.webp",
  // Verified PDF path in /public/resume/
  resumePdfSrc: "/resume/Sheetal-Gajjar-Resume.pdf" as string | null,
};

export const CAREER_TIMELINE_ENTRIES: CareerEntry[] = [
  {
    id: "albiorix-mobile-pm",
    period: "2019 – Present",
    role: "Mobile Project Manager & Team Lead",
    organization: "Albiorix Technology Pvt. Ltd.",
    location: "Ahmedabad, India",
    experienceHighlights: [
      "13+ years in IT",
      "3.6+ years in Project / Delivery Management",
    ],
    summary:
      "Leading end-to-end delivery of 100+ mobile applications across Android, iOS, Flutter, and React Native, managing 15–20 concurrent client projects and 15+ cross-functional team members.",
    responsibilities: [
      "Mobile application delivery",
      "Cross-functional team leadership",
      "Client communication",
      "Requirement gathering",
      "Project planning and estimation",
      "Sprint management",
      "Release coordination",
      "App Store and Google Play deployment",
      "Delivery management",
    ],
    tags: ["Mobile Delivery", "Agile & Scrum", "App Store & Play Store", "Client Governance"],
    isPlaceholder: false,
  },
  {
    id: "cears-senior-eng",
    period: "Oct 2017 – Jul 2019",
    role: "Senior Software Engineer",
    organization: "Cears Infotech",
    location: "Surat, Gujarat",
    summary:
      "Developed and maintained Android applications for client engagements while partnering with design and product teams to improve functionality, code quality, and performance.",
    responsibilities: [
      "Android application development & maintenance",
      "Cross-team product and design collaboration",
      "Code reviews and application performance optimization",
    ],
    tags: ["Senior Android Developer", "Code Reviews", "Optimization"],
    isPlaceholder: false,
  },
  {
    id: "black-bean-senior-eng",
    period: "Oct 2016 – Aug 2017",
    role: "Senior Software Engineer",
    organization: "My Black Bean Engagement",
    location: "Pune, Maharashtra",
    summary:
      "Planned and built client Android applications with a strong focus on UI/UX quality, stability, and engineering performance standards.",
    responsibilities: [
      "End-to-end Android feature planning & development",
      "UI/UX refinement and stability enhancements",
    ],
    tags: ["Senior Android Developer", "UI/UX Polish", "Stability"],
    isPlaceholder: false,
  },
  {
    id: "newtech-software-eng",
    period: "Dec 2013 – Oct 2016",
    role: "Software Engineer",
    organization: "Newtech Infosol",
    location: "Surat, Gujarat",
    summary:
      "Developed Android applications from requirement analysis through production deployment following sound software engineering practices.",
    responsibilities: [
      "Full-cycle Android app development",
      "Requirement analysis to production release",
    ],
    tags: ["Android Developer", "Software Engineering"],
    isPlaceholder: false,
  },
];

export const CERTIFICATIONS_LIST: CertificationEntry[] = [
  {
    id: "top-performer-3x",
    title: "3× Top Performer Recognition",
    issuer: "Delivery & Leadership Excellence",
    year: "Multiple Cycles",
    badgeType: "award",
    description:
      "Recognized three times for high-impact mobile delivery execution, client trust, and cross-functional team leadership.",
    isPlaceholder: false,
  },
];

export const SOCIAL_PROFILES: SocialProfileConfig[] = [
  {
    id: "instagram",
    name: "Instagram",
    handle: "@sheetal1229",
    url: "https://www.instagram.com/sheetal1229",
    tagline: "Personal reels, travel snapshots, lifestyle & creative storytelling",
    accent: "from-pink-500/25 via-purple-500/20 to-amber-500/20",
  },
  {
    id: "youtube",
    name: "YouTube",
    handle: "@sheetalsrathodgajjar518",
    url: "https://www.youtube.com/@sheetalsrathodgajjar518",
    tagline: "Original music videos, lifestyle Shorts, creative reels & digital storytelling",
    accent: "from-rose-600/25 via-red-500/20 to-purple-600/20",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    handle: "sheetal-rathod-4181a76a",
    url: "https://www.linkedin.com/in/sheetal-rathod-4181a76a/",
    tagline: "Mobile Project Management, delivery leadership & tech collaboration insights",
    accent: "from-blue-600/25 via-sky-500/20 to-indigo-600/20",
  },
];
