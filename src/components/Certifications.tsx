import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  ExternalLink,
  Calendar,
  CheckCircle2,
  ShieldCheck
} from "lucide-react";
import { resumeData } from "../data/resumeData";
import { DecryptText, DoomTiltCard } from "./DoomsdayText";
import { doomsdayAudio } from "../utils/doomsdayAudio";

export const Certifications: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = [
    "All",
    "Cloud Architecture",
    "Artificial Intelligence",
    "Data Science & Analytics",
    "Database Systems"
  ];

  const filteredCerts =
    activeCategory === "All"
      ? resumeData.certifications
      : resumeData.certifications.filter((c) => c.category === activeCategory);

  return (
    <section
      id="vault"
      className="relative py-24 px-4 md:px-10 xl:px-16 max-w-7xl mx-auto w-full select-none"
    >
      {/* Section Header */}
      <div className="flex flex-col items-center text-center space-y-3 mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md border border-emerald-500/35 bg-[#02130a]/85 text-[#00df81] text-[11px] font-mono tracking-widest uppercase">
          <Award className="w-3.5 h-3.5 text-[#00ff66]" />
          <DecryptText text="SECTOR 05 // CREDENTIALS & CERTIFICATIONS VAULT" speedMs={18} />
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-[#e2e8f0] font-cinzel tracking-[0.06em] doom-text-glow">
          <DecryptText text="VERIFIED CREDENTIALS" className="doom-energy-sweep" speedMs={30} />
        </h2>
        <p className="text-[#8ea296] text-sm sm:text-base max-w-xl font-sans">
          Industry-accredited certifications covering AWS Cloud Architecture, AI, Deep Learning, NLP, Data Science, and Relational DBMS.
        </p>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onMouseEnter={() => doomsdayAudio.playHover()}
              onClick={() => {
                doomsdayAudio.playClick();
                setActiveCategory(cat);
              }}
              className={`px-3.5 py-2 rounded-md text-xs font-mono uppercase tracking-wider transition-all border cursor-pointer doom-border-beam ${
                activeCategory === cat
                  ? "border-[#00df81] bg-[#00df81] text-[#021008] font-bold shadow-[0_0_18px_rgba(0,223,129,0.28)] hover:border-[#f59e0b]"
                  : "border-emerald-500/25 bg-[#111412] text-[#8ea296] hover:text-white hover:border-[#f59e0b]/60"
              }`}
            >
              {cat === "All" ? "All Credentials" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCerts.map((cert, idx) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
          >
            <DoomTiltCard
              onMouseEnter={() => doomsdayAudio.playHover()}
              className="h-full"
            >
              <div className="doom-armor-shell shadow-doom-card group h-full">
                <div className="doom-armor-inner armor-plate p-6 flex flex-col justify-between relative overflow-hidden doom-border-beam">
                  <div>
                    {/* Header Badge & Date */}
                    <div className="flex items-center justify-between gap-2 pb-3.5 mb-4 border-b border-white/[0.08]">
                      <span className="text-[10px] font-mono uppercase text-[#00ff66] bg-[#00df81]/10 px-2.5 py-1 rounded border border-[#00df81]/30 flex items-center gap-1.5 font-bold">
                        <ShieldCheck className="w-3 h-3" />
                        {cert.credentialBadge}
                      </span>

                      <span className="text-[11px] font-mono text-[#8ea296] flex items-center gap-1 shrink-0">
                        <Calendar className="w-3 h-3 text-[#00df81]" />
                        {cert.date}
                      </span>
                    </div>

                    {/* Title & Issuer */}
                    <h3 className="text-lg font-bold font-heading text-white group-hover:text-[#00ff66] transition-colors mb-1">
                      {cert.title}
                    </h3>
                    <div className="text-xs font-mono text-[#00df81] font-semibold mb-4">
                      {cert.issuer}
                    </div>

                    {/* Skills Acquired */}
                    <div className="space-y-1.5 mb-5">
                      <div className="text-[10px] font-mono uppercase text-[#8ea296] tracking-wider mb-2 font-bold">
                        // Verified Competencies
                      </div>
                      {cert.skillsAcquired.map((skill, sIdx) => (
                        <div key={sIdx} className="flex items-start gap-2 text-xs text-[#e5e7eb] font-sans">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#00df81] shrink-0 mt-0.5" />
                          <span className="leading-snug">{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono text-[#8ea296] uppercase">
                      {cert.category}
                    </span>
                    {cert.verificationUrl && (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noreferrer"
                        onMouseEnter={() => doomsdayAudio.playHover()}
                        onClick={() => doomsdayAudio.playClick()}
                        className="px-2.5 py-1 rounded border border-emerald-500/30 bg-[#02130a] text-[11px] font-mono text-[#00ff66] hover:border-[#f59e0b] hover:bg-gradient-to-r hover:from-[#00ff66] hover:to-[#f59e0b] hover:text-[#021008] font-bold flex items-center gap-1 transition-all doom-border-beam"
                      >
                        <span>Verify</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </DoomTiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
