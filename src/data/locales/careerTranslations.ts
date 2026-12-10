import { CAREER_MILESTONES, type CareerMilestone } from "@/data/careerJourney";
import type { Locale } from "@/types/portfolio";

interface MilestoneLocalizedFields {
  city: string;
  location: string;
  designationPrefix: string;
  designationHighlight: string;
  description: string;
  avatarAlt: string;
  focusLabels: string[];
  badgeLabel?: string;
}

const MILESTONE_TRANSLATIONS: Record<
  Exclude<Locale, "en">,
  Record<string, MilestoneLocalizedFields>
> = {
  hi: {
    "milestone-2013": {
      city: "सूरत",
      location: "सूरत, गुजरात",
      designationPrefix: "Android",
      designationHighlight: "Developer",
      description: "Android Developer के रूप में अपनी पेशेवर IT यात्रा की शुरुआत की।",
      avatarAlt: "2013 में शीतल गज्जर – सूरत, गुजरात – Android Developer",
      focusLabels: ["Android", "ऐप कोड", "मजबूत नींव"],
    },
    "milestone-2016": {
      city: "पुणे",
      location: "पुणे, महाराष्ट्र",
      designationPrefix: "Senior Android",
      designationHighlight: "Developer",
      description: "Senior Android Developer की भूमिका में आगे बढ़ीं और तकनीकी रूप से निरंतर विकास किया।",
      avatarAlt: "2016 में शीतल गज्जर – पुणे, महाराष्ट्र – Senior Android Developer",
      focusLabels: ["Senior Android", "आर्किटेक्चर", "इंजीनियरिंग"],
    },
    "milestone-2017": {
      city: "सूरत",
      location: "सूरत, गुजरात",
      designationPrefix: "Senior Android",
      designationHighlight: "Developer",
      description: "सूरत में Senior Android Developer के रूप में अपनी पेशेवर यात्रा को आगे बढ़ाया।",
      avatarAlt: "2017 में शीतल गज्जर – सूरत, गुजरात – Senior Android Developer",
      focusLabels: ["मोबाइल ऐप्स", "प्रोजेक्ट स्वामित्व", "तकनीकी प्रगति"],
    },
    "milestone-2019": {
      city: "अहमदाबाद",
      location: "अहमदाबाद, गुजरात",
      designationPrefix: "Team Lead –",
      designationHighlight: "App Developer",
      description: "तकनीकी नेतृत्व और एप्लिकेशन डेवलपमेंट टीम प्रबंधन की जिम्मेदारी संभाली।",
      avatarAlt: "2019 में शीतल गज्जर – अहमदाबाद, गुजरात – Team Lead – App Developer",
      focusLabels: ["टीम लीड", "ऐप डिलीवरी", "मेंटरिंग"],
    },
    "milestone-2023": {
      city: "अहमदाबाद",
      location: "अहमदाबाद, गुजरात",
      designationPrefix: "Mobile Project",
      designationHighlight: "Manager",
      description:
        "मोबाइल प्रोजेक्ट मैनेजमेंट, डिलीवरी समन्वय और क्रॉस-फंक्शनल टीम नेतृत्व की भूमिका में आगे बढ़ीं।",
      avatarAlt: "2023 में शीतल गज्जर – अहमदाबाद, गुजरात – Mobile Project Manager",
      focusLabels: ["प्रोजेक्ट डिलीवरी", "टीम नेतृत्व", "मोबाइल रणनीति"],
      badgeLabel: "वर्तमान अध्याय",
    },
  },
  gu: {
    "milestone-2013": {
      city: "સુરત",
      location: "સુરત, ગુજરાત",
      designationPrefix: "Android",
      designationHighlight: "Developer",
      description: "Android Developer તરીકે મારી વ્યાવસાયિક IT સફરની શરૂઆત કરી.",
      avatarAlt: "2013 માં શીતલ ગજ્જર – સુરત, ગુજરાત – Android Developer",
      focusLabels: ["Android", "એપ કોડ", "મજબૂત પાયો"],
    },
    "milestone-2016": {
      city: "પુણે",
      location: "પુણે, મહારાષ્ટ્ર",
      designationPrefix: "Senior Android",
      designationHighlight: "Developer",
      description: "Senior Android Developer તરીકે આગળ વધ્યા અને ટેકનિકલ કૌશલ્યો વધુ મજબૂત બનાવ્યા.",
      avatarAlt: "2016 માં શીતલ ગજ્જર – પુણે, મહારાષ્ટ્ર – Senior Android Developer",
      focusLabels: ["Senior Android", "આર્કિટેક્ચર", "એન્જિનિયરિંગ"],
    },
    "milestone-2017": {
      city: "સુરત",
      location: "સુરત, ગુજરાત",
      designationPrefix: "Senior Android",
      designationHighlight: "Developer",
      description: "સુરતમાં Senior Android Developer તરીકે મારી વ્યાવસાયિક સફર આગળ ધપાવી.",
      avatarAlt: "2017 માં શીતલ ગજ્જર – સુરત, ગુજરાત – Senior Android Developer",
      focusLabels: ["મોબાઇલ એપ્સ", "પ્રોજેક્ટ જવાબદારી", "ટેકનિકલ વૃદ્ધિ"],
    },
    "milestone-2019": {
      city: "અમદાવાદ",
      location: "અમદાવાદ, ગુજરાત",
      designationPrefix: "Team Lead –",
      designationHighlight: "App Developer",
      description: "ટેકનિકલ નેતૃત્વ અને એપ્લિકેશન ડેવલપમેન્ટ ટીમ મેનેજમેન્ટની જવાબદારી સંભાળી.",
      avatarAlt: "2019 માં શીતલ ગજ્જર – અમદાવાદ, ગુજરાત – Team Lead – App Developer",
      focusLabels: ["ટીમ લીડ", "એપ ડિલિવરી", "મેન્ટરિંગ"],
    },
    "milestone-2023": {
      city: "અમદાવાદ",
      location: "અમદાવાદ, ગુજરાત",
      designationPrefix: "Mobile Project",
      designationHighlight: "Manager",
      description:
        "મોબાઇલ પ્રોજેક્ટ મેનેજમેન્ટ, ડિલિવરી સંકલન અને ક્રોસ-ફંક્શનલ ટીમ નેતૃત્વના સ્તરે આગળ વધ્યા.",
      avatarAlt: "2023 માં શીતલ ગજ્જર – અમદાવાદ, ગુજરાત – Mobile Project Manager",
      focusLabels: ["પ્રોજેક્ટ ડિલિવરી", "ટીમ નેતૃત્વ", "મોબાઇલ વ્યૂહરચના"],
      badgeLabel: "વર્તમાન અધ્યાય",
    },
  },
};

export function getLocalizedCareerMilestones(locale: Locale): CareerMilestone[] {
  if (locale === "en") return CAREER_MILESTONES;
  const overrides = MILESTONE_TRANSLATIONS[locale];
  if (!overrides) return CAREER_MILESTONES;

  return CAREER_MILESTONES.map((milestone) => {
    const tr = overrides[milestone.id];
    if (!tr) return milestone;

    return {
      ...milestone,
      city: tr.city,
      location: tr.location,
      designationPrefix: tr.designationPrefix,
      designationHighlight: tr.designationHighlight,
      description: tr.description,
      avatarAlt: tr.avatarAlt,
      badgeLabel: tr.badgeLabel ?? milestone.badgeLabel,
      focusTiles: milestone.focusTiles.map((tile, idx) => ({
        ...tile,
        label: tr.focusLabels[idx] ?? tile.label,
      })),
    };
  });
}
