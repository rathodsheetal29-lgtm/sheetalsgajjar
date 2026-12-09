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

export type ExpertiseCategoryId = "mobile" | "cloud" | "delivery" | "ai";

export type SkillIconKey =
  | "flutter"
  | "react-native"
  | "native-android"
  | "native-ios"
  | "kotlin"
  | "java"
  | "jetpack-compose"
  | "kmm"
  | "swift"
  | "objective-c"
  | "aws"
  | "azure"
  | "firebase"
  | "rest-apis"
  | "cicd"
  | "agile"
  | "scrum"
  | "jira"
  | "team-leadership"
  | "client-management"
  | "project-management"
  | "delivery-management"
  | "generative-ai"
  | "prompt-engineering"
  | "ai-tools"
  | "creative-experiments";

export interface ExpertiseSkillItem {
  id: SkillIconKey;
  name: string;
  focusTag: string;
}

export interface ExpertisePillar {
  id: ExpertiseCategoryId;
  label: string;
  value: string;
  detail: string;
}

export interface ExpertiseCategory {
  id: ExpertiseCategoryId;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  overviewHighlight: string;
  skills: ExpertiseSkillItem[];
  accentGradient: string;
  accentColor: "blue" | "cyan" | "purple" | "violet";
}

export type ProjectFilterId = "all" | "android" | "ios" | "flutter" | "react-native";

export type ProjectPlatformTag = Exclude<ProjectFilterId, "all">;

export interface ProjectScreenshotItem {
  id: string;
  title: string;
  caption: string;
  imageSrc: string;
}

export interface PortfolioProjectItem {
  id: string;
  title: string;
  platformTag: string;
  category: string;
  summary: string;
  capabilities: string[];
  roleTitle: string;
  responsibilities: string[];
  deliveryHighlights: string[];
  stackTags: string[];
  filterPlatforms: ProjectPlatformTag[];
  androidAvailable: boolean;
  iosAvailable: boolean;
  androidStoreUrl: string | null;
  iosStoreUrl: string | null;
  accentGradient: string;
  screenshots: ProjectScreenshotItem[];
}

export interface CareerEntry {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  experienceHighlights?: string[];
  summary: string;
  responsibilities?: string[];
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

export interface AchievementCounterItem {
  id: string;
  target: number;
  rangeStart?: number;
  suffix: string;
  label: string;
  detail: string;
  accent: "blue" | "cyan" | "purple" | "amber";
}

export interface PortfolioCertificationItem {
  id: string;
  category: "professional" | "ai-tech";
  title: string;
  issuer: string | null;
  issueDate: string | null;
  credentialId: string | null;
  certificateImageSrc: string | null;
  focusSummary: string;
  badgeVariant: "scrum" | "pm" | "ai-databricks" | "ai-gen" | "prompt" | "ai-workshop";
}

export interface SpecialMomentPhoto {
  id: string;
  title: string;
  occasion: string;
  caption: string;
  imageSrc: string;
  alt: string;
  width: number;
  height: number;
}

export type CreativeVentureId =
  | "kidspro"
  | "rishi-magic-bag"
  | "content-creation"
  | "music-songwriting"
  | "ai-experiments"
  | "visual-production"
  | "lifestyle-adventures";

export interface CreativeMediaVideo {
  id: string;
  title: string;
  subtitle: string;
  youtubeUrl: string;
  thumbnailUrl: string;
  tag: string;
}

export interface CreativeExternalLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  platform: "youtube" | "instagram" | "website" | "email";
}

export interface CreativeCharacterProfile {
  id: "rishi" | "mom" | "magic-bag";
  name: string;
  role: string;
  description: string;
  badgeGradient: string;
}

export interface CreativePassionItem {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  gradient: string;
  iconKey:
    | "cooking"
    | "dancing"
    | "photography"
    | "editing"
    | "travel"
    | "driving"
    | "reels";
  mediaUrl?: string | null;
  mediaLabel?: string;
}

export interface CreativeVentureItem {
  id: CreativeVentureId;
  shortTitle: string;
  title: string;
  categoryLabel: string;
  tagline: string;
  headline: string;
  description: string;
  accentGradient: string;
  pillGradient: string;
  borderGlow: string;
  badgeTextClass: string;
  iconKey: CreativeVentureId;
  highlights: string[];
  pillars?: { title: string; detail: string }[];
  externalLinks?: CreativeExternalLink[];
  videos?: CreativeMediaVideo[];
  characters?: CreativeCharacterProfile[];
  passions?: CreativePassionItem[];
  ctaJumpTo?: CreativeVentureId;
  ctaJumpLabel?: string;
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

export interface CorporateUnfilteredReelSlot {
  id: string;
  title: string;
  topicTag: string;
  description: string;
  thumbnailSrc: string | null;
  reelUrl: string | null;
  isPlaceholder?: boolean;
}

export interface CorporateUnfilteredConfig {
  eyebrow: string;
  title: string;
  tagline: string;
  handle: string;
  instagramUrl: string;
  description: string;
  themes: string[];
  reelSlots: CorporateUnfilteredReelSlot[];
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

export interface AboutInteractiveHighlight {
  id: string;
  label: string;
  value: string;
  detail: string;
}

export interface AboutJourneyNode {
  step: string;
  title: string;
  detail: string;
}

export interface PersonalityCard {
  id: "professional" | "creative";
  badge: string;
  title: string;
  description: string;
  traits: string[];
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
    paragraphs: string[];
    routeOrigin: string;
    routeOriginLabel: string;
    routeDestination: string;
    routeDestinationLabel: string;
    routeCaption: string;
    interactiveHighlights: AboutInteractiveHighlight[];
    journeyTitle: string;
    journeyNodes: AboutJourneyNode[];
    personalityTitle: string;
    personalityCards: PersonalityCard[];
    photoTitle: string;
    photoSubtitle: string;
    photoHint: string;
    careerCta: string;
  };
  expertise: {
    eyebrow: string;
    heading: string;
    subheading: string;
    allTabLabel: string;
    allTabTagline: string;
    overviewLabel: string;
    overviewHeading: string;
    overviewSummary: string;
    overviewPillars: ExpertisePillar[];
    focusLabel: string;
    selectedSkillHint: string;
    categories: ExpertiseCategory[];
  };
  projects: {
    eyebrow: string;
    heading: string;
    subheading: string;
    viewCaseStudy: string;
    modalTitleSuffix: string;
    modalClose: string;
    filters: { id: ProjectFilterId; label: string }[];
    availabilityLabel: string;
    capabilitiesHeading: string;
    technologiesLabel: string;
    roleHeading: string;
    highlightsHeading: string;
    storesHeading: string;
    storePendingNote: string;
    openPlayStoreLabel: string;
    openAppStoreLabel: string;
    prevScreenLabel: string;
    nextScreenLabel: string;
    screensCountLabel: string;
    emptyFilterTitle: string;
    emptyFilterMessage: string;
    resetFilterLabel: string;
  };
  career: {
    eyebrow: string;
    headingPrefix: string;
    headingHighlight: string;
    subheading: string;
    startJourneyLabel: string;
    nextChapterLabel: string;
    previousChapterLabel: string;
    showFullJourneyLabel: string;
    backToChaptersLabel: string;
    replayJourneyLabel: string;
    currentChapterLabel: string;
    fullJourneyHeading: string;
    fullJourneySubheading: string;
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
    allTabLabel: string;
    exploreCta: string;
    backToWorldLabel: string;
    watchVideoLabel: string;
    editableMediaNote: string;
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
