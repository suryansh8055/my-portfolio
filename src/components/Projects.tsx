import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Maximize2, 
  Terminal, 
  CheckCircle2, 
  ArrowUpRight,
  Flame
} from "lucide-react";
import { GithubIcon } from "./Icons";
import { MinatoAvatar, SasukeAvatar, KakashiAvatar } from "./ShinobiCharacters";
import { HankoStamp } from "./TraditionalElements";
import { useZeroGravity } from "../context/ZeroGravityContext";
import { resumeData } from "../data/resumeData";

const projectMentors: Record<string, {
  name: string;
  role: string;
  kanji: string;
  hanko: string;
  avatar: React.FC<{ className?: string }>;
  accent: string;
}> = {
  "typing-speed-test": {
    name: "Minato Namikaze",
    role: "Flying Raijin Speed Master",
    kanji: "飛雷神",
    hanko: "雷",
    avatar: MinatoAvatar,
    accent: "border-amber-600/40 text-amber-900 bg-[#FBF2DE]",
  },
  "weather-app": {
    name: "Sasuke Uchiha",
    role: "Kirin Storm Meteorological Jutsu",
    kanji: "麒麟",
    hanko: "嵐",
    avatar: SasukeAvatar,
    accent: "border-purple-800/30 text-purple-950 bg-[#F8EEF8]",
  },
  "health-tracker": {
    name: "Kakashi Hatake",
    role: "System Architecture & Vital Telemetry",
    kanji: "写輪眼",
    hanko: "眼",
    avatar: KakashiAvatar,
    accent: "border-cyan-800/30 text-cyan-950 bg-[#EEF6F8]",
  },
};

