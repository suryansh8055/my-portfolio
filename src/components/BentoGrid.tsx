import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  MapPin,
  Clock,
  ShieldCheck,
  ExternalLink,
  Cpu,
  FileSearch,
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
      try {
        const now = new Date();
        const options: Intl.DateTimeFormatOptions = {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        };
        setCurrentTime(new Intl.DateTimeFormat("en-US", options).format(now));
      } catch {
        setCurrentTime("IST // ACTIVE");
      }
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
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md border border-[#10b981]/40 bg-[#0f1412]/90 text-[#00ff66] text-[11px] font-mono tracking-widest uppercase">
          <FileSearch className="w-3.5 h-3.5 text-[#00ff66]" />
          <DecryptText text="SECTOR 02 // CLASSIFIED DOSSIER & TECH ARSENAL" speedMs={18} />
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-[#e2e8f0] font-cinzel tracking-[0.06em] doom-text-glow">
          <DecryptText text="CLASSIFIED DOSSIER" className="doom-energy-sweep" speedMs={32} />
        </h2>
        <p className="text-[#94a3b8] text-sm sm:text-base max-w-2xl font-sans">
          S.H.I.E.L.D. / Latverian operative briefing, technical weapon systems, academic core, and live sector synchronization.
        </p>
      </div>

      {/* Holographic Operative File Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="mb-8"
      >
        <div className="doom-armor-shell shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
          <div className="doom-armor-inner armor-plate p-6 sm:p-8 relative overflow-hidden hud-scanlines">
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3 max-w-3xl">
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono">
                  <span className="px-2.5 py-0.5 rounded bg-[#00ff66]/15 border border-[#00ff66]/45 text-[#00ff66] font-bold tracking-widest">
                    CLEARANCE: LEVEL-07 // VERIFIED
                  </span>
                  <span className="text-[#2dd4bf] tracking-wider">
                    SUBJECT: {resumeData.personal.name.toUpperCase()}
                  </span>
                  <span className="text-[#94a3b8]">BASE: {resumeData.personal.location}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold font-heading text-[#e2e8f0]">
                  {resumeData.personal.title}
                </h3>

                <p className="text-sm text-[#e2e8f0]/85 leading-relaxed font-sans">
                  {resumeData.personal.careerObjective}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 shrink-0 font-mono text-xs">
                <div className="p-3.5 rounded-lg bg-[#030504]/90 border border-[#10b981]/30">
                  <div className="text-[10px] text-[#94a3b8] uppercase">SYSTEM STATUS</div>
                  <div className="text-[#00ff66] font-bold mt-1 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#00ff66] animate-pulse" />
                    ACTIVE
                  </div>
                </div>
                <div className="p-3.5 rounded-lg bg-[#030504]/90 border border-[#10b981]/30">
                  <div className="text-[10px] text-[#94a3b8] uppercase">LOCAL CLOCK</div>
                  <div className="text-[#e2e8f0] font-bold mt-1">{currentTime || "Syncing..."}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* TILE 1: TECH & ARSENAL — Interactive Hexagonal Nodes (8 Cols) */}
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
            <div className="doom-armor-shell shadow-doom-card h-full">
              <div className="doom-armor-inner armor-plate p-6 sm:p-8 flex flex-col justify-between doom-border-beam">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                    <div>
                      <span className="text-[11px] font-mono text-[#00ff66] uppercase tracking-[0.16em] flex items-center gap-1.5 font-bold">
                        <Cpu className="w-3.5 h-3.5 text-[#00ff66]" /> TECH &amp; ARSENAL // {allSkills.length} HEX NODES
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold font-heading text-[#e2e8f0] mt-1">
                        Languages, AI/ML &amp; Engineering Matrix
                      </h3>
                    </div>

                    {/* Filter Tabs */}
                    <div className="flex items-center gap-1 bg-black/60 p-1 rounded-lg border border-white/[0.08] text-[11px] font-mono">
                      {(['all', 'languages', 'domains', 'tools'] as const).map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onMouseEnter={() => doomsdayAudio.playHover()}
                          onClick={() => {
                            doomsdayAudio.playClick();
                            setSelectedCategory(cat);
                          }}
                          className={`px-3 py-1 rounded uppercase transition-all cursor-pointer ${
                            selectedCategory === cat
                              ? "bg-[#10b981]/25 text-[#00ff66] border border-[#00ff66]/45 font-bold"
                              : "text-[#94a3b8] hover:text-white"
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {isZeroG && (
                    <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#10b981]/15 border border-[#00ff66]/50 text-[11px] font-mono text-[#00ff66]">
                      <Atom className="w-3.5 h-3.5 animate-spin" />
                      <span>ZERO-G OVERRIDE ACTIVE: Drag &amp; throw tactical hex nodes inside containment grid</span>
                    </div>
                  )}

                  {/* Hexagonal / Tactical HUD Nodes Container */}
                  <div className="flex flex-wrap gap-3 min-h-[195px] p-4 sm:p-5 rounded-lg bg-[#030504]/92 border border-[#10b981]/25 relative overflow-hidden">
                    {filteredSkills.map((skill, idx) => (
                      <motion.div
                        key={skill.name}
                        drag={isZeroG}
                        dragConstraints={{ left: -80, right: 80, top: -50, bottom: 50 }}
                        dragElastic={0.35}
                        whileDrag={{ scale: 1.12, zIndex: 40 }}
                        whileHover={{ scale: 1.05, y: -3 }}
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
                        className={`group relative px-4 py-2.5 text-xs font-mono border border-[#10b981]/35 bg-[#0f1412] hover:border-[#00ff66] hover:bg-[#10b981]/15 hover:shadow-[0_0_20px_rgba(0,255,102,0.35)] transition-all flex items-center gap-2.5 hex-node-clip ${
                          isZeroG ? "cursor-grab active:cursor-grabbing" : "cursor-default"
                        }`}
                      >
                        <span className="w-2 h-2 rotate-45 bg-[#10b981] group-hover:bg-[#00ff66] group-hover:shadow-[0_0_8px_#00ff66] transition-all shrink-0" />
                        <span className="font-bold text-[#e2e8f0] group-hover:text-white">{skill.name}</span>
                        <span className="text-[10px] text-[#94a3b8] border-l border-white/15 pl-2">
                          {skill.meta}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono text-[#94a3b8] mt-6 pt-4 border-t border-white/[0.08]">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#00ff66] animate-pulse" />
                    <span>{filteredSkills.length} ACTIVE NODES ONLINE</span>
                  </span>
                  <span className="text-[#00ff66] font-semibold">
                    PHYSICS: {isZeroG ? "KINETIC_DRAG" : "ARMOR_LOCKED"}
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
            <div className="doom-armor-shell shadow-doom-card h-full">
              <div className="doom-armor-inner armor-plate p-6 sm:p-7 flex flex-col justify-between doom-border-beam">
                <div>
                  <span className="text-[11px] font-mono text-[#00ff66] uppercase tracking-[0.16em] flex items-center gap-1.5 mb-2 font-bold">
                    <GraduationCap className="w-3.5 h-3.5 text-[#00ff66]" /> ACADEMIC_CORE
                  </span>
                  <h3 className="text-xl font-bold font-heading text-[#e2e8f0] mb-4">
                    Education &amp; Foundation
                  </h3>

                  {/* Primary University Degree */}
                  <div className="p-4 rounded-lg bg-[#030504]/90 border border-[#10b981]/30 space-y-2 mb-4">
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span className="text-[#00ff66] font-bold">{resumeData.education[0].duration}</span>
                      <span className="px-2 py-0.5 rounded bg-[#10b981]/15 text-[#00ff66] border border-[#10b981]/35">
                        PURSUING
                      </span>
                    </div>
                    <div className="font-bold text-[#e2e8f0] text-sm font-heading">
                      {resumeData.education[0].institution}
                    </div>
                    <div className="text-xs font-mono text-[#10b981]">
                      {resumeData.education[0].degree}
                    </div>
                    <p className="text-[11px] text-[#94a3b8] leading-relaxed pt-1 font-sans">
                      {resumeData.education[0].highlights[0]}
                    </p>
                  </div>

                  {/* High School Credentials */}
                  <div className="p-3.5 rounded-lg bg-[#030504]/80 border border-white/[0.08] space-y-2">
                    {resumeData.education.slice(1).map((edu, idx) => (
                      <div
                        key={idx}
                        className={`flex items-center justify-between text-[11px] font-mono ${
                          idx > 0 ? "pt-2 border-t border-white/[0.06]" : ""
                        }`}
                      >
                        <div>
                          <div className="text-[#e2e8f0] font-semibold">{edu.institution}</div>
                          <div className="text-[10px] text-[#94a3b8]">{edu.degree}</div>
                        </div>
                        <span className="text-[#10b981] font-bold">{edu.duration}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.08] text-[11px] font-mono text-[#94a3b8] flex items-center justify-between">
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
            <div className="doom-armor-shell shadow-doom-card h-full">
              <div className="doom-armor-inner armor-plate p-6 sm:p-7 flex flex-col justify-between doom-border-beam">
                <div>
                  <span className="text-[11px] font-mono text-[#00ff66] uppercase tracking-[0.16em] flex items-center gap-1.5 mb-2 font-bold">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#00ff66]" /> DOMAIN_SPECIALIZATIONS
                  </span>
                  <h3 className="text-xl font-bold font-heading text-[#e2e8f0] mb-2">
                    Engineering Focus Areas
                  </h3>
                  <p className="text-xs font-sans text-[#94a3b8] mb-5">
                    Applied foundations spanning machine intelligence, data pipelines, and defensive systems:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {resumeData.skills.domains.map((domain) => (
                      <div
                        key={domain.name}
                        className="p-3 rounded-lg bg-[#030504]/90 border border-white/[0.08] hover:border-[#00ff66]/50 transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-xs font-bold font-heading text-[#e2e8f0]">{domain.name}</span>
                          <span className="text-[9px] font-mono uppercase text-[#00ff66] bg-[#10b981]/15 px-1.5 py-0.5 rounded border border-[#10b981]/35 shrink-0">
                            {domain.tag}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#94a3b8] leading-snug font-sans">
                          {domain.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.08] text-[11px] font-mono text-[#94a3b8] flex items-center justify-between">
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
            <div className="doom-armor-shell shadow-doom-card h-full">
              <div className="doom-armor-inner armor-plate p-6 sm:p-7 flex flex-col justify-between doom-border-beam">
                <div>
                  <span className="text-[11px] font-mono text-[#00ff66] uppercase tracking-[0.16em] flex items-center gap-1.5 mb-2 font-bold">
                    <MapPin className="w-3.5 h-3.5 text-[#00ff66]" /> LOCATION &amp; SYNCHRONIZATION
                  </span>
                  <h3 className="text-xl font-bold font-heading text-[#e2e8f0] mb-2">
                    Base Sector &amp; Live Timezone
                  </h3>
                  <p className="text-xs font-sans text-[#94a3b8] mb-5">
                    {resumeData.personal.bio}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                    <div className="p-3.5 rounded-lg bg-[#030504]/90 border border-[#10b981]/30 flex flex-col justify-between">
                      <span className="text-[10px] font-mono text-[#94a3b8] uppercase flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#00ff66]" /> Base Location
                      </span>
                      <span className="text-[#e2e8f0] font-bold font-heading text-sm mt-1">
                        {resumeData.personal.location}
                      </span>
                      <span className="text-[11px] font-mono text-[#10b981] mt-0.5">Remote / Hybrid Ready</span>
                    </div>

                    <div className="p-3.5 rounded-lg bg-[#030504]/90 border border-[#10b981]/30 flex flex-col justify-between">
                      <span className="text-[10px] font-mono text-[#94a3b8] uppercase flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#00ff66]" /> Local Time (IST)
                      </span>
                      <span className="text-[#00ff66] font-bold text-sm font-mono mt-1">
                        {currentTime || "Syncing..."}
                      </span>
                      <span className="text-[11px] font-mono text-[#94a3b8] mt-0.5">{resumeData.personal.timezone}</span>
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
                      className="px-3.5 py-2 rounded-lg bg-[#030504] border border-[#10b981]/35 hover:border-[#00ff66] text-xs font-mono text-[#e2e8f0] hover:text-[#00ff66] flex items-center gap-1.5 transition-colors"
                    >
                      <span>{resumeData.personal.githubDisplay}</span>
                      <ExternalLink className="w-3 h-3 text-[#00ff66]" />
                    </a>
                    <a
                      href={resumeData.personal.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      onMouseEnter={() => doomsdayAudio.playHover()}
                      onClick={() => doomsdayAudio.playClick()}
                      className="px-3.5 py-2 rounded-lg bg-[#030504] border border-[#10b981]/35 hover:border-[#00ff66] text-xs font-mono text-[#10b981] hover:text-[#00ff66] flex items-center gap-1.5 transition-colors"
                    >
                      <span>{resumeData.personal.linkedinDisplay}</span>
                      <ExternalLink className="w-3 h-3 text-[#00ff66]" />
                    </a>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.08] text-[11px] font-mono text-[#94a3b8] flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#00ff66] animate-pulse" />
                    <span>OPEN FOR INTERNSHIPS</span>
                  </span>
                  <span className="text-[#10b981] font-semibold">{resumeData.personal.email}</span>
                </div>
              </div>
            </div>
          </DoomTiltCard>
        </motion.div>
      </div>
    </section>
  );
};
