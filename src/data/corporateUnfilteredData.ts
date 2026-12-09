import type { CorporateUnfilteredConfig } from "@/types/portfolio";

/**
 * Editable configuration for the CorporateUnfiltered29 social-media initiative.
 * To add real reel thumbnails and direct reel links:
 * 1. Save thumbnail images inside D:\Sheetal-Personal-Website\public\images\reels\
 * 2. Set `thumbnailSrc: "/images/reels/your-reel.webp"`, `reelUrl: "https://www.instagram.com/reel/..."`,
 *    and `isPlaceholder: false`.
 */
export const CORPORATE_UNFILTERED_CONFIG: CorporateUnfilteredConfig = {
  eyebrow: "Social Media Initiative · Instagram Reels",
  title: "CorporateUnfiltered29",
  tagline: "Office Life. Real Stories. Unfiltered Fun.",
  handle: "@corporate.unfiltered29",
  instagramUrl: "https://www.instagram.com/corporate.unfiltered29",
  description:
    "A creative space where I share relatable corporate life experiences, funny office situations, workplace humour, colleague moments, and entertaining observations through Instagram reels and short-form content.",
  themes: [
    "Corporate Life Experiences",
    "Funny Office Situations",
    "Workplace Humour",
    "Colleague Moments",
    "Short-Form Instagram Reels",
  ],
  reelSlots: [
    {
      id: "reel-slot-1",
      title: "Relatable Office Situations",
      topicTag: "Workplace Humour · Slot 01",
      description:
        "Editable Reel placeholder ready for your local cover image and direct Instagram Reel URL.",
      thumbnailSrc: null,
      reelUrl: null,
      isPlaceholder: true,
    },
    {
      id: "reel-slot-2",
      title: "Colleague Moments & Banter",
      topicTag: "Team Laughs · Slot 02",
      description:
        "Editable Reel placeholder ready for your local cover image and direct Instagram Reel URL.",
      thumbnailSrc: null,
      reelUrl: null,
      isPlaceholder: true,
    },
    {
      id: "reel-slot-3",
      title: "Unfiltered Work Observations",
      topicTag: "Short-Form Story · Slot 03",
      description:
        "Editable Reel placeholder ready for your local cover image and direct Instagram Reel URL.",
      thumbnailSrc: null,
      reelUrl: null,
      isPlaceholder: true,
    },
  ],
};
