import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Maximize2,
  Terminal,
  CheckCircle2,
  ArrowUpRight,
  FolderGit2
} from "lucide-react";
import { GithubIcon } from "./Icons";
import { useZeroGravity } from "../context/ZeroGravityContext";
import { resumeData } from "../data/resumeData";
import { DecryptText, DoomTiltCard } from "./DoomsdayText";
import { doomsdayAudio } from "../utils/doomsdayAudio";

export const Projects: React.FC = () => {
  const { isZeroG, setSelectedProject } = useZeroGravity();
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Web Applications", "AI & Data Systems"];

  const filteredProjects =
    activeCategory === "All"
      ? resumeData.projects
      : resumeData.projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="relative py-24 px-4 md:px-10 xl:px-16 max-w-7xl mx-auto w-full select-none"
    >
      {/* Section Header */}
      <div className="flex flex-col items-center text-center space-y-3 mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md border border-[#10b981]/40 bg-[#0f1412]/90 text-[#00ff66] text-[11px] font-mono tracking-widest uppercase">
          <FolderGit2 className="w-3.5 h-3.5 text-[#00ff66]" />
          <DecryptText text="SECTOR 03 // THE ARMORY & DEPLOYED SYSTEMS" speedMs={18} />
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-[#e2e8f0] font-cinzel tracking-[0.06em] doom-text-glow">
          <DecryptText text="THE ARMORY // MISSIONS" className="doom-energy-sweep" speedMs={32} />
        </h2>
        <p className="text-[#8ea296] text-sm sm:text-base max-w-2xl font-sans">
          Production-grade web applications and relational data systems built with precision engineering and clean architecture.
        </p>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onMouseEnter={() => doomsdayAudio.playHover()}
              onClick={() => {
                doomsdayAudio.playClick();
                setActiveCategory(cat);
              }}
              className={`px-4 py-2 rounded-md text-xs font-mono uppercase tracking-wider transition-all border cursor-pointer doom-border-beam ${
                activeCategory === cat
                  ? "border-[#00df81] bg-[#00df81] text-[#021008] font-bold shadow-[0_0_18px_rgba(0,223,129,0.28)] hover:border-[#f59e0b]"
                  : "border-emerald-500/25 bg-[#111412] text-[#8ea296] hover:text-white hover:border-[#f59e0b]/60"
              }`}
            >
              {cat === "All" ? "All Systems" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filteredProjects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: idx * 0.1 }}
          >
            <motion.div
              animate={
                isZeroG
                  ? {
                      y: [0, idx % 2 === 0 ? -8 : 8, 0],
                    }
                  : { y: 0 }
              }
              transition={
                isZeroG
                  ? { duration: 3.5, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.3 }
              }
              className="h-full"
            >
              <DoomTiltCard
                onMouseEnter={() => doomsdayAudio.playHover()}
                className="h-full"
              >
              <div className="doom-armor-shell shadow-doom-card group h-full">
                <div className="doom-armor-inner armor-plate p-6 flex flex-col justify-between doom-border-beam">
                  <div>
                    {/* Header Metadata */}
                    <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-white/[0.08]">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#00ff66] bg-[#00df81]/10 px-2.5 py-1 rounded border border-[#00df81]/30 flex items-center gap-1.5 font-bold">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00ff66]" />
                        <span>MOD-0{idx + 1} // {project.category}</span>
                      </span>

                      <button
                        onMouseEnter={() => doomsdayAudio.playHover()}
                        onClick={() => {
                          doomsdayAudio.playClick();
                          setSelectedProject(project);
                        }}
                        className="p-1.5 rounded border border-white/[0.08] text-[#8ea296] hover:text-[#00ff66] hover:border-[#00df81]/50 transition-colors cursor-pointer"
                        title="Inspect Architecture Specs"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Title & Tagline */}
                    <h3
                      onClick={() => {
                        doomsdayAudio.playClick();
                        setSelectedProject(project);
                      }}
                      className="text-xl font-bold font-heading text-white group-hover:text-[#00ff66] transition-colors cursor-pointer flex items-center justify-between gap-2"
                    >
                      <span>{project.title}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#00df81] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </h3>

                    <p className="text-xs font-sans text-[#8ea296] mt-2 mb-5 leading-relaxed line-clamp-2">
                      {project.tagline}
                    </p>

                    {/* Key Outcomes */}
                    <div className="space-y-2 mb-6">
                      {project.keyOutcomes.slice(0, 3).map((bullet, bIdx) => (
                        <div key={bIdx} className="flex items-start gap-2 text-xs text-[#e5e7eb] font-sans">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#00df81] shrink-0 mt-0.5" />
                          <span className="leading-snug">{bullet}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Metrics & Actions */}
                  <div>
                    {/* Metrics Grid */}
                    <div className="grid grid-cols-3 gap-2 mb-4 p-2.5 rounded-lg bg-[#040705]/90 border border-emerald-500/20 text-center">
                      {project.metrics.map((m, mIdx) => (
                        <div key={mIdx} className="flex flex-col">
                          <span className="text-[9px] font-mono text-[#8ea296] uppercase truncate">{m.label}</span>
                          <span className="text-xs font-bold font-mono text-[#00ff66] mt-0.5">{m.value}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#02130a] border border-emerald-500/25 text-emerald-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Footer */}
                    <div className="flex items-center justify-between gap-3 pt-3.5 border-t border-white/[0.08]">
                      <button
                        onMouseEnter={() => doomsdayAudio.playHover()}
                        onClick={() => {
                          doomsdayAudio.playClick();
                          setSelectedProject(project);
                        }}
                        className="text-xs font-mono text-[#00df81] hover:text-[#00ff66] flex items-center gap-1.5 transition-colors font-bold uppercase tracking-wider cursor-pointer"
                      >
                        <Terminal className="w-3.5 h-3.5" />
                        <span>Details</span>
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        onMouseEnter={() => doomsdayAudio.playHover()}
                        onClick={() => doomsdayAudio.playClick()}
                        className="px-3.5 py-1.5 rounded-md border border-emerald-500/35 bg-[#02130a] hover:border-[#f59e0b] hover:bg-gradient-to-r hover:from-[#00ff66] hover:to-[#f59e0b] hover:text-[#021008] text-xs font-mono font-bold text-white flex items-center gap-1.5 transition-all doom-border-beam"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>Source</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              </DoomTiltCard>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
