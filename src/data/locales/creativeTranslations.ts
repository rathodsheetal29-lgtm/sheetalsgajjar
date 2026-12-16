import { CREATIVE_VENTURES_DATA } from "@/data/creativeWorldData";
import type { CreativeVentureId, CreativeVentureItem, Locale } from "@/types/portfolio";

interface VentureLocalizedOverride {
  shortTitle: string;
  title: string;
  categoryLabel: string;
  tagline: string;
  headline: string;
  description: string;
  highlights: string[];
  pillars?: { title: string; detail: string }[];
  externalLinkLabels?: Record<string, { label: string; handle?: string }>;
  videoSubtitles?: Record<string, { subtitle: string; tag: string }>;
  characterDetails?: Record<string, { name: string; role: string; description: string }>;
  passionDetails?: Record<string, { title: string; subtitle: string; tag: string; mediaLabel?: string }>;
}

const CREATIVE_VENTURES_TRANSLATIONS: Record<
  Exclude<Locale, "en">,
  Partial<Record<CreativeVentureId, VentureLocalizedOverride>>
> = {
  hi: {
    kidspro: {
      shortTitle: "KidsPro",
      title: "KidsPro",
      categoryLabel: "01 · किड्स डिजिटल प्रोडक्ट पहल",
      tagline: "स्वतंत्र किड्स ऐप · प्री-लॉन्च यात्रा",
      headline: "जिज्ञासु बच्चों के लिए एक स्वतंत्र डिजिटल लर्निंग ऐप की रूपरेखा",
      description:
        "KidsPro मेरी स्वतंत्र किड्स-केंद्रित डिजिटल प्रोडक्ट और ऐप पहल है जो अभी प्री-लॉन्च चरण में है — इसे बच्चों के अनुकूल UX, प्रारंभिक शिक्षण मॉड्यूल और सुरक्षित, आनंददायक स्क्रीन अनुभव के लिए तैयार किया जा रहा है।",
      highlights: [
        "स्वतंत्र किड्स डिजिटल प्रोडक्ट और मोबाइल ऐप दृष्टिकोण",
        "छोटे बच्चों के लिए रंगीन, सहज UI/UX और इंटरैक्टिव लर्निंग फ़्लो",
        "प्री-लॉन्च उत्पाद योजना, सामग्री संरचना और सुरक्षा-केंद्रित डिज़ाइन",
      ],
      pillars: [
        {
          title: "प्रोडक्ट विज़न और चाइल्ड-फ़र्स्ट UX",
          detail:
            "स्पष्ट नेविगेशन, बड़े इंटरैक्टिव बटन और उत्साहजनक फीडबैक के साथ बच्चों के अनुकूल सरल मोबाइल अनुभव।",
        },
        {
          title: "इंटरैक्टिव लर्निंग मॉड्यूल",
          detail:
            "अक्षरों, संख्याओं, आकारों और जिज्ञासा-आधारित प्रारंभिक अभ्यासों के लिए रोचक खेल-आधारित मॉड्यूल।",
        },
        {
          title: "प्री-लॉन्च प्रोडक्ट रोडमैप",
          detail:
            "मोबाइल प्रोडक्ट मैनेजमेंट अनुभव को एक स्वतंत्र उपभोक्ता ऐप पहल में लागू करते हुए यूज़र फ़्लो और लॉन्च तैयारी।",
        },
      ],
      externalLinkLabels: {
        "kidspro-inquiry": {
          label: "KidsPro (प्री-लॉन्च) के बारे में जुड़ें",
          handle: "प्री-लॉन्च · प्रारंभिक संपर्क",
        },
      },
    },
    "rishi-magic-bag": {
      shortTitle: "Rishi & The Magic Bag",
      title: "Rishi & The Magic Bag",
      categoryLabel: "02 · बाल कथा और YouTube श्रृंखला",
      tagline: "एनिमेटेड किड्स सीरीज़ · मूल पात्र",
      headline: "एनिमेटेड कहानियों के माध्यम से 'मस्ती भी, सीखना भी' को जीवंत बनाना",
      description:
        "मेरी स्वतंत्र बाल कहानी और एनिमेटेड YouTube सामग्री परियोजना, जहाँ जिज्ञासु Rishi, उसकी स्नेही Mom और जादुई Magic Bag खेल-खेल में हिंदी-अंग्रेज़ी कहानियों के ज़रिए खिलौने, फल, संख्याएँ और रंग सिखाते हैं।",
      highlights: [
        "खेल-आधारित जिज्ञासा पर आधारित मौलिक एनिमेटेड कहानी अवधारणा",
        "स्थापित पात्र निरंतरता: Rishi, Mom और जादुई Magic Bag",
        "YouTube (@rishimagicbag03) पर प्रकाशित एनिमेटेड एपिसोड्स",
      ],
      pillars: [
        {
          title: "स्टोरीटेलिंग अवधारणा",
          detail:
            "बचपन की स्वाभाविक जिज्ञासा पर आधारित द्विभाषी हिंदी-अंग्रेज़ी एपिसोड्स जो संख्याएँ, रंग और फल सीखना मज़ेदार बनाते हैं।",
        },
        {
          title: "पात्र और दृश्य पहचान",
          detail:
            "हर एपिसोड में नीली टोपी व पीली जैकेट में Rishi, Mom और उसके जादुई Magic Bag की एकसमान पहचान बनाए रखना।",
        },
        {
          title: "YouTube चैनल निर्माण",
          detail:
            "परिवारों और बच्चों के लिए रोचक पटकथा लेखन, एनिमेशन निर्देशन और पूर्ण एपिसोड प्रकाशन।",
        },
      ],
      characterDetails: {
        rishi: {
          name: "Rishi",
          role: "जिज्ञासु युवा खोजकर्ता",
          description:
            "नीली टोपी और पीली वेस्ट के साथ हमेशा फल, खिलौने, संख्याएँ और रंग जानने के लिए उत्सुक।",
        },
        mom: {
          name: "Mom",
          role: "स्नेही मार्गदर्शक",
          description:
            "लंबे काले बालों वाली मिलनसार मार्गदर्शक जो रोज़मर्रा के पलों को यादगार सीख में बदलती हैं।",
        },
        "magic-bag": {
          name: "Magic Bag",
          role: "जादुई साथी",
          description:
            "बड़ी जिज्ञासु आँखों और सुनहरे तारे वाला प्यारा नीला बैग जो हर कहानी में सरप्राइज़ लाता है।",
        },
      },
      externalLinkLabels: {
        "rishi-youtube": {
          label: "YouTube पर Rishi & The Magic Bag खोलें",
        },
      },
      videoSubtitles: {
        "ep-3": {
          subtitle: "Rishi, Mom, Magic Bag और मज़ेदार खिलौना गाड़ियों की रोचक बाल कहानी।",
          tag: "एपिसोड 3 · YouTube",
        },
        "ep-2": {
          subtitle: "Rishi, Mom और Magic Bag के साथ फलों और उनके लाभों को जानें।",
          tag: "एपिसोड 2 · YouTube",
        },
        "ep-1": {
          subtitle: "स्कूल में Rishi और उसके Magic Bag की पहली कहानी।",
          tag: "एपिसोड 1 · YouTube",
        },
      },
    },
    "content-creation": {
      shortTitle: "YouTube & Instagram",
      title: "YouTube, Instagram & Content Creation",
      categoryLabel: "03 · क्रिएटर स्टूडियो और सोशल मीडिया",
      tagline: "YouTube · Instagram · AI कॉमेडी रील्स",
      headline: "विभिन्न प्लेटफ़ॉर्म पर कार्यस्थल हास्य, सहज रील्स और व्यक्तिगत कहानियाँ",
      description:
        "मेरे व्यक्तिगत YouTube चैनल (@sheetalsrathodgajjar518), व्यक्तिगत Instagram (@sheetal1229) और कार्यस्थल हास्य परियोजना Corporate Unfiltered (@corporate.unfiltered29) के माध्यम से विचारों की रचनात्मक अभिव्यक्ति।",
      highlights: [
        "Corporate Unfiltered: AI-जनित ऑफिस कॉमेडी रील्स और स्प्रिंट हास्य",
        "व्यक्तिगत YouTube चैनल पर सेलिब्रेशन व्लॉग्स, ऑफिस संस्कृति और Shorts",
        "व्यक्तिगत Instagram पर दैनिक रील्स, हास्य और वास्तविक पल",
      ],
      pillars: [
        {
          title: "Corporate Unfiltered (@corporate.unfiltered29)",
          detail:
            "स्टैंडअप मीटिंग्स, बदलते स्कोप और क्लाइंट कॉल्स पर हल्के-फुल्के अंदाज़ में आधारित हास्य कंटेंट प्रोजेक्ट।",
        },
        {
          title: "व्यक्तिगत YouTube (@sheetalsrathodgajjar518)",
          detail:
            "संगीत रिलीज़, कार्यस्थल उत्सव, नृत्य प्रदर्शन और रचनात्मक प्रयोग साझा करने का मंच।",
        },
        {
          title: "Instagram Reels (@sheetal1229)",
          detail:
            "हास्य, संगीत भावनाओं, यात्रा और व्यक्तिगत पड़ावों को दर्शाती शॉर्ट-फ़ॉर्म रील्स।",
        },
      ],
      externalLinkLabels: {
        "corp-ig": { label: "Instagram पर Corporate Unfiltered" },
        "personal-yt": { label: "व्यक्तिगत YouTube चैनल" },
        "personal-ig": { label: "व्यक्तिगत Instagram प्रोफ़ाइल" },
      },
      videoSubtitles: {
        "yt-thursday": {
          subtitle: "ऑफिस टीम गेम्स, ऊर्जा और वास्तविक कार्यस्थल आनंद के पल।",
          tag: "कार्यस्थल और टीम",
        },
        "yt-aug15": {
          subtitle: "स्वतंत्रता दिवस उत्सव और समूह नृत्य प्रस्तुति।",
          tag: "उत्सव और नृत्य",
        },
        "yt-funny": {
          subtitle: "YouTube पर प्रकाशित मज़ेदार ऑफिस ह्यूमर वीडियो।",
          tag: "ऑफिस ह्यूमर",
        },
        "yt-7crore": {
          subtitle: "कॉमिक एक्सप्रेशन और लिप-सिंक YouTube Short।",
          tag: "YouTube Short",
        },
      },
    },
    "music-songwriting": {
      shortTitle: "संगीत और गीत लेखन",
      title: "Music & Songwriting",
      categoryLabel: "04 · सुर, शब्द और Suno",
      tagline: "गीत लेखन · Suno प्रयोग · लिरिक वीडियो",
      headline: "भावनाओं और कहानियों को मौलिक गीतों, Suno धुनों और म्यूज़िक वीडियो में ढालना",
      description:
        "मेरी संगीतमय रचनात्मक यात्रा, जिसमें मौलिक हिंदी गीत लेखन, Suno AI स्वर व संगीत प्रयोग और YouTube पर प्रकाशित भावनात्मक म्यूज़िक वीडियो शामिल हैं।",
      highlights: [
        "यादों और भावनाओं पर आधारित मौलिक हिंदी गीत लेखन",
        "Suno AI के साथ धुन और संगीत संयोजन के प्रयोग",
        "YouTube पर प्रकाशित AI-सहायता प्राप्त रोमांटिक म्यूज़िक वीडियो",
      ],
      pillars: [
        {
          title: "मौलिक गीत लेखन",
          detail:
            "मानवीय भावनाओं और यादों से प्रेरित काव्यात्मक हुक और सहज हिंदी छंद लिखना।",
        },
        {
          title: "Suno म्यूज़िक प्रोडक्शन",
          detail:
            "हर गीत की भावना के अनुरूप वाद्ययंत्र, ताल और गायन शैली के साथ Suno में प्रयोग।",
        },
        {
          title: "सिनेमैटिक म्यूज़िक वीडियो",
          detail:
            "हर गीत रिलीज़ के साथ भावपूर्ण दृश्य कहानी और लिरिक अनुक्रम का निर्देशन।",
        },
      ],
      externalLinkLabels: {
        "music-yt": { label: "YouTube पर सुनें और देखें" },
      },
      videoSubtitles: {
        "song-raat": {
          subtitle: "सिनेमैटिक दृश्य कथा के साथ मौलिक हिंदी रोमांटिक गीत।",
          tag: "म्यूज़िक वीडियो 2026",
        },
        "song-yaadein": {
          subtitle: "गहरी यादों को दर्शाता AI-सहायता प्राप्त रोमांटिक गीत वीडियो।",
          tag: "AI संगीत प्रयोग",
        },
        "song-aajbhi": {
          subtitle: "YouTube पर प्रकाशित यादगार हिंदी भावात्मक गीत प्रस्तुति।",
          tag: "लिरिक रिलीज़",
        },
      },
    },
    "ai-experiments": {
      shortTitle: "AI क्रिएटिव लैब",
      title: "AI Tools & Creative Experiments",
      categoryLabel: "05 · जनरेटिव AI प्लेग्राउंड",
      tagline: "इमेज · वीडियो · एनिमेशन · प्रॉम्प्ट क्राफ्ट",
      headline: "बहु-विषयक क्रिएटिव स्टूडियो के रूप में आधुनिक AI टूल्स का उपयोग",
      description:
        "अपनी व्यक्तिगत रचनात्मक परियोजनाओं में दृश्य कला, एनिमेटेड कहानियों, संगीत रचना, कॉमेडी रील्स और संरचित प्रॉम्प्ट इंजीनियरिंग के लिए Generative AI का व्यावहारिक उपयोग।",
      highlights: [
        "पात्र-सुसंगत चित्रण और बहु-दृश्य विज़ुअल स्टोरीटेलिंग",
        "Rishi & Magic Bag के लिए जनरेटिव AI वीडियो और एनिमेशन अनुक्रम",
        "संरचित प्रॉम्प्ट इंजीनियरिंग के साथ Suno AI संगीत वर्कफ़्लो",
      ],
      pillars: [
        {
          title: "इमेज क्रिएशन",
          detail:
            "संतुलित प्रकाश और फ़्रेमिंग के साथ 2.5D पात्र, स्टोरीबुक दृश्य और सुसंगत विज़ुअल पहचान बनाना।",
        },
        {
          title: "वीडियो जनरेशन",
          detail:
            "स्क्रिप्ट और गीत के भावों को Corporate Unfiltered व म्यूज़िक रिलीज़ के लिए वीडियो रूप देना।",
        },
        {
          title: "एनिमेशन वर्कफ़्लो",
          detail:
            "विभिन्न एपिसोड्स में Rishi, Mom और Magic Bag की एकसमान पहचान बनाए रखना।",
        },
        {
          title: "क्रिएटिव स्टोरीटेलिंग",
          detail:
            "सहज ऑफिस हास्य, बच्चों की शिक्षाप्रद कहानियाँ और द्विभाषी पटकथाएँ तैयार करना।",
        },
        {
          title: "कंटेंट प्रोडक्शन",
          detail:
            "AI विज़ुअल्स, ऑडियो मिक्स, सबटाइटल्स और पेसिंग को जोड़कर YouTube व Instagram कंटेंट बनाना।",
        },
        {
          title: "प्रॉम्प्ट इंजीनियरिंग",
          detail:
            "शैली, अनुपात और भावनात्मक संतुलन बनाए रखने वाले संरचित प्रॉम्प्ट टेम्पलेट्स तैयार करना।",
        },
      ],
    },
    "visual-production": {
      shortTitle: "फ़ोटो और वीडियो क्राफ्ट",
      title: "Photography, Videography & Video Editing",
      categoryLabel: "06 · विज़ुअल लेंस और एडिटिंग",
      tagline: "कैमरा फ़्रेमिंग · सिनेमैटोग्राफी · एडिटिंग",
      headline: "शूट से लेकर फाइनल कट तक वास्तविक पलों, प्रकाश और लय को संजोना",
      description:
        "सॉफ्टवेयर डिलीवरी से परे, मुझे कैमरे के पीछे रहकर प्राकृतिक प्रकाश में फ़ोटो खींचना, मॉनसून और सफर के क्लिप्स शूट करना और म्यूज़िक-सिंक्ड रील्स एडिट करना बेहद पसंद है।",
      highlights: [
        "फ़्रेमिंग और मूड को उभारती स्वाभाविक मोबाइल और कैमरा फ़ोटोग्राफ़ी",
        "इवेंट्स, मॉनसून शामों और यात्रा के लिए शॉर्ट-फ़ॉर्म वीडियोग्राफी",
        "बीट-सिंक्ड वीडियो एडिटिंग, कलर मूड और सबटाइटल पेसिंग",
      ],
      pillars: [
        {
          title: "फ़ोटोग्राफ़ी और लाइटिंग",
          detail:
            "प्राकृतिक रंग, सिल्हूट, वास्तुकला और मानवीय भावों को एक फ़्रेम में कहानी के रूप में कैद करना।",
        },
        {
          title: "मोबाइल वीडियोग्राफी",
          detail:
            "उत्सवों, बारिश की सड़कों और बिहाइंड-द-सीन्स पलों की सहज गतिशील शूटिंग।",
        },
        {
          title: "वीडियो एडिटिंग और पेसिंग",
          detail:
            "कट्स, ट्रांज़िशन, लिरिक ओवरले और ऑडियो सिंक को जोड़कर आकर्षक रील्स व वीडियो बनाना।",
        },
      ],
      externalLinkLabels: {
        "visual-yt": { label: "YouTube पर एडिट किए गए वीडियो देखें" },
        "visual-ig": { label: "Instagram पर विज़ुअल फ़ीड देखें" },
      },
    },
    "corporate-unfiltered": {
      shortTitle: "Corporate Unfiltered",
      title: "Corporate Unfiltered",
      categoryLabel: "07 · कार्यस्थल हास्य और रील्स",
      tagline: "@corporate.unfiltered29 · ऑफिस ह्यूमर",
      headline: "ऑफिस लाइफ, रियल कहानियाँ और Instagram रील्स पर बेबाक मज़ा",
      description:
        "मेरा समर्पित सोशल मीडिया प्रोजेक्ट जहाँ मैं कॉर्पोरेट जीवन के मज़ेदार अनुभव, ऑफिस की हल्की-फुल्की बातें और सहकर्मियों के यादगार पल Instagram रील्स के ज़रिए साझा करती हूँ।",
      highlights: [
        "स्टैंडअप, डेडलाइन और ऑफिस संस्कृति की मज़ेदार कहानियाँ",
        "शॉर्ट-फ़ॉर्म कॉमेडी रील्स और कार्यस्थल हास्य अवलोकन",
        "Instagram (@corporate.unfiltered29) पर स्वतंत्र क्रिएटिव पहल",
      ],
      pillars: [
        {
          title: "रिलेटेबल ऑफिस जीवन",
          detail: "रोज़मर्रा की मीटिंग्स, डेडलाइन और ऑफिस पलों को मनोरंजक कॉमेडी में बदलना।",
        },
        {
          title: "AI और विज़ुअल स्टोरीटेलिंग",
          detail: "Instagram रील्स के लिए प्रभावशाली हुक्स, शार्प एडिटिंग और रचनात्मक AI विज़ुअल्स।",
        },
        {
          title: "स्वाभाविक हास्य",
          detail: "टीम भावना से जुड़ी सच्ची, सहज और मुस्कुराहट लाने वाली प्रस्तुति।",
        },
      ],
      externalLinkLabels: {
        "corporate-unfiltered-ig": {
          label: "Instagram पर @corporate.unfiltered29 फ़ॉलो करें",
        },
      },
    },
    "lifestyle-adventures": {
      shortTitle: "काम से परे जीवन",
      title: "Life Beyond Work",
      categoryLabel: "08 · यात्रा, ड्राइविंग, कुकिंग और डांसिंग",
      tagline: "खुली सड़कें · पाक कला · लय और गति",
      headline: "हाईवे यात्राओं, व्यंजनों, नृत्य और नए अनुभवों से ऊर्जा पाना",
      description:
        "टेक्नोलॉजी और प्रोजेक्ट टाइमलाइन्स से परे, नई जगहों की खोज, कार ड्राइविंग और दोपहिया सवारी, रसोई में नए प्रयोग और दिल खोलकर नाचना मेरे जीवन को ऊर्जा देते हैं।",
      highlights: [
        "नई जगहों की यात्रा और वीकेंड रोड ट्रिप्स",
        "कार ड्राइविंग और टू-व्हीलर राइडिंग का आत्मविश्वास व आनंद",
        "रचनात्मक होम कुकिंग और ऊर्जावान नृत्य अभिव्यक्ति",
      ],
      passionDetails: {
        travel: {
          title: "यात्रा और नए स्थानों की खोज",
          subtitle: "समुद्री किनारे, जीवंत शहर, स्थानीय संस्कृति और प्राकृतिक नज़ारे।",
          tag: "यात्रा",
          mediaLabel: "Instagram पर यात्रा कहानियाँ देखें",
        },
        reels: {
          title: "रोड ट्रिप्स और मॉनसून रील्स",
          subtitle: "खुले हाईवे, अहमदाबाद की बारिश और यादगार सड़क यात्राओं के क्लिप्स।",
          tag: "रोड ट्रिप्स",
          mediaLabel: "अहमदाबाद रेन रील देखें",
        },
        driving: {
          title: "कार ड्राइविंग और टू-व्हीलर राइडिंग",
          subtitle: "लंबे ड्राइव पर शांत एकाग्रता और दोपहिया सवारी का स्वतंत्र आनंद।",
          tag: "ड्राइविंग और राइडिंग",
          mediaLabel: "Instagram पर सफ़र और राइड रील्स देखें",
        },
        cooking: {
          title: "कुकिंग और रेसिपी प्रयोग",
          subtitle: "फ़्यूज़न स्नैक्स से लेकर पारिवारिक स्वादिष्ट व्यंजनों तक नए स्वाद।",
          tag: "कुकिंग",
          mediaLabel: "चैनल की रचनाएँ देखें",
        },
        dancing: {
          title: "डांसिंग और मूवमेंट",
          subtitle: "संगीत, उत्साह और शुद्ध आनंद को नृत्य रील्स के ज़रिए जीना।",
          tag: "डांसिंग",
          mediaLabel: "YouTube पर डांस Short देखें",
        },
      },
    },
  },
  gu: {
    kidspro: {
      shortTitle: "KidsPro",
      title: "KidsPro",
      categoryLabel: "01 · કિડ્સ ડિજિટલ પ્રોડક્ટ પહેલ",
      tagline: "સ્વતંત્ર કિડ્સ એપ · પ્રી-લોન્ચ સફર",
      headline: "જિજ્ઞાસુ બાળકો માટે એક સ્વતંત્ર ડિજિટલ લર્નિંગ એપની રચના",
      description:
        "KidsPro મારી સ્વતંત્ર બાળકો-કેન્દ્રિત ડિજિટલ પ્રોડક્ટ અને એપ પહેલ છે જે હાલમાં પ્રી-લોન્ચ તબક્કામાં છે — બાળકોને ગમે તેવા સરળ UX, પ્રારંભિક શૈક્ષણિક મોડ્યુલ્સ અને સુરક્ષિત ડિજિટલ અનુભવ માટે તૈયાર થઈ રહી છે.",
      highlights: [
        "સ્વતંત્ર કિડ્સ ડિજિટલ પ્રોડક્ટ અને મોબાઇલ એપ વિઝન",
        "નાના શીખનારાઓ માટે આકર્ષક, ચાઇલ્ડ-ફર્સ્ટ UI/UX અને ઇન્ટરેક્ટિવ ફ્લો",
        "પ્રી-લોન્ચ પ્રોડક્ટ પ્લાનિંગ, કન્ટેન્ટ આર્કિટેક્ચર અને સુરક્ષા પર ભાર",
      ],
      pillars: [
        {
          title: "પ્રોડક્ટ વિઝન અને ચાઇલ્ડ-ફર્સ્ટ UX",
          detail:
            "સ્પષ્ટ નેવિગેશન, મોટા ટેપ બટન્સ અને પ્રોત્સાહક પ્રતિસાદ સાથે બાળકો માટે સરળ મોબાઇલ અનુભવ.",
        },
        {
          title: "ઇન્ટરેક્ટિવ લર્નિંગ મોડ્યુલ્સ",
          detail:
            "અક્ષરો, અંકો, આકારો અને જિજ્ઞાસા-પ્રેરિત પ્રારંભિક પ્રવૃત્તિઓ માટે રમતિયાળ મોડ્યુલ્સ.",
        },
        {
          title: "પ્રી-લોન્ચ પ્રોડક્ટ રોડમેપ",
          detail:
            "મોબાઇલ પ્રોડક્ટ મેનેજમેન્ટની સમજને સ્વતંત્ર કન્ઝ્યુમર એપ પહેલમાં અમલી બનાવી યુઝર ફ્લો અને લોન્ચ તૈયારી.",
        },
      ],
      externalLinkLabels: {
        "kidspro-inquiry": {
          label: "KidsPro (પ્રી-લોન્ચ) વિશે જોડાઓ",
          handle: "પ્રી-લોન્ચ · પ્રારંભિક સંપર્ક",
        },
      },
    },
    "rishi-magic-bag": {
      shortTitle: "Rishi & The Magic Bag",
      title: "Rishi & The Magic Bag",
      categoryLabel: "02 · બાળ વાર્તા અને YouTube શ્રેણી",
      tagline: "એનિમેટેડ કિડ્સ સિરીઝ · મૂળ પાત્રો",
      headline: "એનિમેટેડ પાત્ર કથાઓ દ્વારા 'મસ્તી ભી, સીખના ભી' ને જીવંત બનાવવું",
      description:
        "મારી સ્વતંત્ર બાળ વાર્તા અને એનિમેટેડ YouTube કન્ટેન્ટ પરિયોજના, જ્યાં જિજ્ઞાસુ Rishi, તેની સ્નેહાળ Mom અને ચમકતી Magic Bag હિન્દી-અંગ્રેજી વાર્તાઓ દ્વારા રમકડાં, ફળો, અંકો અને રંગો શીખવે છે.",
      highlights: [
        "રમતિયાળ જિજ્ઞાસા પર આધારિત મૌલિક એનિમેટેડ વાર્તા વિશ્વ",
        "સ્થાપિત પાત્ર સાતત્ય: Rishi, Mom અને જાદુઈ Magic Bag",
        "YouTube (@rishimagicbag03) પર પ્રકાશિત એનિમેટેડ એપિસોડ્સ",
      ],
      pillars: [
        {
          title: "સ્ટોરીટેલિંગ કોન્સેપ્ટ",
          detail:
            "બાળપણના સહજ કુતૂહલ પર આધારિત દ્વિભાષી હિન્દી-અંગ્રેજી એપિસોડ્સ જે અંકો, રંગો અને ફળો શીખવાનું આનંદદાયક બનાવે છે.",
        },
        {
          title: "પાત્ર અને દ્રશ્ય ઓળખ",
          detail:
            "દરેક દ્રશ્યમાં વાદળી કેપ અને પીળા વેસ્ટમાં Rishi, Mom અને તેની Magic Bag ની એકસમાન ઓળખ જાળવવી.",
        },
        {
          title: "YouTube ચેનલ નિર્માણ",
          detail:
            "પરિવારો માટે આકર્ષક સ્ક્રિપ્ટ લેખન, એનિમેશન દિગ્દર્શન અને સંપૂર્ણ એપિસોડ્સનું પ્રકાશન.",
        },
      ],
      characterDetails: {
        rishi: {
          name: "Rishi",
          role: "જિજ્ઞાસુ નાનો શોધક",
          description:
            "વાદળી કેપ અને પીળા વેસ્ટ સાથે હંમેશા ફળો, રમકડાં, અંકો અને રંગો જાણવા માટે ઉત્સુક.",
        },
        mom: {
          name: "Mom",
          role: "સ્નેહાળ માર્ગદર્શક",
          description:
            "લાંબા કાળા વાળ સાથે ઉષ્માભર્યા માર્ગદર્શક જે રોજિંદા પળોને યાદગાર શિક્ષણમાં બદલે છે.",
        },
        "magic-bag": {
          name: "Magic Bag",
          role: "જાદુઈ સાથી",
          description:
            "મોટી જિજ્ઞાસુ આંખો અને સોનેરી તારાવાળું વાદળી બેગ જે દરેક વાર્તામાં સરપ્રાઇઝ લાવે છે.",
        },
      },
      externalLinkLabels: {
        "rishi-youtube": {
          label: "YouTube પર Rishi & The Magic Bag જુઓ",
        },
      },
      videoSubtitles: {
        "ep-3": {
          subtitle: "Rishi, Mom, Magic Bag અને રમકડાંની ગાડીઓ સાથે રમૂજી બાળ વાર્તા.",
          tag: "એપિસોડ 3 · YouTube",
        },
        "ep-2": {
          subtitle: "Rishi, Mom અને Magic Bag સાથે ફળો અને તેના ફાયદા શીખો.",
          tag: "એપિસોડ 2 · YouTube",
        },
        "ep-1": {
          subtitle: "શાળામાં Rishi અને તેની Magic Bag નો પ્રારંભિક એપિસોડ.",
          tag: "એપિસોડ 1 · YouTube",
        },
      },
    },
    "content-creation": {
      shortTitle: "YouTube & Instagram",
      title: "YouTube, Instagram & Content Creation",
      categoryLabel: "03 · ક્રિએટર સ્ટુડિયો અને સોશિયલ મીડિયા",
      tagline: "YouTube · Instagram · AI કોમેડી રીલ્સ",
      headline: "વિવિધ પ્લેટફોર્મ પર કાર્યસ્થળ વ્યંગ્ય, સહજ રીલ્સ અને અંગત વાર્તાઓ",
      description:
        "મારી વ્યક્તિગત YouTube ચેનલ (@sheetalsrathodgajjar518), અંગત Instagram (@sheetal1229) અને કાર્યસ્થળ રમૂજ પહેલ Corporate Unfiltered (@corporate.unfiltered29) પર વિચારોની સર્જનાત્મક રજૂઆત.",
      highlights: [
        "Corporate Unfiltered: AI-આધારિત ઓફિસ કોમેડી રીલ્સ અને સ્પ્રિન્ટ રમૂજ",
        "અંગત YouTube ચેનલ પર ઉજવણી વ્લોગ્સ, ઓફિસ સંસ્કૃતિ અને Shorts",
        "અંગત Instagram પર દૈનિક રીલ્સ, રમૂજ અને સહજ ક્ષણો",
      ],
      pillars: [
        {
          title: "Corporate Unfiltered (@corporate.unfiltered29)",
          detail:
            "સ્ટેન્ડઅપ મીટિંગ્સ, બદલાતા સ્કોપ અને ક્લાયન્ટ કોલ્સ પર હળવાશભર્યા અંદાજમાં બનેલ કોમેડી પ્રોજેક્ટ.",
        },
        {
          title: "વ્યક્તિગત YouTube (@sheetalsrathodgajjar518)",
          detail:
            "સંગીત રિલીઝ, કાર્યસ્થળ ઉજવણીઓ, નૃત્ય પ્રદર્શન અને સર્જનાત્મક પ્રયોગો શેર કરવાનું માધ્યમ.",
        },
        {
          title: "Instagram Reels (@sheetal1229)",
          detail:
            "રમૂજ, સંગીત ભાવનાઓ, પ્રવાસ અને અંગત સીમાચિહ્નોને રજૂ કરતી ટૂંકી રીલ્સ.",
        },
      ],
      externalLinkLabels: {
        "corp-ig": { label: "Instagram પર Corporate Unfiltered" },
        "personal-yt": { label: "વ્યક્તિગત YouTube ચેનલ" },
        "personal-ig": { label: "વ્યક્તિગત Instagram પ્રોફાઇલ" },
      },
      videoSubtitles: {
        "yt-thursday": {
          subtitle: "ઓફિસ ટીમ ગેમ્સ, ઉત્સાહ અને કાર્યસ્થળ આનંદની ઝલક.",
          tag: "કાર્યસ્થળ અને ટીમ",
        },
        "yt-aug15": {
          subtitle: "સ્વાતંત્ર્ય દિવસ ઉજવણી અને સમૂહ નૃત્ય પ્રદર્શન.",
          tag: "ઉજવણી અને નૃત્ય",
        },
        "yt-funny": {
          subtitle: "YouTube પર પ્રકાશિત રમૂજી ઓફિસ હ્યુમર વીડિયો.",
          tag: "ઓફિસ હ્યુમર",
        },
        "yt-7crore": {
          subtitle: "કોમિક એક્સપ્રેશન અને લિપ-સિંક YouTube Short.",
          tag: "YouTube Short",
        },
      },
    },
    "music-songwriting": {
      shortTitle: "સંગીત અને ગીત લેખન",
      title: "Music & Songwriting",
      categoryLabel: "04 · સૂર, શબ્દો અને Suno",
      tagline: "ગીત લેખન · Suno પ્રયોગો · લિરિક વીડિયો",
      headline: "લાગણીઓ અને વાર્તાઓને મૌલિક ગીતો, Suno ધૂનો અને મ્યુઝિક વીડિયોમાં પરોવવી",
      description:
        "મારી સંગીતમય સર્જનાત્મક સફર, જેમાં મૌલિક હિન્દી ગીત લેખન, Suno AI સ્વર અને સંગીત પ્રયોગો તથા YouTube પર પ્રકાશિત ભાવપૂર્ણ મ્યુઝિક વીડિયોનો સમાવેશ થાય છે.",
      highlights: [
        "યાદો અને લાગણીઓ પર આધારિત મૌલિક હિન્દી ગીત લેખન",
        "Suno AI સાથે સંગીત અને ધૂન સંયોજનના પ્રયોગો",
        "YouTube પર પ્રકાશિત AI-સહાયિત રોમેન્ટિક મ્યુઝિક વીડિયો",
      ],
      pillars: [
        {
          title: "મૌલિક ગીત લેખન",
          detail:
            "માનવીય સંવેદનાઓ અને યાદોથી પ્રેરિત કાવ્યાત્મક પંક્તિઓ અને ગીતોની રચના.",
        },
        {
          title: "Suno મ્યુઝિક પ્રોડક્શન",
          detail:
            "દરેક ગીતના મૂડ મુજબ વાદ્યો, તાલ અને ગાયકી સાથે Suno માં પ્રયોગો.",
        },
        {
          title: "સિનેમેટિક મ્યુઝિક વીડિયો",
          detail:
            "દરેક ગીત સાથે સુમેળભરી દ્રશ્ય કથા અને લિરિક સિક્વન્સનું દિગ્દર્શન.",
        },
      ],
      externalLinkLabels: {
        "music-yt": { label: "YouTube પર સાંભળો અને જુઓ" },
      },
      videoSubtitles: {
        "song-raat": {
          subtitle: "સિનેમેટિક દ્રશ્ય કથા સાથે મૌલિક હિન્દી રોમેન્ટિક ગીત.",
          tag: "મ્યુઝિક વીડિયો 2026",
        },
        "song-yaadein": {
          subtitle: "હૃદયસ્પર્શી યાદોને રજૂ કરતો AI-સહાયિત રોમેન્ટિક મ્યુઝિક વીડિયો.",
          tag: "AI સંગીત પ્રયોગ",
        },
        "song-aajbhi": {
          subtitle: "YouTube પર પ્રકાશિત યાદગાર હિન્દી ભાવપૂર્ણ ગીત.",
          tag: "લિરિક રિલીઝ",
        },
      },
    },
    "ai-experiments": {
      shortTitle: "AI ક્રિએટિવ લેબ",
      title: "AI Tools & Creative Experiments",
      categoryLabel: "05 · જનરેટિવ AI પ્લેગ્રાઉન્ડ",
      tagline: "ઇમેજ · વીડિયો · એનિમેશન · પ્રોમ્પ્ટ ક્રાફ્ટ",
      headline: "બહુવિધ સર્જનાત્મક સ્ટુડિયો તરીકે આધુનિક AI ટૂલ્સનું અન્વેષણ",
      description:
        "મારા અંગત સાહસોમાં વિઝ્યુઅલ આર્ટ, એનિમેટેડ વાર્તાઓ, સંગીત રચના, કોમેડી રીલ્સ અને વ્યવસ્થિત પ્રોમ્પ્ટ એન્જિનિયરિંગ માટે Generative AI નો વ્યવહારુ ઉપયોગ.",
      highlights: [
        "પાત્ર-સાતત્ય ધરાવતા ચિત્રણ અને બહુ-દ્રશ્ય વાર્તાકથન",
        "Rishi & Magic Bag માટે જનરેટિવ AI વીડિયો અને એનિમેશન દ્રશ્યો",
        "વ્યવસ્થિત પ્રોમ્પ્ટ એન્જિનિયરિંગ સાથે Suno AI સંગીત વર્કફ્લો",
      ],
      pillars: [
        {
          title: "ઇમેજ ક્રિએશન",
          detail:
            "સુંદર લાઇટિંગ અને ફ્રેમિંગ સાથે 2.5D પાત્રો, સ્ટોરીબુક દ્રશ્યો અને સુસંગત વિઝ્યુઅલ ઓળખ.",
        },
        {
          title: "વીડિયો જનરેશન",
          detail:
            "Corporate Unfiltered અને મ્યુઝિક રિલીઝ માટે સ્ક્રિપ્ટ અને ગીતોને વીડિયો સ્વરૂપ આપવું.",
        },
        {
          title: "એનિમેશન વર્કફ્લો",
          detail:
            "અલગ-અલગ એપિસોડ્સમાં Rishi, Mom અને Magic Bag ની એકસમાન ઓળખ જાળવવી.",
        },
        {
          title: "સર્જનાત્મક વાર્તાકથન",
          detail:
            "રમૂજી ઓફિસ પરિસ્થિતિઓ, બાળકોની બોધકથાઓ અને દ્વિભાષી સ્ક્રિપ્ટ્સની રચના.",
        },
        {
          title: "કન્ટેન્ટ પ્રોડક્શન",
          detail:
            "AI વિઝ્યુઅલ્સ, ઓડિયો મિક્સ અને સબટાઇટલ્સ જોડી YouTube અને Instagram ફોર્મેટ તૈયાર કરવા.",
        },
        {
          title: "પ્રોમ્પ્ટ એન્જિનિયરિંગ",
          detail:
            "શૈલી, પ્રમાણ અને ભાવનાત્મક સ્વર જાળવતા સ્તરબદ્ધ પ્રોમ્પ્ટ ટેમ્પ્લેટ્સ ડિઝાઇન કરવા.",
        },
      ],
    },
    "visual-production": {
      shortTitle: "ફોટો અને વીડિયો ક્રાફ્ટ",
      title: "Photography, Videography & Video Editing",
      categoryLabel: "06 · વિઝ્યુઅલ લેન્સ અને એડિટિંગ",
      tagline: "કેમેરા ફ્રેમિંગ · સિનેમેટોગ્રાફી · એડિટિંગ",
      headline: "શૂટિંગથી ફાઇનલ કટ સુધી વાસ્તવિક પળો, પ્રકાશ અને તાલને કંડારવો",
      description:
        "સોફ્ટવેર ડિલિવરી ઉપરાંત, કેમેરાની પાછળ રહીને કુદરતી પ્રકાશમાં ફોટોગ્રાફી કરવી, ચોમાસા અને પ્રવાસની ક્લિપ્સ શૂટ કરવી તેમજ મ્યુઝિક-સિંક રીલ્સ એડિટ કરવી મને ખૂબ ગમે છે.",
      highlights: [
        "ફ્રેમિંગ અને મૂડ દર્શાવતી કુદરતી મોબાઇલ અને કેમેરા ફોટોગ્રાફી",
        "ઇવેન્ટ્સ, વરસાદી સાંજ અને પ્રવાસ માટે ટૂંકી વીડિયોગ્રાફી",
        "બીટ-સિંક્ડ મોબાઇલ વીડિયો એડિટિંગ, કલર મૂડ અને સબટાઇટલ પેસિંગ",
      ],
      pillars: [
        {
          title: "ફોટોગ્રાફી અને લાઇટિંગ",
          detail:
            "કુદરતી રંગો, સ્થાપત્ય અને માનવીય ભાવોને એક ફ્રેમમાં વાર્તા સ્વરૂપે કેદ કરવા.",
        },
        {
          title: "મોબાઇલ વીડિયોગ્રાફી",
          detail:
            "ઉજવણીઓ, ચોમાસાની શેરીઓ અને બિહાઇન્ડ-ધ-સીન્સ ક્ષણોનું જીવંત શૂટિંગ.",
        },
        {
          title: "વીડિયો એડિટિંગ અને પેસિંગ",
          detail:
            "કટ્સ, ટ્રાન્ઝિશન, લિરિક ઓવરલે અને ઓડિયો સિંકથી આકર્ષક રીલ્સ અને વીડિયો તૈયાર કરવા.",
        },
      ],
      externalLinkLabels: {
        "visual-yt": { label: "YouTube પર એડિટ કરેલા વીડિયો જુઓ" },
        "visual-ig": { label: "Instagram પર વિઝ્યુઅલ ફીડ જુઓ" },
      },
    },
    "corporate-unfiltered": {
      shortTitle: "Corporate Unfiltered",
      title: "Corporate Unfiltered",
      categoryLabel: "07 · ઓફિસ હ્યુમર અને રીલ્સ",
      tagline: "@corporate.unfiltered29 · ઓફિસ હાસ્ય",
      headline: "ઓફિસ લાઇફ, સાચી વાતો અને Instagram રીલ્સ પર નિખાલસ મજા",
      description:
        "મારો સ્વતંત્ર સોશિયલ મીડિયા પ્રોજેક્ટ જ્યાં હું કોર્પોરેટ જીવનના રમૂજી અનુભવો, ઓફિસની હળવી ક્ષણો અને સહકર્મીઓ સાથેના યાદગાર પળો Instagram રીલ્સ દ્વારા શેર કરું છું.",
      highlights: [
        "સ્ટેન્ડઅપ, ડેડલાઇન અને ઓફિસ કલ્ચરની રમૂજી વાતો",
        "શોર્ટ-ફોર્મ કોમેડી રીલ્સ અને કાર્યસ્થળના હળવા અવલોકનો",
        "Instagram (@corporate.unfiltered29) પર સ્વતંત્ર સર્જનાત્મક પહેલ",
      ],
      pillars: [
        {
          title: "રિલેટેબલ ઓફિસ જીવન",
          detail: "રોજિંદી મીટિંગ્સ, ડેડલાઇન અને ઓફિસની ક્ષણોને મનોરંજક કોમેડીમાં ફેરવવી.",
        },
        {
          title: "AI અને વિઝ્યુઅલ સ્ટોરીટેલિંગ",
          detail: "Instagram રીલ્સ માટે આકર્ષક હુક્સ, શાર્પ એડિટિંગ અને સર્જનાત્મક AI વિઝ્યુઅલ્સ.",
        },
        {
          title: "સાચું હાસ્ય",
          detail: "ટીમ ભાવના અને રોજિંદા જીવન સાથે જોડાયેલી નિખાલસ રજૂઆત.",
        },
      ],
      externalLinkLabels: {
        "corporate-unfiltered-ig": {
          label: "Instagram પર @corporate.unfiltered29 ફોલો કરો",
        },
      },
    },
    "lifestyle-adventures": {
      shortTitle: "કામથી પર જીવન",
      title: "Life Beyond Work",
      categoryLabel: "08 · પ્રવાસ, ડ્રાઇવિંગ, કુકિંગ અને ડાન્સિંગ",
      tagline: "ખુલ્લા રસ્તા · રસોઈ કળા · લય અને ગતિ",
      headline: "હાઇવે પ્રવાસ, વાનગીઓ, નૃત્ય અને નવા અનુભવોથી ઊર્જા મેળવવી",
      description:
        "ટેકનોલોજી અને પ્રોજેક્ટ સમયપત્રક ઉપરાંત, નવા સ્થળોની મુલાકાત, કાર ડ્રાઇવિંગ અને ટુ-વ્હીલર રાઇડિંગ, રસોડામાં નવા પ્રયોગો અને મુક્તપણે નૃત્ય કરવું જીવનને જીવંત રાખે છે.",
      highlights: [
        "નવા સ્થળોનો પ્રવાસ અને વીકએન્ડ રોડ ટ્રિપ્સ",
        "કાર ડ્રાઇવિંગ અને ટુ-વ્હીલર રાઇડિંગનો આત્મવિશ્વાસ અને આનંદ",
        "ઘરે નવી વાનગીઓ બનાવવી અને ઉત્સાહપૂર્ણ નૃત્ય અભિવ્યક્તિ",
      ],
      passionDetails: {
        travel: {
          title: "પ્રવાસ અને નવા સ્થળોની શોધ",
          subtitle: "દરિયાકિનારા, જીવંત શહેરો, સ્થાનિક સંસ્કૃતિ અને કુદરતી સૌંદર્ય.",
          tag: "પ્રવાસ",
          mediaLabel: "Instagram પર પ્રવાસ વાર્તાઓ જુઓ",
        },
        reels: {
          title: "રોડ ટ્રિપ્સ અને ચોમાસુ રીલ્સ",
          subtitle: "ખુલ્લા હાઇવે, અમદાવાદનો વરસાદ અને યાદગાર સફરની ક્લિપ્સ.",
          tag: "રોડ ટ્રિપ્સ",
          mediaLabel: "અમદાવાદ વરસાદ રીલ જુઓ",
        },
        driving: {
          title: "કાર ડ્રાઇવિંગ અને ટુ-વ્હીલર રાઇડિંગ",
          subtitle: "લાંબી ડ્રાઇવ પર શાંત એકાગ્રતા અને ટુ-વ્હીલર સવારીનો આનંદ.",
          tag: "ડ્રાઇવિંગ અને રાઇડિંગ",
          mediaLabel: "Instagram પર ડ્રાઇવ અને રાઇડ રીલ્સ જુઓ",
        },
        cooking: {
          title: "કુકિંગ અને રેસીપી પ્રયોગો",
          subtitle: "ફ્યુઝન નાસ્તાથી લઈને પરિવાર સાથે માણવા જેવી સ્વાદિષ્ટ વાનગીઓ.",
          tag: "કુકિંગ",
          mediaLabel: "ચેનલ સર્જનો જુઓ",
        },
        dancing: {
          title: "ડાન્સિંગ અને મૂવમેન્ટ",
          subtitle: "સંગીત, ઉત્સાહ અને શુદ્ધ આનંદને નૃત્ય રીલ્સ દ્વારા માણવો.",
          tag: "ડાન્સિંગ",
          mediaLabel: "YouTube પર ડાન્સ Short જુઓ",
        },
      },
    },
  },
};

