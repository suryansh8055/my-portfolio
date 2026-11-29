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
  Flame,
  Zap,
  Scroll
} from "lucide-react";
import { LeafVillageIcon } from "./Icons";
import { HankoStamp } from "./TraditionalElements";
import { useZeroGravity } from "../context/ZeroGravityContext";

export const Navbar: React.FC = () => {
  const { isZeroG, toggleZeroG, setIsCmdKOpen, setIsResumeOpen } = useZeroGravity();
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Overview", href: "#hero", id: "hero", kanji: "概要", icon: Zap },
    { name: "Jutsu Arsenal", href: "#architecture", id: "architecture", kanji: "術法", icon: Code2 },
    { name: "Missions", href: "#projects", id: "projects", kanji: "任務", icon: FolderGit2 },
    { name: "Flight Log", href: "#flightlog", id: "flightlog", kanji: "経歴", icon: Scroll },
    { name: "Scroll Vault", href: "#vault", id: "vault", kanji: "巻物", icon: Award },
    { name: "Summon", href: "#contact", id: "contact", kanji: "口寄", icon: Send },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPos) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-4 inset-x-0 z-40 flex justify-center px-3 sm:px-6 pointer-events-none">
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-auto relative flex items-center justify-between gap-2 sm:gap-4 px-2 py-1.5 max-w-5xl w-full"
      >
        {/* Left Wooden Roller Spindle of the Unrolled Makimono */}
        <div className="absolute left-0 top-1 bottom-1 w-3 sm:w-4 rounded-l-md scroll-wood-roller flex flex-col justify-between items-center py-1 z-30 shadow-md">
          <div className="w-full h-2 rounded-tl-sm scroll-brass-cap" />
          <div className="w-0.5 h-full bg-hanko/60 my-0.5" />
          <div className="w-full h-2 rounded-bl-sm scroll-brass-cap" />
        </div>

        {/* Right Wooden Roller Spindle of the Unrolled Makimono */}
        <div className="absolute right-0 top-1 bottom-1 w-3 sm:w-4 rounded-r-md scroll-wood-roller flex flex-col justify-between items-center py-1 z-30 shadow-md">
          <div className="w-full h-2 rounded-tr-sm scroll-brass-cap" />
          <div className="w-0.5 h-full bg-hanko/60 my-0.5" />
          <div className="w-full h-2 rounded-br-sm scroll-brass-cap" />
        </div>

        {/* The Unrolled Washi Scroll Body */}
        <div className="w-full mx-2 sm:mx-3 washi-parchment rounded-sm px-3 sm:px-5 py-2 flex items-center justify-between shadow-[0_12px_30px_rgba(58,30,10,0.25)] border-y border-wood-light/40 relative overflow-hidden">
          
          {/* Decorative Hanging Red Cord Knot at Top Center */}
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 flex items-center gap-1">
            <span className="w-6 h-0.5 bg-hanko/70" />
            <span className="w-2 h-2 rounded-full bg-hanko shadow-xs" />
            <span className="w-6 h-0.5 bg-hanko/70" />
          </div>

          {/* Brand: Hanko Stamp & Calligraphy Monogram */}
          <a
            href="#hero"
            className="flex items-center gap-2 group select-none"
          >
            <HankoStamp kanji="葉" size="sm" variant="square" className="shadow-xs shrink-0" />
            <div className="flex flex-col">
              <span className="text-xs sm:text-sm font-bold font-calligraphy text-ink-deep flex items-center gap-1 leading-tight tracking-wider">
                SURYANSH <span className="text-hanko">SHARMA</span>
              </span>
              <span className="text-[9px] font-serif text-ink-wash hidden sm:inline tracking-widest font-semibold">
                木ノ葉隠れ · CSE (AI) '27
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links (Wooden Plaques & Calligraphy) */}
          <div className="hidden md:flex items-center gap-1.5 p-1 rounded-md bg-[#EFE4D0]/80 border border-wood-light/30">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative px-3 py-1 rounded text-xs font-serif transition-all duration-200 flex items-center gap-1.5 ${
                    isActive
                      ? "text-ink-deep font-bold shadow-xs bg-[#FAF5EB] border border-hanko/40"
                      : "text-ink-wash hover:text-ink-deep hover:bg-black/5"
                  }`}
                >
                  <span className="text-[10px] font-calligraphy text-hanko font-bold">{item.kanji}</span>
                  <span className="tracking-wide">{item.name}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navActiveHankoDot"
                      className="w-1.5 h-1.5 rounded-full bg-hanko"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Action Controls: Rustic Wooden Plaques & Hanko Triggers */}
          <div className="flex items-center gap-2">
            {/* Chakra Mode / Sage Gravity Toggle as a Wooden Plaque */}
            <button
              onClick={toggleZeroG}
              title={isZeroG ? "Stabilize Normal Chakra" : "Awaken Sage Chakra (Throwable Jutsu Tiles)"}
              className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-serif transition-all duration-300 shadow-sm border ${
                isZeroG
                  ? "wooden-plaque text-amber-100 border-hanko shadow-[0_0_15px_rgba(185,46,21,0.4)]"
                  : "wooden-plaque-light text-ink-charcoal border-wood-light/60 hover:brightness-105"
              }`}
            >
              <Flame className={`w-3.5 h-3.5 ${isZeroG ? "animate-bounce text-amber-300" : "text-hanko"}`} />
              <span className="font-calligraphy text-xs hidden sm:inline">
                {isZeroG ? "チャクラ覚醒" : "Chakra Mode"}
              </span>
              <span
                className={`w-2 h-2 rounded-full ${
                  isZeroG ? "bg-amber-300 animate-ping" : "bg-hanko"
                }`}
              />
            </button>

            {/* Quick Resume Scroll View */}
            <button
              onClick={() => setIsResumeOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-serif wooden-plaque text-parchment-100 border-wood-cap hover:brightness-110 shadow-sm"
              title="Summon Official ATS Resume Scroll"
            >
              <FileText className="w-3.5 h-3.5 text-amber-300" />
              <span className="font-calligraphy hidden lg:inline">巻物 (Resume)</span>
            </button>

            {/* Cmd+K Jutsu Palette Trigger */}
            <button
              onClick={() => setIsCmdKOpen(true)}
              className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-mono bg-[#EFE4CF] border border-wood-light/40 text-ink-charcoal hover:border-hanko transition-colors shadow-2xs"
              title="Open Shinobi Command Scroll (Ctrl+K or ⌘K)"
            >
              <Command className="w-3 h-3 text-hanko" />
              <span className="text-[10px] font-bold">K</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 rounded-md bg-[#EFE4CF] border border-wood-light/40 text-ink-deep hover:bg-black/5"
            >
              {mobileMenuOpen ? <X className="w-4 h-4 text-hanko" /> : <Menu className="w-4 h-4 text-ink-deep" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Dropdown Scroll */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.95 }}
            className="md:hidden pointer-events-auto absolute top-20 inset-x-4 washi-parchment rounded-lg border-2 border-wood-light/60 p-4 shadow-xl z-50"
          >
            <div className="flex items-center justify-between pb-3 border-b border-wood-light/30 mb-3">
              <span className="text-xs font-calligraphy font-bold text-hanko flex items-center gap-1.5">
                <LeafVillageIcon className="w-3.5 h-3.5 text-konoha-moss" />
                <span>木ノ葉忍術目録 (Scroll Index)</span>
              </span>
              <HankoStamp kanji="済" size="sm" />
            </div>

            <div className="grid grid-cols-2 gap-2">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2.5 rounded-md bg-[#FAF5EB] border border-wood-light/30 hover:border-hanko text-xs font-serif text-ink-deep flex items-center gap-2"
                >
                  <span className="font-calligraphy text-hanko font-bold">{item.kanji}</span>
                  <span>{item.name}</span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
