import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Command,
  Menu,
  X,
  Code2,
  FolderGit2,
  Award,
  Send,
  Atom,
  Zap,
  Briefcase
} from "lucide-react";
import { useZeroGravity } from "../context/ZeroGravityContext";
import { doomsdayAudio } from "../utils/doomsdayAudio";

const NAV_ITEMS = [
  { name: "Overview", href: "#hero", id: "hero", code: "01", icon: Zap },
  { name: "Dossier", href: "#architecture", id: "architecture", code: "02", icon: Code2 },
  { name: "Armory", href: "#projects", id: "projects", code: "03", icon: FolderGit2 },
  { name: "Flight Log", href: "#flightlog", id: "flightlog", code: "04", icon: Briefcase },
  { name: "Vault", href: "#vault", id: "vault", code: "05", icon: Award },
  { name: "Contact", href: "#contact", id: "contact", code: "06", icon: Send },
];

export const Navbar: React.FC = () => {
  const { isZeroG, toggleZeroG, setIsCmdKOpen, setIsResumeOpen } = useZeroGravity();
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = NAV_ITEMS.map((item) => document.getElementById(item.id));
      const scrollPos = window.scrollY + 220;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPos) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-4 xl:top-7 inset-x-0 z-40 flex justify-center px-3 sm:px-6 pointer-events-none select-none">
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-auto doom-armor-shell max-w-5xl w-full shadow-[0_12px_40px_rgba(0,0,0,0.85)]"
      >
        <div className="doom-armor-inner armor-plate px-3.5 sm:px-5 py-1.5 flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand Logo */}
          <a
            href="#hero"
            onMouseEnter={() => doomsdayAudio.playHover()}
            onClick={() => doomsdayAudio.playClick()}
            className="flex items-center shrink-0 group focus:outline-none"
            aria-label="Suryansh Sharma — Back to top"
          >
            <img
              src="./assets/logo-ss.png"
              alt="Suryansh Sharma Logo"
              className="h-9 w-9 sm:h-11 sm:w-11 object-contain rounded-lg transition-all duration-200 group-hover:scale-105 drop-shadow-[0_0_12px_rgba(16,185,129,0.3)] group-hover:drop-shadow-[0_0_18px_rgba(0,255,102,0.6)]"
            />
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 bg-black/40 p-1 rounded-lg border border-white/[0.08]">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onMouseEnter={() => doomsdayAudio.playHover()}
                  onClick={() => doomsdayAudio.playClick()}
                  className={`relative px-3 py-1.5 rounded-md text-xs font-mono transition-all duration-200 flex items-center gap-1.5 ${
                    isActive
                      ? "text-[#00ff66] font-semibold"
                      : "text-[#8ea296] hover:text-white hover:bg-white/[0.04]"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="navDoomsdayActive"
                      className="absolute inset-0 bg-[#00df81]/10 border border-[#00df81]/40 rounded-md shadow-[0_0_12px_rgba(0,223,129,0.2)]"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    />
                  )}
                  <span className="text-[9px] text-[#00df81]/70 relative z-10">{item.code}</span>
                  <span className="relative z-10 uppercase tracking-wider">{item.name}</span>
                </a>
              );
            })}
          </div>

          {/* Action Controls */}
          <div className="flex items-center gap-2">
            {/* Physics / Zero-G Toggle */}
            <button
              onMouseEnter={() => doomsdayAudio.playHover()}
              onClick={toggleZeroG}
              title={isZeroG ? "Restore Gravity Lock" : "Engage Kinetic Zero-G Physics on Skill Cards"}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-md text-[11px] font-mono uppercase tracking-wider border transition-all cursor-pointer ${
                isZeroG
                  ? "border-[#00ff66] bg-[#00df81]/15 text-[#00ff66] shadow-[0_0_16px_rgba(0,255,102,0.3)] font-bold"
                  : "border-emerald-500/30 bg-[#02130a]/80 text-[#e5e7eb] hover:border-[#00df81] hover:text-[#00df81]"
              }`}
            >
              <Atom className={`w-3.5 h-3.5 ${isZeroG ? "animate-spin text-[#00ff66]" : "text-[#00df81]"}`} />
              <span className="hidden sm:inline">{isZeroG ? "Zero-G: ON" : "Zero-G"}</span>
            </button>

            {/* Quick Resume PDF Trigger */}
            <button
              onMouseEnter={() => doomsdayAudio.playHover()}
              onClick={() => {
                doomsdayAudio.playClick();
                setIsResumeOpen(true);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-mono uppercase tracking-wider border border-[#00df81] bg-[#00df81] text-[#021008] font-bold hover:bg-white hover:border-white hover:text-black transition-all shadow-[0_0_16px_rgba(0,223,129,0.28)] cursor-pointer doom-border-beam"
              title="Open Printable Resume PDF"
            >
              <FileText className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Resume PDF</span>
            </button>

            {/* Cmd+K Command Center Trigger */}
            <button
              onMouseEnter={() => doomsdayAudio.playHover()}
              onClick={() => {
                doomsdayAudio.playClick();
                setIsCmdKOpen(true);
              }}
              className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-mono bg-[#02130a] border border-white/[0.1] text-[#8ea296] hover:text-[#00ff66] hover:border-[#00df81]/50 transition-colors cursor-pointer"
              title="Open Command Center (Ctrl+K or ⌘K)"
            >
              <Command className="w-3 h-3 text-[#00df81]" />
              <span className="text-[10px] font-bold">K</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => {
                doomsdayAudio.playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="lg:hidden p-1.5 rounded-md bg-[#02130a] border border-white/[0.12] text-[#e5e7eb] hover:border-[#00df81] hover:text-[#00ff66] transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            className="lg:hidden pointer-events-auto absolute top-20 inset-x-4 doom-armor-shell shadow-2xl z-50"
          >
            <div className="doom-armor-inner armor-plate p-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.08] mb-3">
                <span className="text-xs font-mono font-bold text-[#00df81] uppercase tracking-widest flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#00ff66] animate-pulse" />
                  <span>NAV_DIRECTORY</span>
                </span>
                <button
                  onClick={() => {
                    doomsdayAudio.playClick();
                    setMobileMenuOpen(false);
                    setIsCmdKOpen(true);
                  }}
                  className="text-[10px] font-mono text-[#8ea296] hover:text-[#00ff66] border border-white/10 px-2 py-0.5 rounded"
                >
                  CMD + K
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={() => {
                        doomsdayAudio.playClick();
                        setMobileMenuOpen(false);
                      }}
                      className="p-2.5 rounded-lg bg-[#02130a]/80 border border-emerald-500/20 hover:border-[#00df81] text-xs font-mono text-[#e5e7eb] flex items-center gap-2 transition-colors"
                    >
                      <Icon className="w-3.5 h-3.5 text-[#00df81]" />
                      <span>{item.name}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};