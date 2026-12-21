import MarketSection from "../components/sections/MarketSection";
import HeroSection from "../components/sections/HeroSection";
import DevelopersSection from "../components/sections/DevelopersSection";
import ProjectsSection from "../components/sections/ProjectsSection";
import ValuesSection from "../components/sections/ValuesSection";
import ConsultationSection from "../components/sections/ConsultationSection";
import JourneySection from "../components/sections/JourneySection";
import FaqSection from "../components/sections/FaqSection";
import Footer from "../components/sections/Footer";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <DevelopersSection />
      <ProjectsSection />
      <MarketSection />
      <ValuesSection />
      <ConsultationSection />
      <JourneySection />
      <FaqSection />
      <Footer />
    </main>
  );
}
