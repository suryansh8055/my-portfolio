import React from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  Activity
} from "lucide-react";
import { resumeData } from "../data/resumeData";
import { DecryptText, DoomTiltCard } from "./DoomsdayText";
import { doomsdayAudio } from "../utils/doomsdayAudio";

export const ExperienceTimeline: React.FC = () => {
  return (
    <section
      id="flightlog"
      className="relative py-24 px-4 md:px-10 xl:px-16 max-w-6xl mx-auto w-full select-none"
    >
      {/* Section Header */}
      <div className="flex flex-col items-center text-center space-y-3 mb-20">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md border border-emerald-500/35 bg-[#02130a]/85 text-[#00df81] text-[11px] font-mono tracking-widest uppercase">
          <Activity className="w-3.5 h-3.5 text-[#00ff66]" />
          <DecryptText text="SECTOR 04 // FLIGHT LOG & EXPERIENCE" speedMs={18} />
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-[#e2e8f0] font-cinzel tracking-[0.06em] doom-text-glow">
          <DecryptText text="EXPERIENCE & SIMULATIONS" className="doom-energy-sweep" speedMs={30} />
        </h2>
        <p className="text-[#8ea296] text-sm sm:text-base max-w-xl font-sans">
          Chronological operational record across cloud architecture simulations, AI &amp; data science tracks, and collegiate labs.
        </p>
      </div>

      {/* Vertical Tactical Timeline */}
      <div className="relative">
        {/* Glowing Emerald Spine */}
        <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 -translate-x-1/2 bg-gradient-to-b from-[#00ff66] via-[#00df81]/60 to-emerald-900/20 pointer-events-none shadow-[0_0_15px_rgba(0,255,102,0.45)]" />

        <div className="space-y-12">
          {resumeData.experiences.map((exp, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={exp.id}
                className={`relative flex flex-col sm:flex-row items-start ${
                  isEven ? "sm:flex-row-reverse" : ""
                } gap-8`}
              >
                {/* Center HUD Node Pin */}
                <div className="absolute left-4 sm:left-1/2 top-6 -translate-x-1/2 w-8 h-8 rounded-md bg-[#050505] border-2 border-[#00df81] flex items-center justify-center shadow-[0_0_18px_rgba(0,255,102,0.5)] z-20">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#00ff66]" />
                </div>

                {/* Experience Card */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 24 : -24, y: 16 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="w-full sm:w-[calc(50%-2.5rem)] ml-12 sm:ml-0"
                >
                  <DoomTiltCard onMouseEnter={() => doomsdayAudio.playHover()}>
                    <div className="doom-armor-shell shadow-doom-card">
                      <div className="doom-armor-inner armor-plate p-6 sm:p-7 doom-border-beam">
                        <div className="mb-4">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono mb-2">
                            <span className="flex items-center gap-1.5 font-bold text-[#00ff66]">
                              <Calendar className="w-3.5 h-3.5" />
                              {exp.duration}
                            </span>
                            <span className="px-2.5 py-0.5 rounded bg-[#00df81]/10 border border-[#00df81]/30 text-[#00df81] text-[10px] uppercase font-semibold">
                              {exp.type}
                            </span>
                          </div>

                          <h3 className="text-lg sm:text-xl font-bold font-heading text-white">
                            {exp.role}
                          </h3>

                          <div className="text-sm font-mono text-[#00df81] font-semibold mt-1 flex items-center gap-1.5">
                            <Briefcase className="w-3.5 h-3.5 shrink-0" />
                            <span>{exp.organization}</span>
                          </div>

                          <div className="text-[11px] font-mono text-[#8ea296] mt-1 flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            <span>{exp.location}</span>
                          </div>
                        </div>

                        <p className="text-xs sm:text-sm text-[#e5e7eb] leading-relaxed mb-4 font-sans">
                          {exp.description}
                        </p>

                        <div className="space-y-2 mb-5">
                          {exp.impactBullets.map((bullet, bIdx) => (
                            <div key={bIdx} className="flex items-start gap-2 text-xs text-[#e5e7eb] font-sans">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#00ff66] shrink-0 mt-0.5" />
                              <span className="leading-snug">{bullet}</span>
                            </div>
                          ))}
                        </div>

                        <div className="pt-3.5 border-t border-white/[0.08] flex flex-wrap gap-1.5">
                          {exp.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-[#02130a] border border-emerald-500/25 text-emerald-200 font-medium"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </DoomTiltCard>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
