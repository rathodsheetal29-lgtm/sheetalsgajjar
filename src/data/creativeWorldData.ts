import type { CreativeVentureItem } from "@/types/portfolio";

/**
 * Editable single source of truth for Phase 7 – Creative World & Personal Ventures.
 * Organized cleanly into 7 distinct creative initiatives (with Corporate Unfiltered
 * also featured in its dedicated showcase directly below):
 * 1. KidsPro (Independent kids digital product & app initiative)
 * 2. Rishi & The Magic Bag (Children's animated storytelling & YouTube channel)
 * 3. YouTube, Instagram & Content Creation
 * 4. Music & Songwriting
 * 5. AI Tools & Creative Experiments
 * 6. Photography, Videography & Video Editing
 * 7. Travel, Road Trips, Driving, Cooking & Dancing
 */
export const CREATIVE_VENTURES_DATA: CreativeVentureItem[] = [
  {
    id: "kidspro",
    shortTitle: "KidsPro",
    title: "KidsPro",
    categoryLabel: "01 · Kids Digital Product Initiative",
    tagline: "Independent Kids App · Pre-Launch Journey",
    headline: "Designing an Independent Digital Learning App Built for Curious Young Minds",
    description:
      "KidsPro is my independent kids-focused digital product and app initiative currently in its pre-launch journey—crafted around intuitive child-friendly UX, foundational early-learning modules, and safe, engaging screen time.",
    accentGradient: "from-sky-500/25 via-blue-600/15 to-emerald-500/20",
    pillGradient: "from-sky-500 via-blue-600 to-emerald-500",
    borderGlow: "hover:border-sky-400/60",
    badgeTextClass: "text-sky-700 dark:text-cyan-300",
    iconKey: "kidspro",
    highlights: [
      "Independent kids-focused digital product & mobile app vision",
      "Child-first UI/UX with interactive early-learning activity flows",
      "Pre-launch product planning, content architecture & safety focus",
    ],
    pillars: [
      {
        title: "Product Vision & Child-First UX",
        detail:
          "Crafting bright, distraction-free mobile interactions with approachable navigation, clear visual cues, and encouraging feedback loops.",
      },
      {
        title: "Interactive Learning Modules",
        detail:
          "Structuring playful early-learning blocks across letters, numbers, shape recognition, and curiosity-led discovery for young learners.",
      },
      {
        title: "Pre-Launch Product Roadmap",
        detail:
          "Bringing real mobile product leadership into an independent consumer app concept—shaping flows, content strategy, and launch readiness.",
      },
    ],
    externalLinks: [
      // Replace this email inquiry URL with your live KidsPro website or app store URL upon launch
      {
        id: "kidspro-inquiry",
        label: "Connect About KidsPro (Pre-Launch)",
        handle: "Pre-Launch · Early Access",
        url: "mailto:rathodsheetal29@gmail.com?subject=KidsPro%20App%20Initiative%20Inquiry",
        platform: "email",
      },
    ],
  },
  {
    id: "rishi-magic-bag",
    shortTitle: "Rishi & The Magic Bag",
    title: "Rishi & The Magic Bag",
    categoryLabel: "02 · Children's Storytelling & YouTube",
    tagline: "Animated Kids Series · Original Cast",
    headline: "Bringing मस्ती भी, सीखना भी Alive Through Animated Character Storytelling",
    description:
      "My independent children's storytelling and animated YouTube content project where curious Rishi, his loving Mom, and the sparkling Magic Bag explore toys, fruits, numbers, and colors through warm Hindi-English adventures.",
    accentGradient: "from-amber-500/25 via-purple-600/18 to-cyan-500/20",
    pillGradient: "from-amber-500 via-fuchsia-500 to-indigo-600",
    borderGlow: "hover:border-amber-400/60",
    badgeTextClass: "text-amber-700 dark:text-amber-300",
    iconKey: "rishi-magic-bag",
    highlights: [
      "Original animated storytelling concept built around playful curiosity",
      "Established cast continuity: Rishi, Mom & the sparkling Magic Bag",
      "Published animated episodes on YouTube (@rishimagicbag03)",
    ],
    pillars: [
      {
        title: "Storytelling Concept",
        detail:
          "Bilingual Hindi-English episodes built around everyday childhood wonder—making numbers, colors, fruits, and sharing fun to explore.",
      },
      {
        title: "Cast & Visual Identity",
        detail:
          "Preserving consistent character design across scenes—Rishi in his cobalt cap and yellow vest alongside Mom and his expressive Magic Bag.",
      },
      {
        title: "YouTube Channel Production",
        detail:
          "Scripting engaging plots, directing animated scenes, and publishing complete episodes for families on YouTube.",
      },
    ],
    characters: [
      {
        id: "rishi",
        name: "Rishi",
        role: "Curious Young Explorer",
        description:
          "Signature cobalt-blue cap and sunny yellow vest—eager to explore fruits, toys, numbers, and colors.",
        badgeGradient: "from-sky-500 to-amber-400",
      },
      {
        id: "mom",
        name: "Mom",
        role: "Warm Storyteller & Guide",
        description:
          "Joyful mentor with long dark hair turning everyday moments into warm, memorable learning adventures.",
        badgeGradient: "from-fuchsia-500 to-purple-600",
      },
      {
        id: "magic-bag",
        name: "Magic Bag",
        role: "Sparkling Companion",
        description:
          "Expressive blue animated backpack with big curious eyes and a golden star emblem packed with surprises.",
        badgeGradient: "from-blue-600 to-cyan-400",
      },
    ],
    externalLinks: [
      {
        id: "rishi-youtube",
        label: "Open Rishi & The Magic Bag on YouTube",
        handle: "@rishimagicbag03",
        url: "https://youtube.com/@rishimagicbag03?feature=shared",
        platform: "youtube",
      },
    ],
    videos: [
      {
        id: "ep-3",
        title: "Rishi और Magic Bag के Magic Toys | Episode 3",
        subtitle: "Funny Kids Story featuring Rishi, Mom, Magic Bag & playful toy vehicles.",
        youtubeUrl: "https://www.youtube.com/watch?v=b35Cx4JEOis",
        thumbnailUrl: "https://i.ytimg.com/vi/b35Cx4JEOis/hqdefault.jpg",
        tag: "Episode 3 · YouTube",
      },
      {
        id: "ep-2",
        title: "Rishi और Magic Bag के Talking Fruits | Episode 2",
        subtitle: "Learn fruits & healthy benefits together with Rishi, Mom & Magic Bag.",
        youtubeUrl: "https://www.youtube.com/watch?v=4lsPl4DvdlQ",
        thumbnailUrl: "https://i.ytimg.com/vi/4lsPl4DvdlQ/hqdefault.jpg",
        tag: "Episode 2 · YouTube",
      },
      {
        id: "ep-1",
        title: "Rishi और जादुई School Bag | Learn Numbers & Colors",
        subtitle: "The debut story introducing Rishi and his Magic Bag at school.",
        youtubeUrl: "https://www.youtube.com/watch?v=lYXejJgImT4",
        thumbnailUrl: "https://i.ytimg.com/vi/lYXejJgImT4/hqdefault.jpg",
        tag: "Episode 1 · YouTube",
      },
    ],
  },
  {
    id: "content-creation",
    shortTitle: "YouTube & Instagram",
    title: "YouTube, Instagram & Content Creation",
    categoryLabel: "03 · Creator Studio & Social Media",
    tagline: "YouTube · Instagram · AI Comedy Reels",
    headline: "Workplace Satire, Candid Reels & Personal Storytelling Across Platforms",
    description:
      "Bringing ideas to life across my personal YouTube channel (@sheetalsrathodgajjar518), personal Instagram (@sheetal1229), and my workplace humor project Corporate Unfiltered (@corporate.unfiltered29).",
    accentGradient: "from-rose-500/25 via-purple-600/20 to-amber-500/20",
    pillGradient: "from-rose-500 via-purple-600 to-amber-500",
    borderGlow: "hover:border-rose-400/60",
    badgeTextClass: "text-rose-700 dark:text-rose-300",
    iconKey: "content-creation",
    highlights: [
      "Corporate Unfiltered: AI-generated workplace comedy reels & relatable sprint humour",
      "Personal YouTube channel sharing celebration vlogs, office culture & Shorts",
      "Personal Instagram capturing daily reels, humor & candid visual moments",
    ],
    pillars: [
      {
        title: "Corporate Unfiltered (@corporate.unfiltered29)",
        detail:
          "My funny, relatable creative project poking light-hearted fun at standups, shifting scopes, client calls & AI-generated workplace reels.",
      },
      {
        title: "Personal YouTube (@sheetalsrathodgajjar518)",
        detail:
          "Sharing music releases, workplace celebrations, festive performances, relatable comedy clips & everyday creative experiments.",
      },
      {
        title: "Instagram Reels (@sheetal1229)",
        detail:
          "Expressive short-form reels celebrating humour, life transitions, music moods, and personal milestones.",
      },
    ],
    externalLinks: [
      {
        id: "corp-ig",
        label: "Corporate Unfiltered on Instagram",
        handle: "@corporate.unfiltered29",
        url: "https://www.instagram.com/corporate.unfiltered29",
        platform: "instagram",
      },
      {
        id: "personal-yt",
        label: "Personal YouTube Channel",
        handle: "@sheetalsrathodgajjar518",
        url: "https://www.youtube.com/@sheetalsrathodgajjar518",
        platform: "youtube",
      },
      {
        id: "personal-ig",
        label: "Personal Instagram Profile",
        handle: "@sheetal1229",
        url: "https://www.instagram.com/sheetal1229",
        platform: "instagram",
      },
    ],
    videos: [
      {
        id: "yt-thursday",
        title: "Thursday Thrills at Albiorix Technology | Fun & Games",
        subtitle: "Workplace team games, energy, and authentic office fun.",
        youtubeUrl: "https://www.youtube.com/watch?v=cf7-3sDJQ1E",
        thumbnailUrl: "https://i.ytimg.com/vi/cf7-3sDJQ1E/hqdefault.jpg",
        tag: "Workplace & Team",
      },
      {
        id: "yt-aug15",
        title: "15 August Song Dance Celebration",
        subtitle: "Festive independence celebration & group performance.",
        youtubeUrl: "https://www.youtube.com/watch?v=NAxbcXs4kuo",
        thumbnailUrl: "https://i.ytimg.com/vi/NAxbcXs4kuo/hqdefault.jpg",
        tag: "Celebration & Dance",
      },
      {
        id: "yt-funny",
        title: "To kya aap ne bhi ye kiya?",
        subtitle: "Playful office humor video published on YouTube.",
        youtubeUrl: "https://www.youtube.com/watch?v=3NcxPmCTd8Q",
        thumbnailUrl: "https://i.ytimg.com/vi/3NcxPmCTd8Q/hqdefault.jpg",
        tag: "Office Humor",
      },
      {
        id: "yt-7crore",
        title: "7 Crore | Comedy Reel",
        subtitle: "Short-form expression & comedic lip-sync YouTube Short.",
        youtubeUrl: "https://www.youtube.com/shorts/s6R7Jz4qEi4",
        thumbnailUrl: "https://i.ytimg.com/vi/s6R7Jz4qEi4/hqdefault.jpg",
        tag: "YouTube Short",
      },
    ],
  },
  {
    id: "music-songwriting",
    shortTitle: "Music & Songwriting",
    title: "Music & Songwriting",
    categoryLabel: "04 · Sound, Lyrics & Suno",
    tagline: "Songwriting · Suno Experiments · Lyric Videos",
    headline: "Turning Emotion & Stories into Original Lyrics, Suno Melodies & Music Videos",
    description:
      "My musical creative journey combining original Hindi lyric writing, Suno AI vocal & instrumentation experiments, and atmospheric cinematic music videos shared on YouTube.",
    accentGradient: "from-violet-600/25 via-fuchsia-500/20 to-indigo-600/25",
    pillGradient: "from-violet-600 via-fuchsia-500 to-cyan-500",
    borderGlow: "hover:border-violet-400/60",
    badgeTextClass: "text-violet-700 dark:text-fuchsia-300",
    iconKey: "music-songwriting",
    highlights: [
      "Original Hindi songwriting rooted in nostalgia & emotion",
      "Melody & arrangement exploration using Suno AI",
      "Full AI-assisted romantic music videos published on YouTube",
    ],
    pillars: [
      {
        title: "Original Lyric Writing",
        detail:
          "Penning poetic hooks, romantic narratives, and conversational verses inspired by human feelings and memories.",
      },
      {
        title: "Suno Music Production",
        detail:
          "Experimenting with instrumentation, rhythm, vocal phrasing, and musical moods in Suno to match each lyric.",
      },
      {
        title: "Cinematic Music Videos",
        detail:
          "Directing atmospheric visual storytelling and synced lyric sequences to accompany each song release.",
      },
    ],
    externalLinks: [
      {
        id: "music-yt",
        label: "Listen & Watch on YouTube",
        handle: "@sheetalsrathodgajjar518",
        url: "https://www.youtube.com/@sheetalsrathodgajjar518",
        platform: "youtube",
      },
    ],
    videos: [
      {
        id: "song-raat",
        title: "Raat Ke Bahaane | Official Music Video 2026",
        subtitle: "Original Hindi romantic love song paired with cinematic visual storytelling.",
        youtubeUrl: "https://www.youtube.com/watch?v=OPMGjTpVaN8",
        thumbnailUrl: "https://i.ytimg.com/vi/OPMGjTpVaN8/hqdefault.jpg",
        tag: "Music Video 2026",
      },
      {
        id: "song-yaadein",
        title: "Woh Yaadein, Yeh Saath | Hindi Romantic Song",
        subtitle: "AI-assisted romantic music video exploring heartfelt nostalgia.",
        youtubeUrl: "https://www.youtube.com/watch?v=qWbnqD6SqZk",
        thumbnailUrl: "https://i.ytimg.com/vi/qWbnqD6SqZk/hqdefault.jpg",
        tag: "AI Music Experiment",
      },
      {
        id: "song-aajbhi",
        title: "Aaj bhi kabhi yaad aa jaate hain woh din",
        subtitle: "Nostalgic Hindi lyrical song expression published on YouTube.",
        youtubeUrl: "https://www.youtube.com/watch?v=P-VHFF94xbU",
        thumbnailUrl: "https://i.ytimg.com/vi/P-VHFF94xbU/hqdefault.jpg",
        tag: "Lyric Release",
      },
    ],
  },
  {
    id: "ai-experiments",
    shortTitle: "AI & Creative Lab",
    title: "AI Tools & Creative Experiments",
    categoryLabel: "05 · Generative AI Playground",
    tagline: "Image · Video · Animation · Prompt Craft",
    headline: "Exploring Modern AI Tools as a Multi-Disciplinary Creative Studio",
    description:
      "Using Generative AI hands-on for visual art, animated storytelling, music composition, comedy reels, and structured prompt engineering across my personal ventures.",
    accentGradient: "from-cyan-500/25 via-blue-600/20 to-violet-600/25",
    pillGradient: "from-cyan-500 via-blue-600 to-violet-600",
    borderGlow: "hover:border-cyan-400/60",
    badgeTextClass: "text-cyan-700 dark:text-cyan-300",
    iconKey: "ai-experiments",
    highlights: [
      "Character-consistent illustration & multi-scene visual storytelling",
      "Generative AI video & animated kids sequences for Rishi & Magic Bag",
      "Suno AI music workflows paired with structured prompt engineering",
    ],
    pillars: [
      {
        title: "Image Creation",
        detail:
          "Crafting stylised 2.5D characters, storybook scenes, and cohesive visual identities with lighting and framing control.",
      },
      {
        title: "Video Generation",
        detail:
          "Transforming scripts and lyric moods into expressive AI video sequences for Corporate Unfiltered and music releases.",
      },
      {
        title: "Animation Workflows",
        detail:
          "Maintaining recognizable cast continuity for Rishi, Mom & Magic Bag across episodes.",
      },
      {
        title: "Creative Storytelling",
        detail:
          "Ideating relatable workplace humour, children's moral fables, and bilingual scripts.",
      },
      {
        title: "Content Production",
        detail:
          "Uniting AI visuals, audio mixes, subtitles, and pacing into publish-ready YouTube and Instagram formats.",
      },
      {
        title: "Prompt Engineering",
        detail:
          "Designing layered prompt templates that preserve style, proportions, and emotional tone.",
      },
    ],
  },
  {
    id: "visual-production",
    shortTitle: "Photo & Video Craft",
    title: "Photography, Videography & Video Editing",
    categoryLabel: "06 · Visual Lens & Post-Production",
    tagline: "Camera Framing · Cinematography · Editing",
    headline: "Framing Authentic Moments, Light & Rhythm from Capture to Final Cut",
    description:
      "Beyond software delivery, I love stepping behind the camera—composing natural-light shots, filming spontaneous street and monsoon clips, and cutting music-synced reels and lyric videos.",
    accentGradient: "from-indigo-600/25 via-sky-500/20 to-purple-600/25",
    pillGradient: "from-indigo-600 via-sky-500 to-purple-600",
    borderGlow: "hover:border-indigo-400/60",
    badgeTextClass: "text-indigo-700 dark:text-sky-300",
    iconKey: "visual-production",
    highlights: [
      "Candid mobile & camera photography exploring framing & mood",
      "Short-form videography for events, monsoon evenings & travel",
      "Beat-synced mobile video editing, color mood & subtitle pacing",
    ],
    pillars: [
      {
        title: "Photography & Lighting",
        detail:
          "Observing natural color, silhouettes, architecture, and human expressions to capture stories in a single frame.",
      },
      {
        title: "Mobile Videography",
        detail:
          "Shooting candid celebrations, monsoon streets, and behind-the-scenes clips with fluid storytelling movement.",
      },
      {
        title: "Video Editing & Pacing",
        detail:
          "Assembling cuts, transitions, lyric overlays, and audio sync into crisp short-form reels and full music videos.",
      },
    ],
    externalLinks: [
      {
        id: "visual-yt",
        label: "Watch Edited Videos on YouTube",
        handle: "@sheetalsrathodgajjar518",
        url: "https://www.youtube.com/@sheetalsrathodgajjar518",
        platform: "youtube",
      },
      {
        id: "visual-ig",
        label: "See Visual Feed on Instagram",
        handle: "@sheetal1229",
        url: "https://www.instagram.com/sheetal1229",
        platform: "instagram",
      },
    ],
  },
  {
    id: "corporate-unfiltered",
    shortTitle: "Corporate Unfiltered",
    title: "Corporate Unfiltered",
    categoryLabel: "07 · Workplace Comedy & Reels",
    tagline: "@corporate.unfiltered29 · Office Humor",
    headline: "Office Life. Real Stories. Unfiltered Fun Across Instagram Reels",
    description:
      "My dedicated social media project sharing relatable corporate life, funny office moments, colleague banter, sprint-day reality, and workplace humor through short-form Instagram reels.",
    accentGradient: "from-rose-500/25 via-amber-500/18 to-purple-600/25",
    pillGradient: "from-amber-500 via-rose-500 to-purple-600",
    borderGlow: "hover:border-rose-400/60",
    badgeTextClass: "text-rose-700 dark:text-rose-300",
    iconKey: "corporate-unfiltered",
    highlights: [
      "Relatable corporate culture stories, standups & colleague moments",
      "Short-form comedy reels and witty workplace observations",
      "Independent personal brand hosted on Instagram (@corporate.unfiltered29)",
    ],
    pillars: [
      {
        title: "Relatable Office Life",
        detail:
          "Turning everyday standups, deadline energy, and office hallway moments into crisp, entertaining comedy.",
      },
      {
        title: "AI & Visual Storytelling",
        detail:
          "Combining expressive hooks, sharp editing, and experimental AI visuals tailored for Instagram Reels.",
      },
      {
        title: "Authentic Humor",
        detail:
          "Keeping observations warm, witty, and grounded in real team camaraderie.",
      },
    ],
    externalLinks: [
      {
        id: "corporate-unfiltered-ig",
        label: "Follow @corporate.unfiltered29 on Instagram",
        handle: "@corporate.unfiltered29",
        url: "https://www.instagram.com/corporate.unfiltered29",
        platform: "instagram",
      },
    ],
  },
  {
    id: "lifestyle-adventures",
    shortTitle: "Life Beyond Work",
    title: "Life Beyond Work",
    categoryLabel: "08 · Travel, Driving, Cooking & Dancing",
    tagline: "Open Roads · Culinary Joy · Movement",
    headline: "Recharging Through Highways, Recipes, Rhythm & Spontaneous Adventures",
    description:
      "Outside technology and production timelines, life is energized by exploring new places, taking the wheel or riding on two wheels, cooking experimental dishes, and dancing wholeheartedly.",
    accentGradient: "from-emerald-500/20 via-blue-600/15 to-amber-500/20",
    pillGradient: "from-emerald-500 via-cyan-500 to-amber-500",
    borderGlow: "hover:border-emerald-400/60",
    badgeTextClass: "text-emerald-700 dark:text-emerald-300",
    iconKey: "lifestyle-adventures",
    highlights: [
      "Travelling & weekend road trips exploring fresh scenery",
      "Confidence and joy behind the wheel & on two-wheelers",
      "Experimental home cooking & energetic dance expression",
    ],
    passions: [
      {
        id: "travel",
        title: "Travel & Exploring New Places",
        subtitle: "Discovering coastal views, vibrant cities, local culture & scenic escapes.",
        tag: "Travel",
        gradient: "from-cyan-500/25 via-blue-600/20 to-indigo-700/25",
        iconKey: "travel",
        mediaUrl: "https://www.instagram.com/sheetal1229",
        mediaLabel: "Follow travel stories on Instagram",
      },
      {
        id: "reels",
        title: "Road Trips & Monsoon Reels",
        subtitle: "Capturing open highways, Ahmedabad rains & spontaneous road adventures.",
        tag: "Road Trips",
        gradient: "from-teal-500/25 via-emerald-500/15 to-cyan-500/25",
        iconKey: "reels",
        mediaUrl: "https://www.youtube.com/shorts/tfRaTfNc-ak",
        mediaLabel: "Watch Ahmedabad rain reel",
      },
      {
        id: "driving",
        title: "Car Driving & Two-Wheeler Riding",
        subtitle: "Finding calm clarity on long drives and carefree two-wheeler spins.",
        tag: "Driving & Riding",
        gradient: "from-sky-500/25 via-indigo-600/20 to-blue-700/25",
        iconKey: "driving",
        mediaUrl: "https://www.instagram.com/sheetal1229",
        mediaLabel: "See drive & ride reels on Instagram",
      },
      {
        id: "cooking",
        title: "Cooking & Recipe Experiments",
        subtitle: "Trying flavourful dishes—from fusion snacks to comforting family meals.",
        tag: "Cooking",
        gradient: "from-amber-500/25 via-orange-500/15 to-rose-500/20",
        iconKey: "cooking",
        mediaUrl: "https://www.youtube.com/@sheetalsrathodgajjar518",
        mediaLabel: "View channel creations",
      },
      {
        id: "dancing",
        title: "Dancing & Movement",
        subtitle: "Celebrating music, high spirit & pure joy through dance reels.",
        tag: "Dancing",
        gradient: "from-fuchsia-500/25 via-purple-600/20 to-pink-500/20",
        iconKey: "dancing",
        mediaUrl: "https://www.youtube.com/shorts/uBCIvYC8TtY",
        mediaLabel: "Watch dance Short on YouTube",
      },
    ],
  },
];
