import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  Cpu, 
  BarChart3, 
  Code2, 
  Zap, 
  Scroll 
} from "lucide-react";
import { LeafVillageIcon, GithubIcon, UzumakiSpiralIcon } from "./Icons";
import { HankoStamp } from "./TraditionalElements";
import { useZeroGravity } from "../context/ZeroGravityContext";

export const ProjectModal: React.FC = () => {
  const { selectedProject, setSelectedProject } = useZeroGravity();

  if (!selectedProject) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-3xl max-h-[90vh] flex flex-col relative"
          onClick={(e: React.MouseEvent) => e.stopPropagation()}
        >
          {/* Top Wooden Roller Spindle of the Modal Makimono */}
          <div className="relative z-20 flex items-center justify-between -mb-2 px-3">
            <div className="w-6 sm:w-8 h-7 sm:h-9 rounded-l-md scroll-brass-cap flex items-center justify-center shadow-md">
              <div className="w-2 h-full bg-amber-200/40 rounded-l" />
            </div>
            <div className="flex-1 h-5 sm:h-6 scroll-wood-roller rounded-xs mx-0.5 relative flex items-center justify-center overflow-hidden">
              <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-hanko/70 to-transparent" />
            </div>
            <div className="w-6 sm:w-8 h-7 sm:h-9 rounded-r-md scroll-brass-cap flex items-center justify-center shadow-md">
              <div className="w-2 h-full bg-amber-200/40 rounded-r" />
            </div>
          </div>

          {/* Modal Washi Parchment Container */}
          <div className="washi-parchment border-x-2 border-wood-light/60 p-6 sm:p-8 flex flex-col rounded-sm shadow-2xl overflow-y-auto max-h-[82vh] relative">
            {/* Watermark Uzumaki Spiral */}
            <div className="absolute right-6 bottom-6 opacity-5 pointer-events-none">
              <UzumakiSpiralIcon className="w-56 h-56 text-hanko" />
            </div>

            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 p-2 rounded-md wooden-plaque-light border border-wood-light/60 text-ink-wash hover:text-hanko hover:brightness-105 transition-colors shadow-2xs"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Category & Badge */}
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-calligraphy text-hanko bg-hanko/10 px-3 py-1 rounded border border-hanko/30 flex items-center gap-1 font-bold">
                <LeafVillageIcon className="w-3.5 h-3.5 text-konoha-moss" />
                {selectedProject.category}
              </span>
              <HankoStamp kanji="密" size="sm" variant="square" />
            </div>

            {/* Project Title */}
            <h2 className="text-2xl sm:text-3xl font-extrabold text-ink-950 font-calligraphy mb-2">
              {selectedProject.title}
            </h2>
            <p className="text-sm sm:text-base font-serif text-hanko font-bold mb-6">
              {selectedProject.tagline}
            </p>

            {/* Performance Metrics Row */}
            <div className="grid grid-cols-3 gap-3 mb-6 p-4 rounded-md bg-[#FAF4E8] border border-wood-light/40 shadow-2xs text-center">
              {selectedProject.metrics.map((m, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="text-[10px] font-mono text-ink-wash uppercase tracking-wider">{m.label}</span>
                  <span className="text-base sm:text-lg font-bold text-ink-deep font-serif mt-0.5">{m.value}</span>
                </div>
              ))}
            </div>

            {/* Deep Description */}
            <div className="space-y-6 text-sm text-ink-charcoal font-serif relative z-10">
              <div>
                <h3 className="text-xs font-calligraphy uppercase text-hanko tracking-wider flex items-center gap-1.5 mb-2 font-bold">
                  <Scroll className="w-4 h-4 text-hanko" /> 任務背景 · Mission Background & Context
                </h3>
                <p className="leading-relaxed bg-[#FAF4E8] p-4 rounded-md border border-wood-light/40 shadow-2xs">
                  {selectedProject.description}
                </p>
              </div>

              {/* Architecture Highlights */}
              <div>
                <h3 className="text-xs font-calligraphy uppercase text-hanko tracking-wider flex items-center gap-1.5 mb-2 font-bold">
                  <Cpu className="w-4 h-4 text-hanko" /> 設計構造 · Architectural Decisions
                </h3>
                <div className="space-y-2">
                  {selectedProject.architecturePoints.map((point, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-3 rounded-md bg-[#FAF4E8] border border-wood-light/40 shadow-2xs">
                      <Zap className="w-4 h-4 text-hanko shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm font-mono text-ink-deep">{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Outcomes */}
              <div>
                <h3 className="text-xs font-calligraphy uppercase text-hanko tracking-wider flex items-center gap-1.5 mb-2 font-bold">
                  <BarChart3 className="w-4 h-4 text-hanko" /> 成果指標 · Key Outcomes
                </h3>
                <ul className="space-y-2">
                  {selectedProject.keyOutcomes.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-ink-charcoal">
                      <span className="text-hanko font-bold mt-0.5">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Pills as Wooden Fuda */}
              <div>
                <h3 className="text-xs font-calligraphy uppercase text-ink-wash tracking-wider flex items-center gap-1.5 mb-3 font-bold">
                  <Code2 className="w-4 h-4 text-hanko" /> 使用術法 · Stack Components
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded text-xs font-mono bg-[#EFE3CD] border border-wood-light/40 text-ink-charcoal font-semibold shadow-2xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center justify-between gap-3 mt-8 pt-6 border-t border-wood-light/40 relative z-10">
              <div className="text-xs font-serif text-ink-wash">
                Verified Production Architecture · Suryansh Sharma
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="wooden-plaque px-4 py-2 rounded-md text-xs font-serif text-parchment-100 flex items-center gap-2 border border-wood-cap hover:brightness-110 shadow-xs font-bold"
                >
                  <GithubIcon className="w-3.5 h-3.5 text-amber-300" />
                  <span className="font-calligraphy">GitHub Source</span>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Wooden Roller Spindle of the Modal Makimono */}
          <div className="relative z-20 flex items-center justify-between -mt-2 px-3">
            <div className="w-6 sm:w-8 h-7 sm:h-9 rounded-l-md scroll-brass-cap flex items-center justify-center shadow-md">
              <div className="w-2 h-full bg-amber-200/40 rounded-l" />
            </div>
            <div className="flex-1 h-5 sm:h-6 scroll-wood-roller rounded-xs mx-0.5 relative flex items-center justify-center overflow-hidden">
              <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-hanko/70 to-transparent" />
            </div>
            <div className="w-6 sm:w-8 h-7 sm:h-9 rounded-r-md scroll-brass-cap flex items-center justify-center shadow-md">
              <div className="w-2 h-full bg-amber-200/40 rounded-r" />
            </div>
          </div>
        </motion.div>

        {/* Backdrop click to dismiss */}
        <div className="absolute inset-0 -z-10" onClick={() => setSelectedProject(null)} />
      </div>
    </AnimatePresence>
  );
};
