import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  JetBrains_Mono,
  Noto_Sans_Devanagari,
  Noto_Sans_Gujarati,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { MotionRoot } from "@/components/MotionRoot";
import "./globals.css";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const cormorantDisplay = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
});

const notoGujarati = Noto_Sans_Gujarati({
  variable: "--font-gujarati",
  subsets: ["gujarati"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
});

const SITE_URL = "https://sheetalsgajjar.com";
const SEO_TITLE = "Sheetal Gajjar | Mobile Project Manager & Technical Project Manager";
const SEO_DESCRIPTION =
  "Portfolio of Sheetal Gajjar — Mobile Project Manager and Technical Project Manager with 13+ years in IT and 3.6+ years leading Android and iOS Development, Flutter & cross-platform Mobile App Delivery Management in Ahmedabad, India.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  alternates: {
    canonical: SITE_URL,
  },
  keywords: [
    "Sheetal Gajjar",
    "Mobile Project Manager",
    "Technical Project Manager",
    "Mobile App Development",
    "Flutter Project Manager",
    "Android and iOS Development",
    "Mobile App Delivery Management",
    "Agile Delivery Leadership",
    "Ahmedabad",
  ],
  authors: [{ name: "Sheetal Gajjar", url: SITE_URL }],
  creator: "Sheetal Gajjar",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: SITE_URL,
    siteName: "Sheetal Gajjar Portfolio",
    locale: "en_IN",
    alternateLocale: ["hi_IN", "gu_IN"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
  },
};

const jsonLdSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Sheetal Gajjar",
      url: SITE_URL,
      jobTitle: "Mobile Project Manager",
      description:
        "Mobile Project Manager and Technical Project Manager based in Ahmedabad, India (originally from Surat), with 13+ years of IT experience and 3.6+ years leading Mobile App Delivery Management across Android, iOS, Flutter, and React Native.",
      email: "mailto:rathodsheetal29@gmail.com",
      worksFor: {
        "@type": "Organization",
        name: "Albiorix Technology Pvt. Ltd.",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ahmedabad",
        addressRegion: "Gujarat",
        addressCountry: "IN",
      },
      knowsAbout: [
        "Mobile Project Management",
        "Mobile App Delivery Management",
        "Android and iOS Development",
        "Flutter",
        "React Native",
        "Kotlin",
        "Agile",
        "Scrum",
        "Generative AI",
      ],
      sameAs: [
        "https://www.linkedin.com/in/sheetal-rathod-4181a76a/",
        "https://www.instagram.com/sheetal1229",
        "https://www.youtube.com/@sheetalsrathodgajjar518",
        "https://youtube.com/@rishimagicbag03?feature=shared",
        "https://www.instagram.com/corporate.unfiltered29",
      ],
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: SEO_TITLE,
      description: SEO_DESCRIPTION,
      mainEntity: {
        "@id": `${SITE_URL}/#person`,
      },
    },
  ],
};

const themeInitScript = `
  (function() {
    try {
      var saved = localStorage.getItem('sheetal-portfolio-theme');
      var theme = (saved === 'light' || saved === 'dark')
        ? saved
        : (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
      document.documentElement.classList.remove('light', 'dark');
      document.documentElement.classList.add(theme);
      document.documentElement.dataset.theme = theme;
    } catch (e) {}
  })();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakartaSans.variable} ${cormorantDisplay.variable} ${jetbrainsMono.variable} ${notoDevanagari.variable} ${notoGujarati.variable} dark h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col selection:bg-blue-500/30 selection:text-blue-200">
        <ThemeProvider>
          <LanguageProvider>
            <MotionRoot>{children}</MotionRoot>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
