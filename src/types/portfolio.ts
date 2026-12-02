export type Locale = "en" | "hi" | "gu";

export type Theme = "dark" | "light";

export interface NavItem {
  id: string;
  href: string;
  label: string;
}

export interface HighlightMetric {
  id: string;
  target: number;
  rangeStart?: number;
  prefix?: string;
  suffix: string;
  label: string;
  detail: string;
  accent: "blue" | "purple" | "indigo" | "cyan" | "violet";
}

export interface ExpertiseCategory {
  id: "mobile" | "cloud" | "delivery" | "leadership";
  title: string;
  tagline: string;
  description: string;
  skills: string[];
  accentGradient: string;
}

export interface FeaturedProject {
  id: string;
  title: string;
  platformTag: string;
  category: string;
  summary: string;
  placeholderNote: string;
  stackTags: string[];
  mockupVariant: "commerce" | "marketplace" | "news" | "education";
  gradient: string;
}

export interface CareerEntry {
  id: string;
  period: string;
  role: string;
  organization: string;
  summary: string;
  tags: string[];
  isPlaceholder?: boolean;
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  year: string;
  badgeType: "award" | "certificate" | "leadership";
  description: string;
  isPlaceholder?: boolean;
}

export interface CreativeCardItem {
  id: string;
  title: string;
  tag: string;
  description: string;
  accentGradient: string;
  borderGlow: string;
  iconKey: "kidspro" | "magic-bag" | "corporate" | "youtube" | "music";
}

export interface LifestyleItem {
  id: "travel" | "driving" | "riding" | "cooking" | "dancing" | "swimming" | "photography";
  title: string;
  subtitle: string;
  gradient: string;
  imageHint: string;
}

export interface SocialProfileConfig {
  id: "instagram" | "youtube" | "linkedin" | "facebook";
  name: string;
  handle: string;
  url: string | null;
  tagline: string;
  accent: string;
}

export interface SiteTranslations {
  localeName: string;
  nav: {
    items: NavItem[];
    connectCta: string;
    themeToLight: string;
    themeToDark: string;
    menuOpen: string;
    menuClose: string;
    languageLabel: string;
  };
  hero: {
    badge: string;
    name: string;
    role: string;
    experienceLine: string;
    description: string;
    ctaJourney: string;
    ctaProjects: string;
    ctaConnect: string;
    scrollLabel: string;
    portraitTitle: string;
    portraitSubtitle: string;
    portraitHint: string;
    floatingRoleTag: string;
    floatingFocusTag: string;
  };
  highlights: {
    eyebrow: string;
    heading: string;
    subheading: string;
    items: HighlightMetric[];
  };
  intro: {
    eyebrow: string;
    heading: string;
    body: string;
    pillars: { title: string; subtitle: string }[];
    photoTitle: string;
    photoSubtitle: string;
    photoHint: string;
    careerCta: string;
    skillsTags: string[];
  };
  expertise: {
    eyebrow: string;
    heading: string;
    subheading: string;
    categories: ExpertiseCategory[];
  };
  projects: {
    eyebrow: string;
    heading: string;
    subheading: string;
    viewCaseStudy: string;
    mockupBadge: string;
    modalTitleSuffix: string;
    modalNotice: string;
    modalClose: string;
    items: FeaturedProject[];
  };
  career: {
    eyebrow: string;
    heading: string;
    subheading: string;
    editableBadge: string;
    verifiedBadge: string;
  };
  certifications: {
    eyebrow: string;
    heading: string;
    subheading: string;
    editableBadge: string;
    verifiedBadge: string;
  };
  creativeWorld: {
    eyebrow: string;
    heading: string;
    subheading: string;
    exploreLabel: string;
    items: CreativeCardItem[];
  };
  lifeBeyond: {
    eyebrow: string;
    heading: string;
    subheading: string;
    photoSlotLabel: string;
    items: LifestyleItem[];
  };
  social: {
    eyebrow: string;
    heading: string;
    subheading: string;
    visitLabel: string;
    pendingLabel: string;
    pendingNotice: string;
  };
  connect: {
    eyebrow: string;
    heading: string;
    subheading: string;
    emailCta: string;
    topLink: string;
    copyright: string;
  };
}
