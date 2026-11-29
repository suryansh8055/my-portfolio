import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  GraduationCap, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  ExternalLink,
  Flame
} from "lucide-react";
import { LeafVillageIcon } from "./Icons";
import { KakashiAvatar, ItachiAvatar, AkatsukiCloudIcon } from "./ShinobiCharacters";
import { HankoStamp } from "./TraditionalElements";
import { useZeroGravity } from "../context/ZeroGravityContext";
import { resumeData } from "../data/resumeData";

export const BentoGrid: React.FC = () => {
  const { isZeroG } = useZeroGravity();
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'languages' | 'domains' | 'tools'>('all');
  const [currentTime, setCurrentTime] = useState("");

  // Live IST Clock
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
    { name: "Java", kanji: "爪", category: "languages", level: "OOP & Algorithmic Architecture" },
    { name: "Python", kanji: "蛇", category: "languages", level: "Senjutsu Data & AI Engine" },
    { name: "JavaScript", kanji: "迅", category: "languages", level: "Dynamic DOM Jutsu" },
    { name: "SQL", kanji: "封", category: "languages", level: "3NF Relational Schemas" },
    { name: "HTML5 / CSS3", kanji: "変", category: "languages", level: "Visual Transformation" },
    { name: "Artificial Intelligence", kanji: "智", category: "domains", level: "Sage Mode Heuristics" },
    { name: "Deep Learning", kanji: "深", category: "domains", level: "Neural Network Pathways" },
    { name: "Natural Language Processing", kanji: "言", category: "domains", level: "Linguistic Decryption" },
    { name: "Data Science & Analytics", kanji: "数", category: "domains", level: "Statistical Divination" },
    { name: "DBMS & 3NF Normalization", kanji: "構", category: "domains", level: "Relational Chakra Architecture" },
    { name: "Cybersecurity & Incident Response", kanji: "防", category: "domains", level: "Barrier Ninjutsu & Defense" },
    { name: "Git & Version Control", kanji: "歴", category: "tools", level: "Scroll Revision Control" },
    { name: "VS Code", kanji: "器", category: "tools", level: "Shinobi Workbench" },
    { name: "OpenWeatherMap API", kanji: "天", category: "tools", level: "Meteorological Jutsu" },
    { name: "AWS Architecture Concepts", kanji: "雲", category: "tools", level: "Cloud Sky Infrastructure" },
  ];

  const filteredSkills = selectedCategory === 'all'
    ? allSkills
    : allSkills.filter(s => s.category === selectedCategory);

  return (
    <section id="architecture" className="relative py-24 px-4 md:px-8 max-w-7xl mx-auto select-none">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center space-y-3 mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md washi-parchment border border-wood-light/60 text-ink-deep text-xs font-serif shadow-xs">
          <HankoStamp kanji="術" size="sm" variant="circle" />
          <span className="font-calligraphy text-hanko font-bold">木ノ葉忍術体系 · ARCHITECTURE OF ME</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-ink-950 font-calligraphy tracking-tight">
          Elemental Natures & Jutsu Arsenal
        </h2>
        <p className="text-ink-wash text-sm sm:text-base max-w-xl font-serif">
          Modular breakdown of my technical repertoire, academy training path, and system specializations unrolled in ancient scrolls.
        </p>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* TILE 1: Interactive Jutsu Arsenal Scroll (Span 8 Cols) */}
        <div className="md:col-span-8 flex flex-col">
          {/* Top Wooden Roller */}
          <div className="flex items-center justify-between -mb-1 px-2 z-20">
            <div className="w-5 h-5 rounded-l scroll-brass-cap shadow-sm" />
            <div className="flex-1 h-3.5 scroll-wood-roller mx-0.5 rounded-xs" />
            <div className="w-5 h-5 rounded-r scroll-brass-cap shadow-sm" />
          </div>

          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.3 }}
            className="washi-parchment p-6 sm:p-8 rounded-sm border-x border-wood-light/50 flex flex-col justify-between relative shadow-scroll"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div>
                    <span className="text-xs font-calligraphy text-hanko uppercase tracking-wider flex items-center gap-1.5 font-bold">
                      <Flame className="w-4 h-4 text-hanko animate-bounce" /> 忍術目録 (Jutsu Arsenal)
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold font-serif text-ink-deep mt-1">
                      Mastered Elemental Badges
                    </h3>
                  </div>

                  <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-md washi-parchment border border-wood-light/60 shadow-2xs">
                    <div className="w-7 h-7 rounded-md bg-[#FAF1E3] border border-cyan-700/30 flex items-center justify-center p-0.5">
                      <KakashiAvatar className="w-6 h-6" />
                    </div>
                    <div className="text-[10px] font-serif leading-tight">
                      <div className="text-ink-deep font-bold font-calligraphy">Kakashi Hatake (六代目)</div>
                      <div className="text-ink-wash">Copy Ninja Audit Verified</div>
                    </div>
                  </div>
                </div>

                {/* Filter Tabs Styled as Wooden Plaques */}
                <div className="flex items-center gap-1 bg-[#EFE4CF] p-1 rounded-md border border-wood-light/40 text-xs font-serif">
                  {(['all', 'languages', 'domains', 'tools'] as const).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1 rounded capitalize transition-all ${
                        selectedCategory === cat
                          ? "wooden-plaque text-amber-200 font-bold border-hanko shadow-2xs"
                          : "text-ink-wash hover:text-ink-deep hover:bg-black/5"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <p className="text-xs font-serif text-ink-wash mb-6">
                Hover, filter, or activate Chakra Mode in the navigation scroll to hurl these wooden fuda badges with spring physics.
              </p>

              {/* Draggable & Floating Rustic Wooden Badges (Ema / Fuda) */}
              <div className="flex flex-wrap gap-2.5 min-h-[160px] p-4 rounded-md bg-[#EBE0C7]/80 border border-wood-light/40 relative">
                {filteredSkills.map((skill, idx) => (
                  <motion.div
                    key={skill.name}
                    drag={isZeroG}
                    dragConstraints={{ left: -100, right: 100, top: -60, bottom: 60 }}
                    dragElastic={0.4}
                    whileDrag={{ scale: 1.15, zIndex: 50 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    animate={
                      isZeroG
                        ? {
                            y: [0, (idx % 2 === 0 ? -10 : 10), 0],
                            rotate: [0, (idx % 2 === 0 ? 2 : -2), 0],
                          }
                        : {}
                    }
                    transition={{
                      y: { duration: 3 + (idx % 3), repeat: Infinity, ease: "easeInOut" },
                      rotate: { duration: 4 + (idx % 2), repeat: Infinity, ease: "easeInOut" },
                    }}
                    className={`wooden-plaque px-3 py-1.5 rounded-md text-xs font-serif cursor-grab active:cursor-grabbing border border-wood-cap shadow-plaque flex items-center gap-2 ${
                      idx % 3 === 0 ? "brightness-105" : ""
                    }`}
                  >
                    <span className="font-calligraphy text-amber-300 font-bold text-xs">{skill.kanji}</span>
                    <span className="font-bold text-parchment-100">{skill.name}</span>
                    <span className="text-[10px] opacity-80 text-parchment-300 border-l border-amber-500/40 pl-1.5 font-serif">
                      {skill.level}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] font-serif text-ink-wash mt-6 pt-4 border-t border-wood-light/30">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-hanko animate-ping" />
                <span>15 Mastered Ninjutsu Modules Armed</span>
              </span>
              <span className="text-hanko font-bold font-calligraphy">Chakra State: {isZeroG ? "AWAKENED" : "DORMANT"}</span>
            </div>
          </motion.div>

          {/* Bottom Wooden Roller */}
          <div className="flex items-center justify-between -mt-1 px-2 z-20">
            <div className="w-5 h-5 rounded-l scroll-brass-cap shadow-sm" />
            <div className="flex-1 h-3.5 scroll-wood-roller mx-0.5 rounded-xs" />
            <div className="w-5 h-5 rounded-r scroll-brass-cap shadow-sm" />
          </div>
        </div>

        {/* TILE 2: Ninja Academy & Scholastic Journey (Span 4 Cols) */}
        <div className="md:col-span-4 flex flex-col">
          <div className="flex items-center justify-between -mb-1 px-2 z-20">
            <div className="w-5 h-5 rounded-l scroll-brass-cap shadow-sm" />
            <div className="flex-1 h-3.5 scroll-wood-roller mx-0.5 rounded-xs" />
            <div className="w-5 h-5 rounded-r scroll-brass-cap shadow-sm" />
          </div>

          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.3 }}
            className="washi-parchment p-6 sm:p-7 rounded-sm border-x border-wood-light/50 flex flex-col justify-between relative shadow-scroll h-full"
          >
            <div>
              <span className="text-xs font-calligraphy text-hanko uppercase tracking-wider flex items-center gap-1.5 mb-2 font-bold">
                <GraduationCap className="w-4 h-4 text-hanko" /> 忍者学校 (Academy Path)
              </span>
              <h3 className="text-xl font-bold font-serif text-ink-deep mb-4">
                Ninja Academy Path
              </h3>

              {/* University Card */}
              <div className="p-4 rounded-lg bg-[#FAF4E8] border border-wood-light/40 space-y-2 mb-4 shadow-2xs">
                <div className="text-xs font-mono text-hanko font-bold flex items-center justify-between">
                  <span>2023 – 2027 · ACTIVE PATH</span>
                  <HankoStamp kanji="学" size="sm" />
                </div>
                <div className="font-bold text-ink-deep text-sm font-serif">
                  ABES Institute of Technology, Ghaziabad
                </div>
                <div className="text-xs font-serif text-hanko font-semibold">
                  B.Tech in Computer Science Engineering (Artificial Intelligence)
                </div>
                <p className="text-[11px] text-ink-wash leading-relaxed pt-1 font-serif">
                  Specialized training in AI search algorithms, deep neural topologies, database architecture, and software systems.
                </p>
              </div>

              {/* Schooling Highlights */}
              <div className="p-3.5 rounded-lg bg-[#FAF4E8] border border-wood-light/40 space-y-2 shadow-2xs">
                <div className="flex items-center justify-between text-[11px] font-serif text-ink-charcoal">
                  <span className="font-bold">Gurukul The School</span>
                  <span className="text-hanko font-mono font-bold">2023 · XII</span>
                </div>
                <div className="flex items-center justify-between text-[11px] font-serif text-ink-charcoal pt-1 border-t border-wood-light/20">
                  <span className="font-bold">Gurukul The School</span>
                  <span className="text-hanko font-mono font-bold">2021 · X</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-wood-light/30 text-[11px] font-serif text-ink-wash flex items-center justify-between">
              <span>Specialization: AI Ninjutsu</span>
              <span className="text-konoha-moss font-bold font-calligraphy">Chunin Candidate</span>
            </div>
          </motion.div>

          <div className="flex items-center justify-between -mt-1 px-2 z-20">
            <div className="w-5 h-5 rounded-l scroll-brass-cap shadow-sm" />
            <div className="flex-1 h-3.5 scroll-wood-roller mx-0.5 rounded-xs" />
            <div className="w-5 h-5 rounded-r scroll-brass-cap shadow-sm" />
          </div>
        </div>

        {/* TILE 3: Domains & Barrier Defense (Span 6 Cols) */}
        <div className="md:col-span-6 flex flex-col">
          <div className="flex items-center justify-between -mb-1 px-2 z-20">
            <div className="w-5 h-5 rounded-l scroll-brass-cap shadow-sm" />
            <div className="flex-1 h-3.5 scroll-wood-roller mx-0.5 rounded-xs" />
            <div className="w-5 h-5 rounded-r scroll-brass-cap shadow-sm" />
          </div>

          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.3 }}
            className="washi-parchment p-6 sm:p-7 rounded-sm border-x border-wood-light/50 flex flex-col justify-between relative shadow-scroll h-full"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-2">
                <div>
                  <span className="text-xs font-calligraphy text-hanko uppercase tracking-wider flex items-center gap-1.5 font-bold">
                    <ShieldCheck className="w-4 h-4 text-hanko" /> 結界術 (Barrier Defense)
                  </span>
                  <h3 className="text-xl font-bold font-serif text-ink-deep mt-1">
                    Mastered Domains & Barriers
                  </h3>
                </div>

                <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-md washi-parchment border border-wood-light/60 shadow-2xs">
                  <div className="w-7 h-7 rounded-md bg-[#FAF1E3] border border-rose-700/30 flex items-center justify-center p-0.5">
                    <ItachiAvatar className="w-6 h-6" />
                  </div>
                  <div className="text-[10px] font-serif leading-tight">
                    <div className="text-ink-deep font-bold font-calligraphy flex items-center gap-1">
                      <span>Itachi Uchiha</span>
                      <AkatsukiCloudIcon className="w-3.5 h-2.5 inline" />
                    </div>
                    <div className="text-ink-wash">Cyber Defense & Tsukuyomi</div>
                  </div>
                </div>
              </div>

              <p className="text-xs font-serif text-ink-wash mb-5">
                Disciplined mastery across modern computing and defensive layers:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {resumeData.skills.domains.map((domain) => (
                  <div
                    key={domain.name}
                    className="p-3 rounded-lg bg-[#FAF4E8] border border-wood-light/40 shadow-2xs hover:border-hanko transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold font-serif text-ink-deep">{domain.name}</span>
                      <span className="text-[10px] font-calligraphy text-hanko bg-hanko/10 px-1.5 py-0.5 rounded border border-hanko/30 font-bold">
                        {domain.tag}
                      </span>
                    </div>
                    <p className="text-[11px] text-ink-wash leading-snug font-serif">
                      {domain.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-wood-light/30 text-[11px] font-serif text-ink-wash flex items-center justify-between">
              <span>Rigorous Analytical Approach</span>
              <span className="text-hanko font-bold font-calligraphy">S-Rank Readiness</span>
            </div>
          </motion.div>

          <div className="flex items-center justify-between -mt-1 px-2 z-20">
            <div className="w-5 h-5 rounded-l scroll-brass-cap shadow-sm" />
            <div className="flex-1 h-3.5 scroll-wood-roller mx-0.5 rounded-xs" />
            <div className="w-5 h-5 rounded-r scroll-brass-cap shadow-sm" />
          </div>
        </div>

        {/* TILE 4: Hidden Leaf Sector Coordinates & Sun Clock (Span 6 Cols) */}
        <div className="md:col-span-6 flex flex-col">
          <div className="flex items-center justify-between -mb-1 px-2 z-20">
            <div className="w-5 h-5 rounded-l scroll-brass-cap shadow-sm" />
            <div className="flex-1 h-3.5 scroll-wood-roller mx-0.5 rounded-xs" />
            <div className="w-5 h-5 rounded-r scroll-brass-cap shadow-sm" />
          </div>

          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.3 }}
            className="washi-parchment p-6 sm:p-7 rounded-sm border-x border-wood-light/50 flex flex-col justify-between relative shadow-scroll h-full"
          >
            <div>
              <span className="text-xs font-calligraphy text-hanko uppercase tracking-wider flex items-center gap-1.5 mb-2 font-bold">
                <MapPin className="w-4 h-4 text-hanko" /> 木ノ葉拠点 (Base Coordinates)
              </span>
              <h3 className="text-xl font-bold font-serif text-ink-deep mb-2">
                Base Sector & Real-Time Sun Clock
              </h3>
              <p className="text-xs font-serif text-ink-wash mb-5">
                Available for hybrid or remote software engineering and AI internships.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                {/* Location Plaque */}
                <div className="p-3.5 rounded-lg bg-[#FAF4E8] border border-wood-light/40 flex flex-col justify-between shadow-2xs">
                  <span className="text-xs font-serif text-ink-wash flex items-center gap-1.5">
                    <LeafVillageIcon className="w-3.5 h-3.5 text-konoha-moss" /> Headquarters
                  </span>
                  <span className="text-ink-deep font-bold font-serif text-sm mt-1">Ghaziabad, India</span>
                  <span className="text-[11px] font-serif text-hanko font-semibold">Delhi NCR Sector</span>
                </div>

                {/* Live IST Time Plaque */}
                <div className="p-3.5 rounded-lg bg-[#FAF4E8] border border-wood-light/40 flex flex-col justify-between shadow-2xs">
                  <span className="text-xs font-serif text-ink-wash flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-hanko" /> Sun Chakra Time (IST)
                  </span>
                  <span className="text-hanko font-bold text-sm font-mono mt-1">
                    {currentTime || "Loading IST..."}
                  </span>
                  <span className="text-[11px] font-mono text-ink-wash">UTC +05:30</span>
                </div>
              </div>

              {/* Quick Links as Wooden Plaques */}
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={resumeData.personal.github}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-md washi-parchment border border-wood-light/60 hover:border-hanko text-xs font-mono text-ink-deep flex items-center gap-1.5 transition-colors shadow-2xs"
                >
                  <span>github.com/suryansh8055</span>
                  <ExternalLink className="w-3 h-3 opacity-60 text-hanko" />
                </a>
                <a
                  href={resumeData.personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-md washi-parchment border border-wood-light/60 hover:border-hanko text-xs font-mono text-hanko flex items-center gap-1.5 transition-colors shadow-2xs"
                >
                  <span>in/suryansh-sharma2005</span>
                  <ExternalLink className="w-3 h-3 opacity-60 text-hanko" />
                </a>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-wood-light/30 text-[11px] font-serif text-ink-wash flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-konoha-moss animate-pulse" />
                <span>Available for Internships</span>
              </span>
              <span className="text-hanko font-mono font-bold">{resumeData.personal.email}</span>
            </div>
          </motion.div>

          <div className="flex items-center justify-between -mt-1 px-2 z-20">
            <div className="w-5 h-5 rounded-l scroll-brass-cap shadow-sm" />
            <div className="flex-1 h-3.5 scroll-wood-roller mx-0.5 rounded-xs" />
            <div className="w-5 h-5 rounded-r scroll-brass-cap shadow-sm" />
          </div>
        </div>

      </div>
    </section>
  );
};
