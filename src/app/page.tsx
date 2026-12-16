import dynamic from "next/dynamic";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { HighlightsSection } from "@/components/HighlightsSection";
import { IntroductionSection } from "@/components/IntroductionSection";
import { WorkPhilosophySection } from "@/components/WorkPhilosophySection";
import { TechnicalExpertiseSection } from "@/components/TechnicalExpertiseSection";
import { SocialMediaSection } from "@/components/SocialMediaSection";

const CareerTimelineSection = dynamic(() =>
  import("@/components/CareerTimelineSection").then((m) => m.CareerTimelineSection)
);
const FeaturedProjectsSection = dynamic(() =>
  import("@/components/FeaturedProjectsSection").then((m) => m.FeaturedProjectsSection)
);
const CertificationsSection = dynamic(() =>
  import("@/components/CertificationsSection").then((m) => m.CertificationsSection)
);
const SpecialMomentsSection = dynamic(() =>
  import("@/components/SpecialMomentsSection").then((m) => m.SpecialMomentsSection)
);
const BeyondTechSection = dynamic(() =>
  import("@/components/BeyondTechSection").then((m) => m.BeyondTechSection)
);
const ConnectFooter = dynamic(() =>
  import("@/components/ConnectFooter").then((m) => m.ConnectFooter)
);

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-xl focus:bg-accent focus:px-5 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-accent-ink focus:shadow-xl focus:ring-2 focus:ring-champagne"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <HeroSection />
        <HighlightsSection />
        <IntroductionSection />
        <WorkPhilosophySection />
        <CareerTimelineSection />
        <TechnicalExpertiseSection />
        <FeaturedProjectsSection />
        <CertificationsSection />
        <SpecialMomentsSection />
        <BeyondTechSection />
        <SocialMediaSection />
      </main>
      <ConnectFooter />
    </div>
  );
}
