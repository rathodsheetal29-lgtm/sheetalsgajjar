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
});

const cormorantDisplay = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
});

const notoGujarati = Noto_Sans_Gujarati({
  variable: "--font-gujarati",
  subsets: ["gujarati"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Sheetal Gajjar | Technical Project Manager – Mobile Delivery",
  description:
    "Personal portfolio of Sheetal Gajjar — Technical Project Manager with 12+ years leading Android, iOS & Cross-Platform teams while exploring creativity beyond technology.",
  keywords: [
    "Sheetal Gajjar",
    "Technical Project Manager",
    "Mobile Delivery",
    "Android",
    "iOS",
    "Cross-Platform",
    "Agile Leadership",
    "Portfolio",
  ],
  authors: [{ name: "Sheetal Gajjar" }],
  openGraph: {
    title: "Sheetal Gajjar | Technical Project Manager – Mobile Delivery",
    description:
      "Bridging technology, people and business goals to transform ideas into successful digital products — while exploring creativity beyond technology.",
    type: "website",
  },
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
