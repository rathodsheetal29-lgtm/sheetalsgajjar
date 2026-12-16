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
};

export const CAREER_TIMELINE_ENTRIES: CareerEntry[] = [
  {
    id: "albiorix-mobile-pm",
    period: "Current Position",
    role: "Mobile Project Manager",
    organization: "Albiorix Technology Pvt. Ltd.",
    location: "Ahmedabad, India",
    experienceHighlights: [
      "13+ years in IT",
      "3.6+ years in Project / Delivery Management",
    ],
    summary:
      "Leading end-to-end mobile application delivery, cross-functional engineering squads, and client partnerships across Android, iOS, and cross-platform engagements.",
    // Editable responsibilities list — update or reorder items here as needed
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
    id: "prior-role-placeholder-1",
    period: "[Editable Employment Dates]",
    role: "[Editable Prior Role Title]",
    organization: "[Editable Company Name]",
    location: "[Editable City / Location]",
    summary:
      "Editable placeholder for prior career milestone—replace with verified company name, job title, employment dates, and responsibilities in src/data/siteConfig.ts.",
    responsibilities: [
      "[Editable key responsibility or technical achievement]",
      "[Editable team or client collaboration milestone]",
      "[Editable mobile / software engineering contribution]",
    ],
    tags: ["Editable Placeholder", "Prior Experience"],
    isPlaceholder: true,
  },
  {
    id: "prior-role-placeholder-2",
    period: "[Editable Employment Dates]",
    role: "[Editable Earlier Engineering Role Title]",
    organization: "[Editable Company Name]",
    location: "[Editable City / Location]",
    summary:
      "Editable placeholder for earlier IT experience across the 13+ year journey—kept intentionally unfabricated until verified employment history is supplied.",
    responsibilities: [
      "[Editable early software engineering focus]",
      "[Editable platform or domain contribution]",
    ],
    tags: ["Editable Placeholder", "13+ Yrs IT Foundation"],
    isPlaceholder: true,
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
  {
    id: "cert-placeholder-1",
    title: "[Editable Project Management / Agile Certification]",
    issuer: "[Editable Certifying Body · e.g. PMI / Scrum Alliance]",
    year: "[Year]",
    badgeType: "certificate",
    description:
      "Replaceable credential card ready for verified certification name, issuing organization, and credential ID in src/data/siteConfig.ts.",
    isPlaceholder: true,
  },
  {
    id: "cert-placeholder-2",
    title: "[Editable Cloud / Technical Leadership Credential]",
    issuer: "[Editable Platform / Institution]",
    year: "[Year]",
    badgeType: "leadership",
    description:
      "Replaceable recognition or certification slot ready for verified details without inventing unconfirmed credentials.",
    isPlaceholder: true,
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
    tagline: "Technical Project Management, mobile delivery & leadership insights",
    accent: "from-blue-600/25 via-sky-500/20 to-indigo-600/20",
  },
  {
    id: "facebook",
    name: "Facebook",
    handle: "Sheetal Gajjar",
    url: null, // Paste supplied Facebook URL here
    tagline: "Community updates, creative projects & personal milestones",
    accent: "from-indigo-600/25 via-blue-600/20 to-violet-600/20",
  },
];