export const Projects: React.FC = () => {
  const { isZeroG, setSelectedProject } = useZeroGravity();
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Web Applications", "AI & Data Systems"];

  const filteredProjects = activeCategory === "All"
    ? resumeData.projects
    : resumeData.projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-24 px-4 md:px-8 max-w-7xl mx-auto select-none">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center space-y-3 mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md washi-parchment border border-wood-light/60 text-ink-deep text-xs font-serif shadow-xs">
          <HankoStamp kanji="極" size="sm" variant="circle" />
          <span className="font-calligraphy text-hanko font-bold">木ノ葉極秘任務 · CLASSIFIED MISSIONS</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-ink-950 font-calligraphy tracking-tight">
          Featured Engineering Missions
        </h2>
        <p className="text-ink-wash text-sm sm:text-base max-w-xl font-serif">
          Production-grade applications and systems unrolled as ancient ninja assignment scrolls, designed for zero latency and unbreakable data integrity.
        </p>

        {/* Category Filter Pills Styled as Wooden Plaques */}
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
              {cat === "All" ? "All Missions (全任務)" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid of Unrolled Makimono Scrolls */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project, idx) => {
          const mentor = projectMentors[project.id];
          const MentorAvatar = mentor?.avatar;

          return (
            <div key={project.id} className="flex flex-col">
              {/* Top Wooden Roller Spindle */}
              <div className="flex items-center justify-between -mb-1 px-2 z-20">
                <div className="w-5 sm:w-6 h-5 rounded-l scroll-brass-cap shadow-sm" />
                <div className="flex-1 h-3.5 scroll-wood-roller mx-0.5 rounded-xs relative flex items-center justify-center">
                  <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-hanko/70 to-transparent" />
                </div>
                <div className="w-5 sm:w-6 h-5 rounded-r scroll-brass-cap shadow-sm" />
              </div>

              {/* Scroll Parchment Body */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                animate={
                  isZeroG
                    ? {
                        y: [0, (idx % 2 === 0 ? -12 : 12), 0],
                        rotate: [0, (idx % 2 === 0 ? 1 : -1), 0],
                      }
                    : {}
                }
                whileHover={{ y: -6 }}
                className="washi-parchment border-x border-wood-light/50 p-6 rounded-sm flex flex-col justify-between relative shadow-scroll hover:shadow-scroll-deep transition-all duration-300"
              >
                <div>
                  {/* Category & Hanko Seal Header */}
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <span className="text-[10px] font-calligraphy text-hanko bg-hanko/10 px-2.5 py-1 rounded border border-hanko/30 flex items-center gap-1 font-bold">
                      <Flame className="w-3 h-3 text-hanko" />
                      {project.category}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <HankoStamp kanji={mentor?.hanko || "秘"} size="sm" variant="square" />
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="p-1.5 rounded text-ink-wash hover:text-ink-deep hover:bg-black/5 transition-colors"
                        title="Expand Shinobi Architecture Specs"
                      >
                        <Maximize2 className="w-3.5 h-3.5 text-hanko" />
                      </button>
                    </div>
                  </div>

                  {/* Shinobi Mentor Specialization Badge */}
                  {mentor && MentorAvatar && (
                    <div className={`mb-3.5 px-2.5 py-1.5 rounded-md border flex items-center justify-between gap-2 shadow-2xs ${mentor.accent}`}>
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded bg-[#FAF1E3] border border-wood-light/40 flex items-center justify-center p-0.5">
                          <MentorAvatar className="w-5 h-5" />
                        </div>
                        <span className="text-[11px] font-serif font-bold text-ink-deep">{mentor.name}</span>
                      </div>
                      <span className="text-[10px] font-calligraphy tracking-widest font-bold text-hanko">{mentor.kanji}</span>
                    </div>
                  )}

                  {/* Title & Tagline in Sumi Calligraphy */}
                  <h3 
                    onClick={() => setSelectedProject(project)}
                    className="text-xl font-bold font-serif text-ink-deep hover:text-hanko transition-colors cursor-pointer flex items-center justify-between gap-2"
                  >
                    <span>{project.title}</span>
                    <ArrowUpRight className="w-4 h-4 text-hanko shrink-0" />
                  </h3>

                  <p className="text-xs font-serif text-ink-wash mt-1 mb-4 line-clamp-2">
                    {project.tagline}
                  </p>

                  {/* Key Outcomes Bullets */}
                  <div className="space-y-2 mb-6">
                    {project.keyOutcomes.slice(0, 3).map((bullet, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-2 text-xs text-ink-charcoal font-serif">
                        <CheckCircle2 className="w-3.5 h-3.5 text-hanko shrink-0 mt-0.5 opacity-90" />
                        <span className="leading-snug">{bullet}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Section: Metrics & Action Links */}
                <div>
                  {/* Metrics Grid */}
                  <div className="grid grid-cols-3 gap-2 mb-4 p-2.5 rounded-md bg-[#FAF4E8] border border-wood-light/40 text-center shadow-2xs">
                    {project.metrics.map((m, mIdx) => (
                      <div key={mIdx} className="flex flex-col">
                        <span className="text-[9px] font-mono text-ink-wash uppercase">{m.label}</span>
                        <span className="text-xs font-bold font-serif text-ink-deep mt-0.5">{m.value}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Tags Styled as Wooden Fuda Chips */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#EFE3CD] border border-wood-light/40 text-ink-charcoal font-semibold shadow-2xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons as Wooden Plaques */}
                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-wood-light/30">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-serif text-ink-deep hover:text-hanko flex items-center gap-1.5 transition-colors font-bold"
                    >
                      <Terminal className="w-3.5 h-3.5 text-hanko" />
                      <span className="font-calligraphy">Inspect Specs</span>
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="wooden-plaque px-3.5 py-1.5 rounded-md text-xs font-serif text-parchment-100 flex items-center gap-1.5 border border-wood-cap hover:brightness-110 shadow-xs"
                    >
                      <GithubIcon className="w-3.5 h-3.5 text-amber-300" />
                      <span className="font-calligraphy">Scroll Source</span>
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* Bottom Wooden Roller Spindle */}
              <div className="flex items-center justify-between -mt-1 px-2 z-20">
                <div className="w-5 sm:w-6 h-5 rounded-l scroll-brass-cap shadow-sm" />
                <div className="flex-1 h-3.5 scroll-wood-roller mx-0.5 rounded-xs relative flex items-center justify-center">
                  <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-hanko/70 to-transparent" />
                </div>
                <div className="w-5 sm:w-6 h-5 rounded-r scroll-brass-cap shadow-sm" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
