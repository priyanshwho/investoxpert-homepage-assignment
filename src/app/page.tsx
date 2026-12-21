import EventsSection from "../components/sections/EventsSection";
import CultureSection from "../components/sections/CultureSection";
import PresenceSection from "../components/sections/PresenceSection";
import TestimonialsSection from "../components/sections/TestimonialsSection";
import { InsightsSection, AwardsSection } from "../components/sections/EditorialSections";
import { ConnectionSection, ConversationSection } from "../components/sections/FinalSections";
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
      <InsightsSection />
      <AwardsSection />
      <ConsultationSection />
      <ValuesSection />
      <PresenceSection />
      <TestimonialsSection />
      <EventsSection />
      <JourneySection />
      <CultureSection />
      <ConnectionSection />
      <ConversationSection />
      <FaqSection />
      <Footer />
    </main>
  );
}
