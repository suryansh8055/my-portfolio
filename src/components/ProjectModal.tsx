import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  Cpu,
  BarChart3,
  Code2,
  Zap,
  Terminal
} from "lucide-react";
import { GithubIcon } from "./Icons";
import { useZeroGravity } from "../context/ZeroGravityContext";

export const ProjectModal: React.FC = () => {
  const { selectedProject, setSelectedProject } = useZeroGravity();

  if (!selectedProject) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md select-none"
        onClick={() => setSelectedProject(null)}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-3xl max-h-[90vh] doom-armor-shell shadow-[0_25px_75px_rgba(0,0,0,0.9)]"
          onClick={(e: React.MouseEvent) => e.stopPropagation()}
        >
          <div className="doom-armor-inner armor-plate p-6 sm:p-8 max-h-[89vh] overflow-y-auto relative">
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 p-2 rounded-md bg-[#040705] border border-emerald-500/30 text-[#8ea296] hover:text-[#00ff66] hover:border-[#00ff66] transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Category & Status Badge */}
            <div className="flex flex-wrap items-center gap-2 mb-4 pr-10">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#00ff66] bg-[#00df81]/10 px-3 py-1 rounded border border-[#00df81]/35 font-bold">
                {selectedProject.category}
              </span>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#8ea296] bg-white/[0.04] px-3 py-1 rounded border border-white/[0.08]">
                ARCHITECTURE SPECIFICATION
              </span>
            </div>

            {/* Project Title */}
            <h2 className="text-2xl sm:text-3xl font-black font-display text-white mb-2 doom-text-glow">
              {selectedProject.title}
            </h2>
            <p className="text-sm sm:text-base font-sans text-[#00df81] mb-6">
              {selectedProject.tagline}
            </p>

            {/* Performance Metrics Row */}
            <div className="grid grid-cols-3 gap-3 mb-6 p-4 rounded-lg bg-[#040705]/90 border border-emerald-500/25 text-center">
              {selectedProject.metrics.map((m, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="text-[10px] font-mono text-[#8ea296] uppercase tracking-wider">{m.label}</span>
                  <span className="text-base sm:text-lg font-bold text-[#00ff66] font-mono mt-0.5">{m.value}</span>
                </div>
              ))}
            </div>

            {/* Content Blocks */}
            <div className="space-y-6 text-sm text-[#e5e7eb] font-sans">
              <div>
                <h3 className="text-xs font-mono uppercase text-[#00df81] tracking-wider flex items-center gap-1.5 mb-2 font-bold">
                  <Terminal className="w-4 h-4 text-[#00ff66]" /> System Context &amp; Overview
                </h3>
                <p className="leading-relaxed bg-[#040705]/80 p-4 rounded-lg border border-white/[0.08]">
                  {selectedProject.description}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase text-[#00df81] tracking-wider flex items-center gap-1.5 mb-2 font-bold">
                  <Cpu className="w-4 h-4 text-[#00ff66]" /> Architectural Engineering Decisions
                </h3>
                <div className="space-y-2">
                  {selectedProject.architecturePoints.map((point, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-3 rounded-lg bg-[#040705]/80 border border-white/[0.08]">
                      <Zap className="w-4 h-4 text-[#00ff66] shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm font-mono text-[#e5e7eb]">{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase text-[#00df81] tracking-wider flex items-center gap-1.5 mb-2 font-bold">
                  <BarChart3 className="w-4 h-4 text-[#00ff66]" /> Key Engineering Outcomes
                </h3>
                <ul className="space-y-2">
                  {selectedProject.keyOutcomes.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#e5e7eb]">
                      <span className="text-[#00ff66] font-bold mt-0.5">&gt;</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase text-[#8ea296] tracking-wider flex items-center gap-1.5 mb-3 font-bold">
                  <Code2 className="w-4 h-4 text-[#00df81]" /> Technology Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded text-xs font-mono bg-[#02130a] border border-emerald-500/30 text-[#00df81] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 mt-8 pt-6 border-t border-white/[0.08]">
              <div className="text-xs font-mono text-[#8ea296]">
                DEPLOYED BY SURYANSH SHARMA
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-md border border-emerald-500/35 bg-[#02130a] text-xs font-mono text-white hover:border-[#00ff66] hover:text-[#00ff66] flex items-center gap-2 transition-colors uppercase font-bold"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>Source Code</span>
                </a>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-md border-2 border-[#00df81] bg-[#00df81] text-xs font-mono text-[#021008] font-bold uppercase flex items-center gap-2 hover:bg-white hover:border-white hover:text-black transition-all shadow-[0_0_16px_rgba(0,223,129,0.28)]"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open Repository</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
