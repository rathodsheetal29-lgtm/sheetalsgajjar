import {
  ACHIEVEMENT_COUNTERS,
  AI_TECH_CERTIFICATIONS,
  PROFESSIONAL_CERTIFICATIONS,
  SPECIAL_MOMENTS_PHOTOS,
} from "@/data/achievementsData";
import type {
  AchievementCounterItem,
  Locale,
  PortfolioCertificationItem,
  SpecialMomentPhoto,
} from "@/types/portfolio";

interface AchievementsLocaleOverride {
  counters: Record<string, { label: string; detail: string }>;
  certFocusSummaries: Record<string, string>;
  moments: Record<string, { title: string; occasion: string; caption: string; alt: string }>;
}

const ACHIEVEMENTS_TRANSLATIONS: Record<Exclude<Locale, "en">, AchievementsLocaleOverride> = {
  hi: {
    counters: {
      "apps-delivered": {
        label: "मोबाइल एप्लिकेशन डिलीवर",
        detail: "Android, iOS और क्रॉस-प्लेटफ़ॉर्म उत्पाद रिलीज़ में",
      },
      "concurrent-projects": {
        label: "समानांतर क्लाइंट प्रोजेक्ट्स प्रबंधित",
        detail: "समानांतर योजना, स्प्रिंट गवर्नेंस और क्लाइंट समन्वय",
      },
      "team-led": {
        label: "क्रॉस-फ़ंक्शनल टीम सदस्यों का नेतृत्व",
        detail: "मोबाइल इंजीनियर्स, UI/UX डिज़ाइनर्स और QA विशेषज्ञ",
      },
      "top-performer": {
        label: "टॉप परफ़ॉर्मर सम्मान",
        detail: "डिलीवरी और नेतृत्व के कई चक्रों में सम्मानित",
      },
    },
    certFocusSummaries: {
      csm: "Agile फ्रेमवर्क, Scrum सेरेमनी, स्प्रिंट डिलीवरी और सर्वेंट लीडरशिप।",
      "pm-certification": "स्कोप योजना, जोखिम प्रबंधन, स्टेकहोल्डर संवाद और निष्पादन नियंत्रण।",
      "scrum-basic": "मुख्य Scrum भूमिकाएँ, इटरेशन प्रक्रिया और क्रॉस-टीम समन्वय।",
      "databricks-genai": "LLMs, जनरेटिव वर्कफ़्लो और व्यावहारिक AI मूल्यांकन के मूल सिद्धांत।",
      "genai-fundamentals": "जनरेटिव मॉडल क्षमताएँ, ज़िम्मेदार उपयोग और व्यावहारिक विचार निर्माण।",
      "intro-prompt-eng": "संरचित प्रॉम्प्टिंग पैटर्न, रोल फ़्रेमिंग और आउटपुट सुधार।",
      "be10x-ai-tools": "विश्लेषण, कंटेंट और रचनात्मक कार्यों में व्यावहारिक AI उत्पादकता।",
    },
    moments: {
      "albiorix-award-recognition": {
        title: "अवॉर्ड सम्मान का अविस्मरणीय पल",
        occasion: "Albiorix Technology Pvt. Ltd. · Emergence '22",
        caption:
          "Albiorix Technology Pvt. Ltd. के मंच पर सम्मान प्राप्त करते हुए — समर्पण, जिम्मेदारी और मोबाइल प्रोजेक्ट डिलीवरी नेतृत्व का उत्सव।",
        alt: "Albiorix Technology Pvt. Ltd. के मंच पर नेतृत्व टीम के साथ ट्रॉफी और सम्मान प्राप्त करती शीतल गज्जर।",
      },
      "albiorix-4th-anniversary-motorcycle": {
        title: "चौथी वर्षगांठ समारोह और मोटरसाइकिल हैंडओवर",
        occasion: "टीम उत्सव · Albiorix Technology",
        caption:
          "Albiorix Technology की चौथी वर्षगांठ का यादगार पड़ाव — मोटरसाइकिल हैंडओवर के साथ साझा प्रगति का उत्सव।",
        alt: "Albiorix Technology की चौथी वर्षगांठ पर मैट ब्लैक मोटरसाइकिल के साथ शीतल गज्जर।",
      },
      "flutter-conf-india-community": {
        title: "Flutter Conf India कम्युनिटी पल",
        occasion: "मोबाइल टेक कम्युनिटी · FCI कॉन्फ़्रेंस",
        caption:
          "Flutter Conf India में मोबाइल इंजीनियर्स और स्पीकर्स के साथ जुड़ाव एवं साझा सीख।",
        alt: "Flutter Conf India (FCI) में डैश मैस्कॉट्स के साथ मुस्कुराती शीतल गज्जर।",
      },
    },
  },
  gu: {
    counters: {
      "apps-delivered": {
        label: "મોબાઇલ એપ્લિકેશન્સ ડિલિવર",
        detail: "Android, iOS અને ક્રોસ-પ્લેટફોર્મ પ્રોડક્ટ રિલીઝમાં",
      },
      "concurrent-projects": {
        label: "સમાંતર ક્લાયન્ટ પ્રોજેક્ટ્સ મેનેજ",
        detail: "સમાંતર પ્લાનિંગ, સ્પ્રિન્ટ ગવર્નન્સ અને ક્લાયન્ટ સંકલન",
      },
      "team-led": {
        label: "ક્રોસ-ફંક્શનલ ટીમ સભ્યોનું નેતૃત્વ",
        detail: "મોબાઇલ એન્જિનિયર્સ, UI/UX ડિઝાઇનર્સ અને QA નિષ્ણાતો",
      },
      "top-performer": {
        label: "ટોપ પરફોર્મર સન્માન",
        detail: "ડિલિવરી અને નેતૃત્વના વિવિધ ચક્રોમાં સન્માનિત",
      },
    },
    certFocusSummaries: {
      csm: "Agile ફ્રેમવર્ક, Scrum સેરેમની, સ્પ્રિન્ટ ડિલિવરી અને સર્વન્ટ લીડરશિપ.",
      "pm-certification": "સ્કોપ પ્લાનિંગ, રિસ્ક ગવર્નન્સ, સ્ટેકહોલ્ડર સંવાદ અને અમલીકરણ નિયંત્રણ.",
      "scrum-basic": "મૂળભૂત Scrum ભૂમિકાઓ, ઇટરશન પ્રક્રિયા અને ક્રોસ-ટીમ સંકલન.",
      "databricks-genai": "LLMs, જનરેટિવ વર્કફ્લો અને વ્યવહારિક AI મૂલ્યાંકનના મૂળભૂત સિદ્ધાંતો.",
      "genai-fundamentals": "જનરેટિવ મોડેલ ક્ષમતાઓ, જવાબદાર ઉપયોગ અને સર્જનાત્મક અમલ.",
      "intro-prompt-eng": "વ્યવસ્થિત પ્રોમ્પ્ટિંગ પેટર્ન, રોલ ફ્રેમિંગ અને પરિણામ સુધારણા.",
      "be10x-ai-tools": "વિશ્લેષણ, કન્ટેન્ટ અને સર્જનાત્મક કાર્યોમાં વ્યવહારુ AI ઉત્પાદકતા.",
    },
    moments: {
      "albiorix-award-recognition": {
        title: "એવોર્ડ સન્માનની યાદગાર ક્ષણ",
        occasion: "Albiorix Technology Pvt. Ltd. · Emergence '22",
        caption:
          "Albiorix Technology Pvt. Ltd. ના મંચ પર સન્માન સ્વીકારતાં — સમર્પણ, જવાબદારી અને મોબાઇલ પ્રોજેક્ટ ડિલિવરી નેતૃત્વની ઉજવણી.",
        alt: "Albiorix Technology Pvt. Ltd. ના મંચ પર નેતૃત્વ ટીમ સાથે ટ્રોફી સ્વીકારતાં શીતલ ગજ્જર.",
      },
      "albiorix-4th-anniversary-motorcycle": {
        title: "ચોથી વર્ષગાંઠ ઉજવણી અને મોટરસાઇકલ હેન્ડઓવર",
        occasion: "ટીમ ઉજવણી · Albiorix Technology",
        caption:
          "Albiorix Technology ની ચોથી વર્ષગાંઠનું યાદગાર સીમાચિહ્ન — મોટરસાઇકલ હેન્ડઓવર સાથે સહિયારી પ્રગતિની ઉજવણી.",
        alt: "Albiorix Technology ની ચોથી વર્ષગાંઠે મેટ બ્લેક મોટરસાઇકલ સાથે શીતલ ગજ્જર.",
      },
      "flutter-conf-india-community": {
        title: "Flutter Conf India કોમ્યુનિટી ક્ષણ",
        occasion: "મોબાઇલ ટેક કોમ્યુનિટી · FCI કોન્ફરન્સ",
        caption:
          "Flutter Conf India ખાતે મોબાઇલ એન્જિનિયર્સ અને સ્પીકર્સ સાથે જોડાણ તથા ટેક કોમ્યુનિટી ઉત્સાહ.",
        alt: "Flutter Conf India (FCI) માં ડેશ મેસ્કોટ્સ સાથે હસતી શીતલ ગજ્જર.",
      },
    },
  },
};

