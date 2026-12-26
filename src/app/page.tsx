import { Navbar } from "@/components/navigation/Navbar";
import { HomeSection } from "@/components/sections/HomeSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { TechnologiesSection } from "@/components/sections/TechnologiesSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HomeSection />
        <AboutSection />
        <TechnologiesSection />
        <ProjectsSection />
        <JourneySection />
        <ContactSection />
      </main>
    </>
  );
}
