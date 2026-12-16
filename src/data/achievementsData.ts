import type {
  AchievementCounterItem,
  PortfolioCertificationItem,
  SpecialMomentPhoto,
} from "@/types/portfolio";

/**
 * Editable single source of truth for Phase 8:
 * - Career Achievement Counters
 * - Professional & AI/Tech Certifications (with certificate upload / static image slots)
 * - Moments That Made My Journey Special (verified original photographs)
 *
 * To attach saved certificate images permanently:
 * Drop files into D:\Sheetal-Personal-Website\public\images\certificates\ and set
 * `certificateImageSrc: "/images/certificates/your-file.webp"`, plus optional `issuer`,
 * `issueDate`, and `credentialId`.
 */
export const ACHIEVEMENT_COUNTERS: AchievementCounterItem[] = [
  {
    id: "apps-delivered",
    target: 100,
    suffix: "+",
    label: "Mobile Applications Delivered",
    detail: "Across Android, iOS & cross-platform product releases",
    accent: "blue",
  },
  {
    id: "concurrent-projects",
    rangeStart: 15,
    target: 20,
    suffix: "",
    label: "Concurrent Client Projects Managed",
    detail: "Parallel planning, sprint governance & client alignment",
    accent: "cyan",
  },
  {
    id: "team-led",
    target: 15,
    suffix: "+",
    label: "Cross-functional Team Members Led",
    detail: "Mobile engineers, UI/UX designers & QA specialists",
    accent: "purple",
  },
  {
    id: "top-performer",
    target: 3,
    suffix: "×",
    label: "Top Performer Recognition",
    detail: "Honored across multiple delivery & leadership cycles",
    accent: "amber",
  },
];

export const PROFESSIONAL_CERTIFICATIONS: PortfolioCertificationItem[] = [
  {
    id: "csm",
    category: "professional",
    title: "Certified Scrum Master (CSM)",
    issuer: null,
    issueDate: null,
    credentialId: null,
    certificateImageSrc: null,
    focusSummary: "Agile frameworks, scrum ceremonies, sprint delivery & servant leadership.",
    badgeVariant: "scrum",
  },
  {
    id: "pm-certification",
    category: "professional",
    title: "Project Management Certification",
    issuer: null,
    issueDate: null,
    credentialId: null,
    certificateImageSrc: null,
    focusSummary: "Scope planning, risk governance, stakeholder communication & execution control.",
    badgeVariant: "pm",
  },
  {
    id: "scrum-basic",
    category: "professional",
    title: "Scrum Master (Basic)",
    issuer: null,
    issueDate: null,
    credentialId: null,
    certificateImageSrc: null,
    focusSummary: "Core scrum roles, empirical iteration rhythms & cross-team coordination.",
    badgeVariant: "scrum",
  },
];

export const AI_TECH_CERTIFICATIONS: PortfolioCertificationItem[] = [
  {
    id: "databricks-genai",
    category: "ai-tech",
    title: "Databricks Generative AI Fundamentals",
    issuer: null,
    issueDate: null,
    credentialId: null,
    certificateImageSrc: null,
    focusSummary: "Foundational concepts spanning LLMs, generative workflows & practical AI evaluation.",
    badgeVariant: "ai-databricks",
  },
  {
    id: "genai-fundamentals",
    category: "ai-tech",
    title: "Generative AI Fundamentals",
    issuer: null,
    issueDate: null,
    credentialId: null,
    certificateImageSrc: null,
    focusSummary: "Core generative model capabilities, responsible use cases & applied ideation.",
    badgeVariant: "ai-gen",
  },
  {
    id: "intro-prompt-eng",
    category: "ai-tech",
    title: "Introduction to Prompt Engineering",
    issuer: null,
    issueDate: null,
    credentialId: null,
    certificateImageSrc: null,
    focusSummary: "Structured prompting patterns, role framing & iterative output refinement.",
    badgeVariant: "prompt",
  },
  {
    id: "be10x-ai-tools",
    category: "ai-tech",
    title: "AI Tools Workshop – Be10x",
    issuer: null,
    issueDate: null,
    credentialId: null,
    certificateImageSrc: null,
    focusSummary: "Hands-on AI productivity workflows across analysis, content & creative tasks.",
    badgeVariant: "ai-workshop",
  },
];

export const SPECIAL_MOMENTS_PHOTOS: SpecialMomentPhoto[] = [
  {
    id: "albiorix-award-recognition",
    title: "Award Recognition Moment",
    occasion: "Professional Recognition · Emergence '22",
    caption:
      "Receiving recognition on stage at Albiorix Technology Pvt. Ltd. for ownership and delivery leadership.",
    imageSrc: "/images/moments/albiorix-award-recognition.jpg",
    alt: "Sheetal Gajjar receiving an award trophy on stage alongside leadership at Albiorix Technology Pvt. Ltd.",
    width: 1024,
    height: 682,
  },
  {
    id: "albiorix-4th-anniversary-motorcycle",
    title: "4th Anniversary Celebration & Milestone",
    occasion: "Team Celebration · Albiorix Technology",
    caption:
      "Celebrating four years of shared team growth and a memorable motorcycle handover moment.",
    imageSrc: "/images/moments/albiorix-4th-anniversary-motorcycle.jpg",
    alt: "Sheetal Gajjar during the Albiorix Technology 4th Anniversary celebration beside a matte black motorcycle handover moment.",
    width: 1024,
    height: 682,
  },
  {
    id: "flutter-conf-india-community",
    title: "Flutter Conf India Community Moment",
    occasion: "Mobile Tech Community · FCI Conference",
    caption:
      "Connecting with fellow mobile engineers and speakers while championing cross-platform craft.",
    imageSrc: "/images/sheetal-hero-portrait.jpg",
    alt: "Sheetal Gajjar smiling alongside Dash mascots at Flutter Conf India (FCI).",
    width: 768,
    height: 1024,
  },
];
