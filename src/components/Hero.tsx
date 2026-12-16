import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  FileText,
  Copy,
  Check,
  Database,
  Code2,
  Award,
  GraduationCap
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { useZeroGravity } from "../context/ZeroGravityContext";
import { resumeData } from "../data/resumeData";
import { TelemetryTerminal } from "./TelemetryTerminal";
import { DoctorDoomSilhouette } from "./DoctorDoomSilhouette";
import { DecryptText } from "./DoomsdayText";
import { doomsdayAudio } from "../utils/doomsdayAudio";

export const Hero: React.FC = () => {
  const { setIsResumeOpen, showToast } = useZeroGravity();
  const [roleIndex, setRoleIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const roles = resumeData.personal.roles;

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [roles.length]);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setMouseOffset({
        x: (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2,
        y: (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2,
      });
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  const copyEmail = () => {
    doomsdayAudio.playClick();
    navigator.clipboard.writeText(resumeData.personal.email);
    setCopied(true);
    showToast(`EMAIL COPIED // ${resumeData.personal.email}`, "success");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center px-4 md:px-10 xl:px-16 max-w-7xl mx-auto w-full overflow-hidden"
    >
      {/* Dramatic Doctor Doom Armored Silhouette & Mystic Aura Backdrop */}
      <DoctorDoomSilhouette mouseOffset={mouseOffset} />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column: Core Identity & Doomsday HUD Typography */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6">
          {/* Live Availability Pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-md border border-emerald-500/35 bg-[#02130a]/85 text-[#00df81] text-[11px] font-mono tracking-wider uppercase shadow-[0_0_20px_rgba(0,223,129,0.16)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00ff66] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00ff66]" />
            </span>
            <span className="font-semibold">{resumeData.personal.statusBadge}</span>
          </motion.div>

          {/* Futuristic Display Heading with Flanking HUD Coordinates & Emerald Sweep */}
          <div className="space-y-3 w-full">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono text-[#94a3b8] tracking-[0.22em] uppercase">
              <div className="flex items-center gap-2">
                <span className="text-[#00ff66] font-bold">SECTOR 01 //</span>
                <DecryptText
                  text="IDENTITY & COMMAND OVERVIEW"
                  triggerOnView={false}
                  speedMs={20}
                />
              </div>
              <div className="hidden sm:flex items-center gap-2 px-2.5 py-0.5 rounded bg-[#0f1412]/80 border border-[#10b981]/30 text-[10px] text-[#2dd4bf]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00ff66] animate-pulse" />
                <span>28.6692° N / 77.4538° E</span>
              </div>
            </div>

            <h1 className="text-4xl sm:text-6xl xl:text-[4.25rem] font-black tracking-[0.06em] font-cinzel text-[#e2e8f0] leading-[1.06] doom-text-glow drop-shadow-[0_10px_28px_rgba(0,0,0,0.9)]">
              <DecryptText
                text={resumeData.personal.preferredName.toUpperCase()}
                triggerOnView={false}
                speedMs={35}
                className="text-[#e2e8f0]"
              />{" "}
              <DecryptText
                text="SHARMA"
                triggerOnView={false}
                delayMs={180}
                speedMs={38}
                className="doom-energy-sweep"
              />
            </h1>

            {/* Morphing Subtitle */}
            <div className="h-8 flex items-center">
              <span className="font-mono text-sm sm:text-base text-[#00df81] font-medium flex items-center gap-2">
                <span className="text-[#00ff66] font-bold">&gt;_</span>
                <motion.span
                  key={roleIndex}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28 }}
                  className="text-[#e5e7eb]"
                >
                  {roles[roleIndex]}
                </motion.span>
                <span className="animate-pulse text-[#00ff66] font-bold">|</span>
              </span>
            </div>
          </div>

          {/* Career Objective Card with Tactical Corner Bracket */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            onMouseEnter={() => doomsdayAudio.playHover()}
            className="relative p-4 rounded-lg border border-[#10b981]/25 hover:border-[#00ff66]/55 armor-plate max-w-2xl doom-border-beam transition-colors"
          >
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#00df81]" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#00df81]" />
            <p className="text-[#e5e7eb] text-sm sm:text-base leading-relaxed font-sans">
              {resumeData.personal.careerObjective}
            </p>
          </motion.div>

          {/* Key Metric Modules */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-2xl pt-1"
          >
            <div
              onMouseEnter={() => doomsdayAudio.playHover()}
              className="p-3 rounded-lg doom-card doom-border-beam flex flex-col"
            >
              <span className="text-[10px] font-mono text-[#8ea296] uppercase flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5 text-[#00df81]" /> Disciplines
              </span>
              <span className="text-white font-bold font-heading text-sm mt-1">
                {resumeData.personal.stats[0].value}
              </span>
            </div>

            <div
              onMouseEnter={() => doomsdayAudio.playHover()}
              className="p-3 rounded-lg doom-card doom-border-beam flex flex-col"
            >
              <span className="text-[10px] font-mono text-[#8ea296] uppercase flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-[#00df81]" /> Languages
              </span>
              <span className="text-white font-bold font-heading text-sm mt-1">
                {resumeData.personal.stats[1].value}
              </span>
            </div>

            <div
              onMouseEnter={() => doomsdayAudio.playHover()}
              className="p-3 rounded-lg doom-card doom-border-beam flex flex-col"
            >
              <span className="text-[10px] font-mono text-[#8ea296] uppercase flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-[#00df81]" /> Credentials
              </span>
              <span className="text-[#00ff66] font-bold font-heading text-sm mt-1">
                {resumeData.personal.stats[2].value}
              </span>
            </div>

            <div
              onMouseEnter={() => doomsdayAudio.playHover()}
              className="p-3 rounded-lg doom-card doom-border-beam flex flex-col"
            >
              <span className="text-[10px] font-mono text-[#8ea296] uppercase flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-[#00df81]" /> Cohort
              </span>
              <span className="text-white font-bold font-heading text-sm mt-1">
                {resumeData.personal.stats[3].value}
              </span>
            </div>
          </motion.div>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32 }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            {/* Primary Dual-Energy CTA */}
            <a
              href="#projects"
              onMouseEnter={() => doomsdayAudio.playHover()}
              onClick={() => doomsdayAudio.playClick()}
              className="px-5 py-3 rounded-lg border-2 border-[#00df81] bg-[#00df81] text-[#021008] font-mono text-xs font-bold uppercase tracking-wider hover:bg-gradient-to-r hover:from-[#00ff66] hover:via-[#f59e0b] hover:to-[#ef4444] hover:border-[#f59e0b] hover:text-[#030504] shadow-[0_0_22px_rgba(0,223,129,0.32)] hover:shadow-[0_0_26px_rgba(245,158,11,0.4)] active:scale-[0.98] transition-all flex items-center gap-2 group doom-border-beam"
            >
              <span>Explore Work</span>
              <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
            </a>

            {/* Secondary Resume Modal CTA */}
            <button
              onMouseEnter={() => doomsdayAudio.playHover()}
              onClick={() => {
                doomsdayAudio.playClick();
                setIsResumeOpen(true);
              }}
              className="px-5 py-3 rounded-lg border border-emerald-400/35 bg-[#041a0f]/85 text-white font-mono text-xs font-bold uppercase tracking-wider hover:border-[#f59e0b]/75 hover:bg-gradient-to-r hover:from-[#00ff66]/15 hover:to-[#ef4444]/15 hover:shadow-[0_0_20px_rgba(245,158,11,0.22)] active:scale-[0.98] transition-all flex items-center gap-2 cursor-pointer doom-border-beam"
            >
              <FileText className="w-3.5 h-3.5 text-[#00df81]" />
              <span>Download Resume</span>
            </button>

            {/* Copy Email CTA */}
            <button
              onMouseEnter={() => doomsdayAudio.playHover()}
              onClick={copyEmail}
              className="px-4 py-3 rounded-lg border border-white/[0.12] bg-[#111412]/90 text-[#e5e7eb] font-mono text-xs font-semibold uppercase tracking-wider hover:border-[#00df81]/60 hover:text-[#00ff66] transition-all flex items-center gap-2 cursor-pointer"
              title="Copy email to clipboard"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#00ff66]" />
                  <span className="text-[#00ff66]">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#00df81]" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            {/* Social Profile Links */}
            <div className="flex items-center gap-2 pl-1">
              <a
                href={resumeData.personal.github}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => doomsdayAudio.playHover()}
                onClick={() => doomsdayAudio.playClick()}
                className="p-3 rounded-lg border border-white/[0.12] bg-[#111412] text-[#8ea296] hover:text-[#00ff66] hover:border-[#00df81]/60 transition-all flex items-center justify-center"
                title="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={resumeData.personal.linkedin}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => doomsdayAudio.playHover()}
                onClick={() => doomsdayAudio.playClick()}
                className="p-3 rounded-lg border border-white/[0.12] bg-[#111412] text-[#8ea296] hover:text-[#00ff66] hover:border-[#00df81]/60 transition-all flex items-center justify-center"
                title="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Column: 3D Interactive Telemetry Terminal */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <TelemetryTerminal />
        </div>
      </div>
    </section>
  );
};