export function getLocalizedCreativeVentures(locale: Locale): CreativeVentureItem[] {
  if (locale === "en") return CREATIVE_VENTURES_DATA;
  const overrides = CREATIVE_VENTURES_TRANSLATIONS[locale];
  if (!overrides) return CREATIVE_VENTURES_DATA;

  return CREATIVE_VENTURES_DATA.map((venture) => {
    const tr = overrides[venture.id];
    if (!tr) return venture;

    return {
      ...venture,
      shortTitle: tr.shortTitle,
      title: tr.title,
      categoryLabel: tr.categoryLabel,
      tagline: tr.tagline,
      headline: tr.headline,
      description: tr.description,
      highlights: tr.highlights,
      pillars: tr.pillars ?? venture.pillars,
      externalLinks: venture.externalLinks?.map((link) => {
        const linkTr = tr.externalLinkLabels?.[link.id];
        if (!linkTr) return link;
        return {
          ...link,
          label: linkTr.label,
          handle: linkTr.handle ?? link.handle,
        };
      }),
      videos: venture.videos?.map((video) => {
        const videoTr = tr.videoSubtitles?.[video.id];
        if (!videoTr) return video;
        return {
          ...video,
          subtitle: videoTr.subtitle,
          tag: videoTr.tag,
        };
      }),
      characters: venture.characters?.map((char) => {
        const charTr = tr.characterDetails?.[char.id];
        if (!charTr) return char;
        return {
          ...char,
          name: charTr.name,
          role: charTr.role,
          description: charTr.description,
        };
      }),
      passions: venture.passions?.map((passion) => {
        const passTr = tr.passionDetails?.[passion.id];
        if (!passTr) return passion;
        return {
          ...passion,
          title: passTr.title,
          subtitle: passTr.subtitle,
          tag: passTr.tag,
          mediaLabel: passTr.mediaLabel ?? passion.mediaLabel,
        };
      }),
    };
  });
}
