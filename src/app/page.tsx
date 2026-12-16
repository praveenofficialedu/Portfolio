import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { CaseStudiesSection } from "@/components/CaseStudiesSection";
import { DesignGallerySection } from "@/components/DesignGallerySection";
import { SkillsAndExperience } from "@/components/SkillsAndExperience";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <MarqueeStrip />
        <CaseStudiesSection />
        <DesignGallerySection />
        <SkillsAndExperience />
      </main>
      <ContactFooter />
    </div>
  );
}
