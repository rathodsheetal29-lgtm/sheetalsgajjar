import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { HighlightsSection } from "@/components/HighlightsSection";
import { IntroductionSection } from "@/components/IntroductionSection";
import { TechnicalExpertiseSection } from "@/components/TechnicalExpertiseSection";
import { FeaturedProjectsSection } from "@/components/FeaturedProjectsSection";
import { CareerTimelineSection } from "@/components/CareerTimelineSection";
import { CertificationsSection } from "@/components/CertificationsSection";
import { BeyondTechSection } from "@/components/BeyondTechSection";
import { LifeBeyondSection } from "@/components/LifeBeyondSection";
import { SocialMediaSection } from "@/components/SocialMediaSection";
import { ConnectFooter } from "@/components/ConnectFooter";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <HighlightsSection />
        <IntroductionSection />
        <TechnicalExpertiseSection />
        <FeaturedProjectsSection />
        <CareerTimelineSection />
        <CertificationsSection />
        <BeyondTechSection />
        <LifeBeyondSection />
        <SocialMediaSection />
      </main>
      <ConnectFooter />
    </div>
  );
}
