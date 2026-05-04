import { AboutPreview } from "@/sections/about-preview";
import { ContactCta } from "@/sections/contact-cta";
import { HeroSection } from "@/sections/hero-section";
import { PortfolioPreview } from "@/sections/portfolio-preview";
import { ResumePreview } from "@/sections/resume-preview";
import ReactGA from "react-ga4";

ReactGA.initialize("G-XG3E36PM2H");

// ReactGA.send({ hitType: "pageview", page: window.location.pathname });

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
