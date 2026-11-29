import React from "react";
import { motion } from "framer-motion";
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  CheckCircle2
} from "lucide-react";
import { LeafVillageIcon } from "./Icons";
import { HankoStamp } from "./TraditionalElements";
import { resumeData } from "../data/resumeData";

export const ExperienceTimeline: React.FC = () => {
  return (
    <section id="flightlog" className="relative py-24 px-4 md:px-8 max-w-6xl mx-auto select-none">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center space-y-3 mb-20">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md washi-parchment border border-wood-light/60 text-ink-deep text-xs font-serif shadow-xs">
          <HankoStamp kanji="歴" size="sm" variant="circle" />
          <span className="font-calligraphy text-hanko font-bold">木ノ葉経歴録 · FLIGHT LOG & FIELD SIMULATIONS</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-ink-950 font-calligraphy tracking-tight">
          Practical Experience & Academics
        </h2>
        <p className="text-ink-wash text-sm sm:text-base max-w-xl font-serif">
          Chronological record of enterprise cloud simulations, deep learning specializations, and collegiate engineering laboratories.
        </p>
      </div>

      {/* Vertical Timeline Structure */}
      <div className="relative">
        {/* Braided Silk Himo Line with Wood-Stain Accents */}
        <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-1 -translate-x-1/2 bg-gradient-to-b from-hanko via-wood-cap to-konoha-moss opacity-50 pointer-events-none rounded-full shadow-xs" />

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
                {/* Center Node: Traditional Konoha Hanko Seal */}
                <div className="absolute left-4 sm:left-1/2 top-6 -translate-x-1/2 w-9 h-9 rounded-full washi-parchment border-2 border-hanko flex items-center justify-center shadow-md z-20">
                  <LeafVillageIcon className="w-4 h-4 text-hanko" />
                </div>

                {/* Content Card Styled as Unrolled Makimono Scroll */}
                <div className={`w-full sm:w-[calc(50%-2.5rem)] ml-12 sm:ml-0 flex flex-col`}>
                  {/* Top Wooden Roller */}
                  <div className="flex items-center justify-between -mb-1 px-2 z-20">
                    <div className="w-5 h-5 rounded-l scroll-brass-cap shadow-sm" />
                    <div className="flex-1 h-3.5 scroll-wood-roller mx-0.5 rounded-xs" />
                    <div className="w-5 h-5 rounded-r scroll-brass-cap shadow-sm" />
                  </div>

                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 30 : -30, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.15 }}
                    className="washi-parchment border-x border-wood-light/50 p-6 sm:p-7 relative shadow-scroll hover:shadow-scroll-deep transition-all duration-300 rounded-sm"
                  >
                    {/* Header: Role & Organization */}
                    <div className="mb-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-serif text-hanko mb-1">
                        <span className="flex items-center gap-1.5 font-bold font-mono">
                          <Calendar className="w-3.5 h-3.5" />
                          {exp.duration}
                        </span>
                        <span className="px-2.5 py-0.5 rounded text-[10px] font-calligraphy bg-hanko/10 border border-hanko/30 text-hanko font-bold">
                          {exp.type}
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold font-serif text-ink-deep">
                        {exp.role}
                      </h3>

                      <div className="text-sm font-serif text-hanko font-semibold mt-0.5 flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5 text-hanko shrink-0" />
                        <span>{exp.organization}</span>
                      </div>

                      <div className="text-[11px] font-mono text-ink-wash mt-1 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-ink-wash" />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    {/* Summary */}
                    <p className="text-xs sm:text-sm text-ink-charcoal leading-relaxed mb-4 font-serif">
                      {exp.description}
                    </p>

                    {/* Impact Bullets */}
                    <div className="space-y-2 mb-5">
                      {exp.impactBullets.map((bullet, bIdx) => (
                        <div key={bIdx} className="flex items-start gap-2 text-xs text-ink-charcoal font-serif">
                          <CheckCircle2 className="w-3.5 h-3.5 text-hanko shrink-0 mt-0.5 opacity-90" />
                          <span className="leading-snug">{bullet}</span>
                        </div>
                      ))}
                    </div>

                    {/* Skills Pills Styled as Wooden Fuda Chips */}
                    <div className="pt-3 border-t border-wood-light/30 flex flex-wrap gap-1.5">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#EFE3CD] border border-wood-light/40 text-ink-charcoal font-semibold shadow-2xs"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>

                  {/* Bottom Wooden Roller */}
                  <div className="flex items-center justify-between -mt-1 px-2 z-20">
                    <div className="w-5 h-5 rounded-l scroll-brass-cap shadow-sm" />
                    <div className="flex-1 h-3.5 scroll-wood-roller mx-0.5 rounded-xs" />
                    <div className="w-5 h-5 rounded-r scroll-brass-cap shadow-sm" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
