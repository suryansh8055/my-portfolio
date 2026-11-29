import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  ExternalLink, 
  Calendar, 
  CheckCircle,
  Scroll
} from "lucide-react";
import { LeafVillageIcon, UzumakiSpiralIcon } from "./Icons";
import { HankoStamp } from "./TraditionalElements";
import { resumeData } from "../data/resumeData";

export const Certifications: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = [
    "All",
    "Cloud Architecture",
    "Artificial Intelligence",
    "Data Science & Analytics",
    "Database Systems"
  ];

  const filteredCerts = activeCategory === "All"
    ? resumeData.certifications
    : resumeData.certifications.filter(c => c.category === activeCategory);

  return (
    <section id="vault" className="relative py-24 px-4 md:px-8 max-w-7xl mx-auto select-none">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center space-y-3 mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md washi-parchment border border-wood-light/60 text-ink-deep text-xs font-serif shadow-xs">
          <HankoStamp kanji="免" size="sm" variant="circle" />
          <span className="font-calligraphy text-hanko font-bold">木ノ葉免許皆伝 · MASTERED SCROLLS VAULT</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-ink-950 font-calligraphy tracking-tight">
          Verified Certifications & Scrolls
        </h2>
        <p className="text-ink-wash text-sm sm:text-base max-w-xl font-serif">
          Formally accredited certifications spanning cloud enterprise systems, deep neural architectures, and relational database internals.
        </p>

        {/* Filter Badges as Wooden Plaques */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-md text-xs font-serif transition-all duration-200 border ${
                activeCategory === cat
                  ? "wooden-plaque text-amber-200 font-bold border-hanko shadow-plaque"
                  : "wooden-plaque-light text-ink-wash hover:text-ink-deep hover:brightness-105"
              }`}
            >
              {cat === "All" ? "All Scrolls (全伝書)" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Responsive Grid of Unrolled Scrolls */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCerts.map((cert, idx) => (
          <div key={cert.id} className="flex flex-col">
            {/* Top Wooden Roller Spindle */}
            <div className="flex items-center justify-between -mb-1 px-2 z-20">
              <div className="w-5 h-5 rounded-l scroll-brass-cap shadow-sm" />
              <div className="flex-1 h-3.5 scroll-wood-roller mx-0.5 rounded-xs relative flex items-center justify-center">
                <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-hanko/70 to-transparent" />
              </div>
              <div className="w-5 h-5 rounded-r scroll-brass-cap shadow-sm" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="washi-parchment border-x border-wood-light/50 p-6 rounded-sm flex flex-col justify-between relative shadow-scroll hover:shadow-scroll-deep transition-all duration-300"
            >
              {/* Subtle Uzumaki Watermark */}
              <div className="absolute right-2 -bottom-2 opacity-5 pointer-events-none">
                <UzumakiSpiralIcon className="w-32 h-32 text-hanko" />
              </div>

              <div>
                {/* Category & Date Header */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[10px] font-calligraphy text-hanko bg-hanko/10 px-2.5 py-1 rounded border border-hanko/30 flex items-center gap-1.5 font-bold">
                    <LeafVillageIcon className="w-3 h-3 text-konoha-moss" />
                    {cert.credentialBadge}
                  </span>

                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono text-ink-wash flex items-center gap-1 font-semibold">
                      <Calendar className="w-3 h-3" />
                      {cert.date}
                    </span>
                    <HankoStamp kanji="証" size="sm" variant="square" />
                  </div>
                </div>

                {/* Title & Issuer in Calligraphy & Serif */}
                <h3 className="text-lg font-bold font-serif text-ink-deep mb-1">
                  {cert.title}
                </h3>
                <div className="text-xs font-serif text-hanko font-bold mb-4">
                  {cert.issuer}
                </div>

                {/* Core Competencies Acquired */}
                <div className="space-y-1.5 mb-5">
                  <div className="text-[10px] font-calligraphy uppercase text-ink-charcoal tracking-wider mb-2 font-bold flex items-center gap-1">
                    <Scroll className="w-3 h-3 text-hanko" /> Mastered Competencies:
                  </div>
                  {cert.skillsAcquired.map((skill, sIdx) => (
                    <div key={sIdx} className="flex items-start gap-2 text-xs text-ink-charcoal font-serif">
                      <CheckCircle className="w-3.5 h-3.5 text-hanko shrink-0 mt-0.5" />
                      <span className="leading-tight">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Verification Footer */}
              <div className="pt-4 border-t border-wood-light/30 flex items-center justify-between relative z-10">
                <span className="text-[10px] font-mono text-ink-wash font-semibold">
                  {cert.category}
                </span>
                {cert.verificationUrl && (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="wooden-plaque-light px-2.5 py-1 rounded text-xs font-serif text-ink-deep flex items-center gap-1 transition-all font-bold border border-wood-light/60 hover:brightness-105 shadow-2xs"
                  >
                    <span className="font-calligraphy">Verify Scroll</span>
                    <ExternalLink className="w-3 h-3 text-hanko" />
                  </a>
                )}
              </div>
            </motion.div>

            {/* Bottom Wooden Roller Spindle */}
            <div className="flex items-center justify-between -mt-1 px-2 z-20">
              <div className="w-5 h-5 rounded-l scroll-brass-cap shadow-sm" />
              <div className="flex-1 h-3.5 scroll-wood-roller mx-0.5 rounded-xs relative flex items-center justify-center">
                <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-hanko/70 to-transparent" />
              </div>
              <div className="w-5 h-5 rounded-r scroll-brass-cap shadow-sm" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
