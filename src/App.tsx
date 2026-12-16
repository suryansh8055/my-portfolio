import React, { Component, useState } from "react";
import type { ErrorInfo, ReactNode } from "react";
import { AnimatePresence } from "framer-motion";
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
import { DoomsdayAudioHUD } from "./components/DoomsdayAudioHUD";
import { TacticalCursor } from "./components/TacticalCursor";

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

class PortfolioErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: "",
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || "Unexpected rendering error",
    };
  }

  public componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Portfolio ErrorBoundary caught an error:", error, info);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#040705] text-[#e5e7eb] flex flex-col items-center justify-center p-6 font-mono">
          <div className="max-w-md w-full border border-[#00df81]/50 bg-[#0a0c0a] p-6 rounded-lg text-center space-y-4">
            <div className="text-[#00ff66] text-xs uppercase tracking-widest font-bold">
              SYSTEM_RECOVERY // HUD FAILSAFE
            </div>
            <p className="text-sm text-white">
              A temporary HUD rendering fault occurred ({this.state.errorMessage}).
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, errorMessage: "" });
                window.location.reload();
              }}
              className="px-4 py-2 rounded-md bg-[#00df81] text-[#021008] font-bold text-xs uppercase tracking-wider cursor-pointer"
            >
              RELOAD INTERFACE
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const PortfolioContent: React.FC = () => {
  const [booted, setBooted] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#040705] text-[#e5e7eb] selection:bg-[#00ff66]/30 selection:text-white font-sans">
      {/* Cinematic Doomsday Entrance Gate & Audio Unlock */}
      <AnimatePresence mode="wait">
        {!booted && (
          <BootLoader key="doomsday-bootloader" onComplete={() => setBooted(true)} />
        )}
      </AnimatePresence>

      {/* Animated Emerald Fog, Embers, Lightning Arcs, Parallax Grid & Viewport HUD */}
      <CosmicBackground />

      {/* Top Glassmorphic HUD Navbar */}
      <Navbar />

      {/* Main Single-Page Portfolio Content */}
      <main className="relative z-10 flex flex-col opacity-100 visible">
        <Hero />
        <BentoGrid />
        <Projects />
        <ExperienceTimeline />
        <Certifications />
        <ContactFooter />
      </main>

      {/* Persistent Floating Sound ON / OFF HUD Control */}
      <DoomsdayAudioHUD />

      {/* Custom Desktop HUD Tactical Reticle Cursor */}
      <TacticalCursor />

      {/* Interactive Modals & System Overlays */}
      <CommandPalette />
      <ResumeModal />
      <ProjectModal />
      <ToastContainer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <PortfolioErrorBoundary>
      <ZeroGravityProvider>
        <PortfolioContent />
      </ZeroGravityProvider>
    </PortfolioErrorBoundary>
  );
};

export default App;