export function getLocalizedAchievementCounters(locale: Locale): AchievementCounterItem[] {
  if (locale === "en") return ACHIEVEMENT_COUNTERS;
  const tr = ACHIEVEMENTS_TRANSLATIONS[locale]?.counters;
  if (!tr) return ACHIEVEMENT_COUNTERS;

  return ACHIEVEMENT_COUNTERS.map((item) => ({
    ...item,
    label: tr[item.id]?.label ?? item.label,
    detail: tr[item.id]?.detail ?? item.detail,
  }));
}

export function getLocalizedCertifications(
  locale: Locale,
  category: "professional" | "ai-tech"
): PortfolioCertificationItem[] {
  const base = category === "professional" ? PROFESSIONAL_CERTIFICATIONS : AI_TECH_CERTIFICATIONS;
  if (locale === "en") return base;
  const summaries = ACHIEVEMENTS_TRANSLATIONS[locale]?.certFocusSummaries;
  if (!summaries) return base;

  return base.map((cert) => ({
    ...cert,
    focusSummary: summaries[cert.id] ?? cert.focusSummary,
  }));
}

export function getLocalizedSpecialMoments(locale: Locale): SpecialMomentPhoto[] {
  if (locale === "en") return SPECIAL_MOMENTS_PHOTOS;
  const tr = ACHIEVEMENTS_TRANSLATIONS[locale]?.moments;
  if (!tr) return SPECIAL_MOMENTS_PHOTOS;

  return SPECIAL_MOMENTS_PHOTOS.map((photo) => {
    const localized = tr[photo.id];
    if (!localized) return photo;
    return {
      ...photo,
      title: localized.title,
      occasion: localized.occasion,
      caption: localized.caption,
      alt: localized.alt,
    };
  });
}
