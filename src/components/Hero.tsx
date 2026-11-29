import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  ArrowDown, 
  FileText, 
  Copy, 
  Check, 
  Database,
  Code2,
  Scroll,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { KuramaAvatar, NarutoAvatar } from "./ShinobiCharacters";
import { HankoStamp } from "./TraditionalElements";
import { useZeroGravity } from "../context/ZeroGravityContext";
import { resumeData } from "../data/resumeData";
import { TelemetryTerminal } from "./TelemetryTerminal";

export const Hero: React.FC = () => {
  const { setIsResumeOpen, showToast, triggerChakraConfetti } = useZeroGravity();
  const [roleIndex, setRoleIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const shinobiRoles = [
    "B.Tech CSE (Artificial Intelligence) · Senjutsu Scholar",
    "Master of Java, Python & Relational Sealing Formulas (DBMS)",
    "Full-Stack Architect of High-Velocity Ninjutsu Systems",
    "Cloud Architecture Practitioner · AWS Simulation Certified"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % shinobiRoles.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [shinobiRoles.length]);

  const copyEmail = () => {
    navigator.clipboard.writeText(resumeData.personal.email);
    setCopied(true);
    showToast(`Summoned carrier pigeon with email: ${resumeData.personal.email}`, "chakra");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center px-4 md:px-8 max-w-7xl mx-auto select-none">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Column: Traditional Calligraphy Identity & Shinobi Scrolls */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6">
          
          {/* Konoha Live Availability Plaque */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md washi-parchment border border-wood-light/60 shadow-sm"
          >
            <HankoStamp kanji="葉" size="sm" variant="circle" />
            <span className="font-serif text-xs font-bold text-ink-deep tracking-wide">
              木ノ葉隠れの里 · Ready for S-Rank AI & Software Engineering Missions
            </span>
          </motion.div>

          {/* High-Impact Name Header in Dark Brown Ink-Brush Calligraphy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-3"
          >
            <div className="text-xs font-calligraphy text-hanko font-bold tracking-widest uppercase flex items-center gap-2">
              <span>忍道 · 火の意志 (Will of Fire)</span>
              <span className="w-8 h-0.5 bg-hanko/40 inline-block" />
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight font-calligraphy text-ink-950 leading-tight">
              Hi, I'm <span className="text-ink-deep underline decoration-wood-cap/60 decoration-wavy">Suryansh</span>
              <br />
              <span className="text-hanko relative inline-block">
                Sharma
                <span className="text-xs font-calligraphy text-wood-light opacity-80 ml-3 tracking-widest font-normal">
                  (シュリヤンシュ)
                </span>
              </span>
            </h1>

            {/* Morphing Subtitle Styled as Sumi Ink Brush Script */}
            <div className="h-9 flex items-center">
              <span className="font-serif text-sm sm:text-base text-ink-wash font-semibold flex items-center gap-2">
                <span className="text-hanko font-bold font-calligraphy">巻ノ</span>
                <motion.span
                  key={roleIndex}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="text-ink-deep font-bold"
                >
                  {shinobiRoles[roleIndex]}
                </motion.span>
                <span className="animate-pulse text-hanko font-extrabold">|</span>
              </span>
            </div>
          </motion.div>

          {/* Career Objective in Elegant Literary Serif Typography */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-ink-charcoal text-sm sm:text-base leading-relaxed max-w-2xl font-serif bg-[#F5ECD7]/60 p-3.5 rounded-lg border-l-2 border-hanko shadow-2xs"
          >
            {resumeData.personal.careerObjective}
          </motion.p>

          {/* Shinobi Core Elements Styled as Rustic Wooden Plaques (Ema) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-2xl py-2"
          >
            <div className="wooden-plaque p-3 rounded-lg flex flex-col justify-between shadow-plaque">
              <span className="text-[10px] font-mono text-amber-200/90 flex items-center gap-1">
                <Code2 className="w-3 h-3 text-amber-300" /> Core Nature
              </span>
              <span className="text-parchment-100 font-bold font-serif text-sm mt-1">Java & Python</span>
            </div>

            <div className="wooden-plaque p-3 rounded-lg flex flex-col justify-between shadow-plaque">
              <span className="text-[10px] font-mono text-amber-200/90 flex items-center gap-1">
                <Database className="w-3 h-3 text-amber-300" /> Sealing Formula
              </span>
              <span className="text-parchment-100 font-bold font-serif text-sm mt-1">SQL & 3NF DBMS</span>
            </div>

            <div className="wooden-plaque p-3 rounded-lg flex flex-col justify-between shadow-plaque">
              <span className="text-[10px] font-mono text-amber-200/90 flex items-center gap-1">
                <Scroll className="w-3 h-3 text-amber-300" /> Sealed Scrolls
              </span>
              <span className="text-parchment-100 font-bold font-serif text-sm mt-1">6 Verified</span>
            </div>

            <div className="wooden-plaque p-3 rounded-lg flex flex-col justify-between shadow-plaque">
              <span className="text-[10px] font-mono text-amber-200/90 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-amber-300" /> Ninja Academy
              </span>
              <span className="text-parchment-100 font-bold font-serif text-sm mt-1">CSE (AI) '27</span>
            </div>
          </motion.div>

          {/* Action CTAs: Wooden Plaques & Hanko Triggers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-3.5 pt-2"
          >
            {/* Primary Explore Missions Plaque */}
            <a
              href="#projects"
              className="wooden-plaque px-6 py-3 rounded-lg text-parchment-100 font-serif text-xs font-bold border-2 border-wood-cap shadow-md hover:brightness-110 active:scale-95 transition-all flex items-center gap-2 group"
            >
              <HankoStamp kanji="任" size="sm" variant="circle" className="w-4 h-4 text-[9px] border-amber-300 text-amber-200 bg-transparent shadow-none" />
              <span className="font-calligraphy text-sm tracking-wide">Explore Missions</span>
              <ArrowDown className="w-3.5 h-3.5 text-amber-300 group-hover:translate-y-0.5 transition-transform" />
            </a>

            {/* Summon Resume Scroll */}
            <button
              onClick={() => setIsResumeOpen(true)}
              className="wooden-plaque-light px-5 py-3 rounded-lg text-ink-deep font-serif text-xs font-bold border border-wood-light hover:brightness-105 active:scale-95 transition-all flex items-center gap-2 shadow-sm"
            >
              <FileText className="w-3.5 h-3.5 text-hanko" />
              <span className="font-calligraphy text-sm">Summon Resume Scroll</span>
            </button>

            {/* Fast Email Copy with Hanko Feedback */}
            <button
              onClick={copyEmail}
              className="px-4 py-3 rounded-lg washi-parchment border border-wood-light/60 text-ink-charcoal font-serif text-xs hover:border-hanko transition-all flex items-center gap-2 shadow-2xs"
              title="Copy email to clipboard"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-konoha-moss" />
                  <span className="text-konoha-moss font-bold font-calligraphy">Pigeon Dispatched!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-ink-wash" />
                  <span className="font-serif">Carrier Pigeon</span>
                </>
              )}
            </button>

            {/* External Social Profiles */}
            <div className="flex items-center gap-2 pl-2">
              <a
                href={resumeData.personal.github}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-lg washi-parchment border border-wood-light/60 text-ink-deep hover:text-hanko hover:border-hanko transition-all shadow-2xs flex items-center justify-center"
                title="GitHub Ninja Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={resumeData.personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-lg washi-parchment border border-wood-light/60 text-ink-deep hover:text-chakra-rasengan hover:border-wood-cap transition-all shadow-2xs flex items-center justify-center"
                title="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Column: 3D Interactive Shinobi Codex Makimono & Partner Seal */}
        <div className="lg:col-span-5 flex flex-col items-center gap-4">
          <TelemetryTerminal />

          {/* Naruto & Kurama Chakra Link Scroll */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="w-full max-w-md rounded-lg washi-parchment border border-wood-light/60 p-3.5 flex items-center justify-between gap-3 shadow-sm hover:border-hanko transition-all select-none"
          >
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2 items-center">
                <div className="w-10 h-10 rounded-full border-2 border-amber-500 bg-[#FAF1E3] flex items-center justify-center p-0.5 shadow-sm z-10">
                  <NarutoAvatar className="w-8 h-8" />
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-hanko bg-[#FAF1E3] flex items-center justify-center p-0.5 shadow-sm">
                  <KuramaAvatar className="w-8 h-8" />
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-ink-deep font-serif">Naruto & Kurama Link</span>
                  <HankoStamp kanji="九尾" size="sm" className="w-5 h-5 text-[8px] border-hanko text-hanko" />
                </div>
                <p className="text-[11px] font-calligraphy text-hanko mt-0.5">
                  "I never give up, dattebayo!" (決して諦めない)
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                showToast("Nine-Tails Senjutsu Unleashed! Dattebayo!", "chakra");
                triggerChakraConfetti();
              }}
              className="p-2 rounded-lg wooden-plaque border border-wood-cap text-amber-200 hover:brightness-110 transition-all shadow-sm shrink-0"
              title="Unleash Senjutsu Embers"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
