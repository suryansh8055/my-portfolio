import React, { useState } from "react";
import { ZeroGravityProvider } from "./context/ZeroGravityContext";
import { CosmicBackground } from "./components/CosmicBackground";
import { BootLoader } from "./components/BootLoader";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { BentoGrid } from "./components/BentoGrid";
import { Projects } from "./components/Projects";
import { ExperienceTimeline } from "./components/ExperienceTimeline";
import { Certifications } from "./components/Certifications";
import { ContactFooter } from "./components/ContactFooter";
import { CommandPalette } from "./components/CommandPalette";
import { ResumeModal } from "./components/ResumeModal";
import { ProjectModal } from "./components/ProjectModal";
import { ToastContainer } from "./components/Toast";
import { CharacterCompanion } from "./components/CharacterCompanion";

const PortfolioContent: React.FC = () => {
  const [booted, setBooted] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#EDE2CD] text-[#26170D] selection:bg-[#B92E15]/20 selection:text-[#140B05] font-serif">
      {/* 1.2s Traditional Japanese Bootloader Sequence */}
      {!booted && <BootLoader onComplete={() => setBooted(true)} />}

      {/* Dynamic Cosmic Nebulas & Cursor Spotlight */}
      <CosmicBackground />

      {/* Floating Glassmorphic Dock & Navbar */}
      <Navbar />

      {/* Main Single-Page Journey */}
      <main className="relative z-10 flex flex-col">
        <Hero />
        <BentoGrid />
        <Projects />
        <ExperienceTimeline />
        <Certifications />
        <ContactFooter />
      </main>

      {/* Interactive Overlays & Modals */}
      <CharacterCompanion />
      <CommandPalette />
      <ResumeModal />
      <ProjectModal />
      <ToastContainer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ZeroGravityProvider>
      <PortfolioContent />
    </ZeroGravityProvider>
  );
};

export default App;
