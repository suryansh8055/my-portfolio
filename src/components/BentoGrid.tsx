import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  MapPin,
  Clock,
  ShieldCheck,
  ExternalLink,
  Cpu,
  Terminal,
  Atom
} from "lucide-react";
import { useZeroGravity } from "../context/ZeroGravityContext";
import { resumeData } from "../data/resumeData";
import { DecryptText, DoomTiltCard } from "./DoomsdayText";
import { doomsdayAudio } from "../utils/doomsdayAudio";

export const BentoGrid: React.FC = () => {
  const { isZeroG } = useZeroGravity();
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'languages' | 'domains' | 'tools'>('all');
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      };
      setCurrentTime(new Intl.DateTimeFormat("en-US", options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const allSkills = [
    ...resumeData.skills.languages.map((l) => ({
      name: l.name,
      category: "languages",
      meta: l.level,
    })),
    ...resumeData.skills.domains.map((d) => ({
      name: d.name,
      category: "domains",
      meta: d.tag,
    })),
    ...resumeData.skills.tools.map((t) => ({
      name: t.name,
      category: "tools",
      meta: t.category,
    })),
  ];

  const filteredSkills =
    selectedCategory === 'all'
      ? allSkills
      : allSkills.filter((s) => s.category === selectedCategory);

  return (
    <section
      id="architecture"
      className="relative py-24 px-4 md:px-10 xl:px-16 max-w-7xl mx-auto w-full select-none"
    >
      {/* Section Header */}
      <div className="flex flex-col items-center text-center space-y-3 mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md border border-emerald-500/35 bg-[#02130a]/85 text-[#00df81] text-[11px] font-mono tracking-widest uppercase">
          <Terminal className="w-3.5 h-3.5 text-[#00ff66]" />
          <DecryptText text="SECTOR 02 // SYSTEM ARCHITECTURE & CAPABILITIES" speedMs={18} />
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-white font-display tracking-tight doom-text-glow">
          <DecryptText text="TECHNICAL ARSENAL" className="doom-energy-sweep" speedMs={32} />
        </h2>
        <p className="text-[#8ea296] text-sm sm:text-base max-w-2xl font-sans">
          Core programming languages, artificial intelligence specializations, database systems, and operational environment.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* TILE 1: Interactive Tech Matrix (8 Cols) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="md:col-span-8"
        >
          <DoomTiltCard
            onMouseEnter={() => doomsdayAudio.playHover()}
            className="h-full"
          >
            <div className="doom-panel-shell shadow-doom-card h-full">
              <div className="doom-panel-inner p-6 sm:p-8 flex flex-col justify-between doom-border-beam">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                    <div>
                      <span className="text-[11px] font-mono text-[#00df81] uppercase tracking-[0.16em] flex items-center gap-1.5 font-bold">
                        <Cpu className="w-3.5 h-3.5 text-[#00ff66]" /> TECH_MATRIX // {allSkills.length} MODULES
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold font-heading text-white mt-1">
                        Languages, AI/ML &amp; Engineering Stack
                      </h3>
                    </div>

                    {/* Filter Tabs */}
                    <div className="flex items-center gap-1 bg-black/50 p-1 rounded-lg border border-white/[0.08] text-[11px] font-mono">
                      {(['all', 'languages', 'domains', 'tools'] as const).map((cat) => (
                        <button
                          key={cat}
                          onMouseEnter={() => doomsdayAudio.playHover()}
                          onClick={() => {
                            doomsdayAudio.playClick();
                            setSelectedCategory(cat);
                          }}
                          className={`px-3 py-1 rounded uppercase transition-all cursor-pointer ${
                            selectedCategory === cat
                              ? "bg-[#00df81]/20 text-[#00ff66] border border-[#00df81]/40 font-bold"
                              : "text-[#8ea296] hover:text-white"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {isZeroG && (
                    <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#00df81]/15 border border-[#00ff66]/50 text-[11px] font-mono text-[#00ff66]">
                      <Atom className="w-3.5 h-3.5 animate-spin" />
                      <span>ZERO-G OVERRIDE ACTIVE: Drag &amp; throw skill cards inside containment grid</span>
                    </div>
                  )}

                  {/* Skill Pills Container */}
                  <div className="flex flex-wrap gap-2.5 min-h-[175px] p-4 rounded-lg bg-[#040705]/90 border border-emerald-500/20 relative overflow-hidden">
                    {filteredSkills.map((skill, idx) => (
                      <motion.div
                        key={skill.name}
                        drag={isZeroG}
                        dragConstraints={{ left: -80, right: 80, top: -50, bottom: 50 }}
                        dragElastic={0.35}
                        whileDrag={{ scale: 1.12, zIndex: 40 }}
                        whileHover={{ scale: 1.04, y: -2 }}
                        onMouseEnter={() => doomsdayAudio.playHover()}
                        animate={
                          isZeroG
                            ? {
                                y: [0, idx % 2 === 0 ? -7 : 7, 0],
                                rotate: [0, idx % 2 === 0 ? 1.5 : -1.5, 0],
                              }
                            : {}
                        }
                        transition={{
                          y: { duration: 3 + (idx % 3), repeat: Infinity, ease: "easeInOut" },
                          rotate: { duration: 4 + (idx % 2), repeat: Infinity, ease: "easeInOut" },
                        }}
                        className={`px-3.5 py-2 rounded-md text-xs font-mono border border-emerald-500/30 bg-[#0c120e] hover:border-[#00ff66] hover:shadow-[0_0_16px_rgba(0,223,129,0.2)] transition-colors flex items-center gap-2 ${
                          isZeroG ? "cursor-grab active:cursor-grabbing" : "cursor-default"
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00ff66]" />
                        <span className="font-bold text-white">{skill.name}</span>
                        <span className="text-[10px] text-[#8ea296] border-l border-white/10 pl-2">
                          {skill.meta}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono text-[#8ea296] mt-6 pt-4 border-t border-white/[0.08]">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#00ff66] animate-pulse" />
                    <span>{filteredSkills.length} ACTIVE MODULES DISPLAYED</span>
                  </span>
                  <span className="text-[#00df81] font-semibold">
                    PHYSICS: {isZeroG ? "KINETIC_DRAG" : "LOCKED"}
                  </span>
                </div>
              </div>
            </div>
          </DoomTiltCard>
        </motion.div>

        {/* TILE 2: Academic Foundation (4 Cols) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="md:col-span-4"
        >
          <DoomTiltCard
            onMouseEnter={() => doomsdayAudio.playHover()}
            className="h-full"
          >
            <div className="doom-panel-shell shadow-doom-card h-full">
              <div className="doom-panel-inner p-6 sm:p-7 flex flex-col justify-between doom-border-beam">
                <div>
                  <span className="text-[11px] font-mono text-[#00df81] uppercase tracking-[0.16em] flex items-center gap-1.5 mb-2 font-bold">
                    <GraduationCap className="w-3.5 h-3.5 text-[#00ff66]" /> ACADEMIC_CORE
                  </span>
                  <h3 className="text-xl font-bold font-heading text-white mb-4">
                    Education &amp; Foundation
                  </h3>

                  {/* Primary University Degree */}
                  <div className="p-4 rounded-lg bg-[#040705]/90 border border-emerald-500/25 space-y-2 mb-4">
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span className="text-[#00ff66] font-bold">{resumeData.education[0].duration}</span>
                      <span className="px-2 py-0.5 rounded bg-[#00df81]/15 text-[#00df81] border border-[#00df81]/30">
                        PURSUING
                      </span>
                    </div>
                    <div className="font-bold text-white text-sm font-heading">
                      {resumeData.education[0].institution}
                    </div>
                    <div className="text-xs font-mono text-[#00df81]">
                      {resumeData.education[0].degree}
                    </div>
                    <p className="text-[11px] text-[#8ea296] leading-relaxed pt-1 font-sans">
                      {resumeData.education[0].highlights[0]}
                    </p>
                  </div>

                  {/* High School Credentials */}
                  <div className="p-3.5 rounded-lg bg-[#040705]/80 border border-white/[0.08] space-y-2">
                    {resumeData.education.slice(1).map((edu, idx) => (
                      <div
                        key={idx}
                        className={`flex items-center justify-between text-[11px] font-mono ${
                          idx > 0 ? "pt-2 border-t border-white/[0.06]" : ""
                        }`}
                      >
                        <div>
                          <div className="text-[#e5e7eb] font-semibold">{edu.institution}</div>
                          <div className="text-[10px] text-[#8ea296]">{edu.degree}</div>
                        </div>
                        <span className="text-[#00df81] font-bold">{edu.duration}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.08] text-[11px] font-mono text-[#8ea296] flex items-center justify-between">
                  <span>{resumeData.education[0].scoreOrStatus}</span>
                  <span className="text-[#00ff66] font-bold">CSE (AI)</span>
                </div>
              </div>
            </div>
          </DoomTiltCard>
        </motion.div>

        {/* TILE 3: Core Engineering Domains (6 Cols) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="md:col-span-6"
        >
          <DoomTiltCard
            onMouseEnter={() => doomsdayAudio.playHover()}
            className="h-full"
          >
            <div className="doom-panel-shell shadow-doom-card h-full">
              <div className="doom-panel-inner p-6 sm:p-7 flex flex-col justify-between doom-border-beam">
                <div>
                  <span className="text-[11px] font-mono text-[#00df81] uppercase tracking-[0.16em] flex items-center gap-1.5 mb-2 font-bold">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#00ff66]" /> DOMAIN_SPECIALIZATIONS
                  </span>
                  <h3 className="text-xl font-bold font-heading text-white mb-2">
                    Engineering Focus Areas
                  </h3>
                  <p className="text-xs font-sans text-[#8ea296] mb-5">
                    Applied foundations spanning machine intelligence, data pipelines, and defensive systems:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {resumeData.skills.domains.map((domain) => (
                      <div
                        key={domain.name}
                        className="p-3 rounded-lg bg-[#040705]/90 border border-white/[0.08] hover:border-[#00df81]/50 transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-xs font-bold font-heading text-white">{domain.name}</span>
                          <span className="text-[9px] font-mono uppercase text-[#00ff66] bg-[#00df81]/10 px-1.5 py-0.5 rounded border border-[#00df81]/30 shrink-0">
                            {domain.tag}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#8ea296] leading-snug font-sans">
                          {domain.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.08] text-[11px] font-mono text-[#8ea296] flex items-center justify-between">
                  <span>{resumeData.profileDiagnostics.securityPosture}</span>
                  <span className="text-[#00ff66] font-bold">VERIFIED</span>
                </div>
              </div>
            </div>
          </DoomTiltCard>
        </motion.div>

        {/* TILE 4: Coordinates, Live Telemetry & Direct Handles (6 Cols) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.16 }}
          className="md:col-span-6"
        >
          <DoomTiltCard
            onMouseEnter={() => doomsdayAudio.playHover()}
            className="h-full"
          >
            <div className="doom-panel-shell shadow-doom-card h-full">
              <div className="doom-panel-inner p-6 sm:p-7 flex flex-col justify-between doom-border-beam">
                <div>
                  <span className="text-[11px] font-mono text-[#00df81] uppercase tracking-[0.16em] flex items-center gap-1.5 mb-2 font-bold">
                    <MapPin className="w-3.5 h-3.5 text-[#00ff66]" /> LOCATION &amp; SYNCHRONIZATION
                  </span>
                  <h3 className="text-xl font-bold font-heading text-white mb-2">
                    Base Sector &amp; Live Timezone
                  </h3>
                  <p className="text-xs font-sans text-[#8ea296] mb-5">
                    {resumeData.personal.bio}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                    <div className="p-3.5 rounded-lg bg-[#040705]/90 border border-emerald-500/25 flex flex-col justify-between">
                      <span className="text-[10px] font-mono text-[#8ea296] uppercase flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#00df81]" /> Base Location
                      </span>
                      <span className="text-white font-bold font-heading text-sm mt-1">
                        {resumeData.personal.location}
                      </span>
                      <span className="text-[11px] font-mono text-[#00df81] mt-0.5">Remote / Hybrid Ready</span>
                    </div>

                    <div className="p-3.5 rounded-lg bg-[#040705]/90 border border-emerald-500/25 flex flex-col justify-between">
                      <span className="text-[10px] font-mono text-[#8ea296] uppercase flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#00df81]" /> Local Time (IST)
                      </span>
                      <span className="text-[#00ff66] font-bold text-sm font-mono mt-1">
                        {currentTime || "Syncing..."}
                      </span>
                      <span className="text-[11px] font-mono text-[#8ea296] mt-0.5">{resumeData.personal.timezone}</span>
                    </div>
                  </div>

                  {/* Quick Handles */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={resumeData.personal.github}
                      target="_blank"
                      rel="noreferrer"
                      onMouseEnter={() => doomsdayAudio.playHover()}
                      onClick={() => doomsdayAudio.playClick()}
                      className="px-3.5 py-2 rounded-lg bg-[#02130a] border border-emerald-500/30 hover:border-[#00ff66] text-xs font-mono text-[#e5e7eb] hover:text-[#00ff66] flex items-center gap-1.5 transition-colors"
                    >
                      <span>{resumeData.personal.githubDisplay}</span>
                      <ExternalLink className="w-3 h-3 text-[#00df81]" />
                    </a>
                    <a
                      href={resumeData.personal.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      onMouseEnter={() => doomsdayAudio.playHover()}
                      onClick={() => doomsdayAudio.playClick()}
                      className="px-3.5 py-2 rounded-lg bg-[#02130a] border border-emerald-500/30 hover:border-[#00ff66] text-xs font-mono text-[#00df81] hover:text-[#00ff66] flex items-center gap-1.5 transition-colors"
                    >
                      <span>{resumeData.personal.linkedinDisplay}</span>
                      <ExternalLink className="w-3 h-3 text-[#00df81]" />
                    </a>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.08] text-[11px] font-mono text-[#8ea296] flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#00ff66] animate-pulse" />
                    <span>OPEN FOR INTERNSHIPS</span>
                  </span>
                  <span className="text-[#00df81] font-semibold">{resumeData.personal.email}</span>
                </div>
              </div>
            </div>
          </DoomTiltCard>
        </motion.div>
      </div>
    </section>
  );
};
