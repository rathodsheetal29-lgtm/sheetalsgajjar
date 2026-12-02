import type { CareerEntry, CertificationEntry, SocialProfileConfig } from "@/types/portfolio";

/**
 * Centralized editable assets & profile config for Sheetal Gajjar's portfolio.
 * Replace local image paths (stored in /public/images/) or profile URLs here without touching components.
 */
export const SITE_ASSETS = {
  // Place image files in D:\Sheetal-Personal-Website\public\images\ and set paths like "/images/portrait.jpg"
  heroPortraitSrc: null as string | null,
  aboutPortraitSrc: null as string | null,
};

export const CAREER_TIMELINE_ENTRIES: CareerEntry[] = [
  {
    id: "tpm-mobile-delivery",
    period: "Current Focus · 12+ Years Mobile Leadership",
    role: "Technical Project Manager – Mobile Delivery",
    organization: "Mobile & Cross-Platform Engineering Teams",
    summary:
      "Leading Android, iOS, and Cross-Platform delivery across concurrent client engagements while aligning engineering execution, product goals, and stakeholder expectations.",
    tags: ["Android & iOS", "Cross-Platform", "15–20 Concurrent Projects", "15+ Team Members"],
    isPlaceholder: false,
  },
  {
    id: "milestone-editable-2",
    period: "[Editable Period Placeholder]",
    role: "[Editable Prior Leadership / Technical Role]",
    organization: "[Editable Organization / Company Name]",
    summary:
      "Editable timeline slot ready for verified career history details—update role title, organization, timeframe, and key responsibilities in src/data/siteConfig.ts.",
    tags: ["Editable Entry", "Mobile Engineering", "Team Mentorship"],
    isPlaceholder: true,
  },
  {
    id: "milestone-editable-3",
    period: "[Editable Period Placeholder]",
    role: "[Editable Engineering Foundation Role]",
    organization: "[Editable Organization / Company Name]",
    summary:
      "Editable timeline slot representing the early engineering years across the 13+ years IT journey—ready for exact resume details without fabricating work history.",
    tags: ["Editable Entry", "Software Foundation", "13+ Yrs IT"],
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
    handle: "@sheetal-gajjar-placeholder",
    url: null, // Paste supplied Instagram URL here
    tagline: "Creative snapshots, travel moments, lifestyle & behind-the-scenes",
    accent: "from-pink-500/25 via-purple-500/20 to-amber-500/20",
  },
  {
    id: "youtube",
    name: "YouTube",
    handle: "Sheetal Gajjar Channel",
    url: null, // Paste supplied YouTube URL here
    tagline: "Corporate Unfiltered, storytelling, music & digital content creation",
    accent: "from-rose-600/25 via-red-500/20 to-purple-600/20",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    handle: "Sheetal Gajjar",
    url: null, // Paste supplied LinkedIn URL here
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
