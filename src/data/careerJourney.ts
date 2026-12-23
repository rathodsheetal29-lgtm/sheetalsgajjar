import type { LandmarkVariant } from "@/components/CityLandmarks";

export interface CareerFocusTile {
  label: string;
  iconKey: "smartphone" | "code" | "layers" | "cpu" | "users" | "briefcase";
}

export interface CareerMilestone {
  id: string;
  stepNumber: number;
  year: string;
  city: string;
  location: string;
  designationPrefix: string;
  designationHighlight: string;
  company?: string;
  description: string;
  avatarSrc: string;
  avatarAlt: string;
  backdropStyle: "transparent" | "light" | "dark";
  landmarkVariant: LandmarkVariant;
  focusTiles: CareerFocusTile[];
  accentColor: "cyan" | "blue" | "indigo" | "purple" | "gold";
  isCurrentChapter?: boolean;
  badgeLabel?: string;
}

/**
 * Editable Career Journey Milestones for Sheetal Gajjar.
 * Mapped directly to the uploaded assets in /public/images/.
 */
export const CAREER_MILESTONES: CareerMilestone[] = [
  {
    id: "milestone-2013",
    stepNumber: 1,
    year: "2013",
    city: "Surat",
    location: "Surat, Gujarat",
    designationPrefix: "Android",
    designationHighlight: "Developer",
    company: "Newtech Infosol · Dec 2013 – Oct 2016",
    description: "Started my professional IT journey as an Android Developer.",
    avatarSrc: "/images/Sheetal_2013_Surat_Android_Developer.webp",
    avatarAlt: "Sheetal Gajjar in 2013 – Surat, Gujarat – Android Developer",
    backdropStyle: "light",
    landmarkVariant: "surat-bridge",
    accentColor: "cyan",
    focusTiles: [
      { label: "Android", iconKey: "smartphone" },
      { label: "App Code", iconKey: "code" },
      { label: "Foundation", iconKey: "layers" },
    ],
  },
  {
    id: "milestone-2016",
    stepNumber: 2,
    year: "2016",
    city: "Pune",
    location: "Pune, Maharashtra",
    designationPrefix: "Senior Android",
    designationHighlight: "Developer",
    company: "My Black Bean Engagement · Oct 2016 – Aug 2017",
    description: "Progressed into a Senior Android Developer role and continued growing technically.",
    avatarSrc: "/images/Sheetal_2016_Pune_Senior_Android_Developer_v2.webp",
    avatarAlt: "Sheetal Gajjar in 2016 – Pune, Maharashtra – Senior Android Developer",
    backdropStyle: "transparent",
    landmarkVariant: "pune-fort",
    accentColor: "blue",
    focusTiles: [
      { label: "Senior Android", iconKey: "smartphone" },
      { label: "Architecture", iconKey: "cpu" },
      { label: "Engineering", iconKey: "code" },
    ],
  },
  {
    id: "milestone-2017",
    stepNumber: 3,
    year: "2017",
    city: "Surat",
    location: "Surat, Gujarat",
    designationPrefix: "Senior Android",
    designationHighlight: "Developer",
    company: "Cears Infotech · Oct 2017 – Jul 2019",
    description: "Continued my journey as a Senior Android Developer in Surat.",
    avatarSrc: "/images/Sheetal_2017_Surat_Character_Only.webp",
    avatarAlt: "Sheetal Gajjar in 2017 – Surat, Gujarat – Senior Android Developer",
    backdropStyle: "transparent",
    landmarkVariant: "surat-hub",
    accentColor: "indigo",
    focusTiles: [
      { label: "Mobile Apps", iconKey: "smartphone" },
      { label: "Ownership", iconKey: "layers" },
      { label: "Technical Growth", iconKey: "cpu" },
    ],
  },
  {
    id: "milestone-2019",
    stepNumber: 4,
    year: "2019",
    city: "Ahmedabad",
    location: "Ahmedabad, Gujarat",
    designationPrefix: "Team Lead –",
    designationHighlight: "App Developer",
    company: "Albiorix Technology Pvt. Ltd. · 2019 – Present",
    description:
      "Stepped into technical leadership and application development team management.",
    avatarSrc: "/images/Sheetal_2019_Ahmedabad_Team_Lead_Award.webp",
    avatarAlt: "Sheetal Gajjar in 2019 – Ahmedabad, Gujarat – Team Lead – App Developer",
    backdropStyle: "dark",
    landmarkVariant: "ahmedabad-riverfront",
    accentColor: "purple",
    focusTiles: [
      { label: "Team Lead", iconKey: "users" },
      { label: "App Delivery", iconKey: "smartphone" },
      { label: "Mentoring", iconKey: "layers" },
    ],
  },
  {
    id: "milestone-2023",
    stepNumber: 5,
    year: "2023",
    city: "Ahmedabad",
    location: "Ahmedabad, Gujarat",
    designationPrefix: "Mobile Project",
    designationHighlight: "Manager",
    company: "Albiorix Technology Pvt. Ltd.",
    description:
      "Progressed into mobile project management, delivery coordination and cross-functional team leadership.",
    avatarSrc: "/images/Sheetal_2023_Ahmedabad_Mobile_Project_Manager.webp",
    avatarAlt: "Sheetal Gajjar in 2023 – Ahmedabad, Gujarat – Mobile Project Manager",
    backdropStyle: "transparent",
    landmarkVariant: "ahmedabad-skyline",
    accentColor: "gold",
    focusTiles: [
      { label: "Project Delivery", iconKey: "briefcase" },
      { label: "Team Leadership", iconKey: "users" },
      { label: "Mobile Strategy", iconKey: "layers" },
    ],
    isCurrentChapter: true,
    badgeLabel: "CURRENT CHAPTER",
  },
];
