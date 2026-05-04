import { AboutPreview } from "@/sections/about-preview";
import { ContactCta } from "@/sections/contact-cta";
import { HeroSection } from "@/sections/hero-section";
import { PortfolioPreview } from "@/sections/portfolio-preview";
import { ResumePreview } from "@/sections/resume-preview";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutPreview />
      <ResumePreview />
      <PortfolioPreview />
      <ContactCta />
    </>
  );
}
