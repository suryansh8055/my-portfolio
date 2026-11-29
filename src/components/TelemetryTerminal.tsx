import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { 
  Activity, 
  Cpu, 
  ShieldCheck, 
  Database,
  Flame,
  Zap
} from "lucide-react";
import { LeafVillageIcon, UzumakiSpiralIcon } from "./Icons";
import { HankoStamp } from "./TraditionalElements";
import { useZeroGravity } from "../context/ZeroGravityContext";
import { resumeData } from "../data/resumeData";

export const TelemetryTerminal: React.FC = () => {
  const { isZeroG, showToast, triggerChakraConfetti } = useZeroGravity();
  const [activeTab, setActiveTab] = useState<'stack' | 'diagnostics' | 'telemetry'>('stack');
  const [isRunningDiag, setIsRunningDiag] = useState(false);
  const [diagProgress, setDiagProgress] = useState(0);
  const [diagResults, setDiagResults] = useState<string[]>([]);
  
  // 3D Tilt calculation
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rX = ((y - centerY) / centerY) * -8;
    const rY = ((x - centerX) / centerX) * 8;
    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const runDiagnostics = () => {
    if (isRunningDiag) return;
    setIsRunningDiag(true);
    setDiagProgress(0);
    setDiagResults([]);
    setActiveTab('diagnostics');

    const logs = [
      "WEAVING COMPILER NATURE: Java 21 LTS [CHAKRA INFUSED]",
      "SENJUTSU RUNTIME: Python 3.13 & Data Science [HARMONIZED]",
      "SEALING FORMULA: SQL 3NF Relational Integrity [UNBREAKABLE]",
      "CLOUD JUTSU: AWS Solutions Architecture Simulation [MASTERED]",
      "AI NINJUTSU: Deep Learning & NLP Architectures [OPTIMAL]",
      "DEFENSIVE BARRIER: Incident Response Defenses [HARDENED]",
      ">> SHINOBI CODEX AUDIT: 100% S-RANK MISSION VERIFIED"
    ];

    let current = 0;
    const interval = setInterval(() => {
      if (current < logs.length) {
        setDiagResults((prev) => [...prev, logs[current]]);
        setDiagProgress(Math.round(((current + 1) / logs.length) * 100));
        current++;
      } else {
        clearInterval(interval);
        setIsRunningDiag(false);
        showToast("🔥 S-Rank Jutsu Scroll Verified: All 7 systems fully awakened!", "chakra");
        triggerChakraConfetti();
      }
    }, 320);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1000 }}
      className="w-full max-w-lg mx-auto select-none"
    >
      <motion.div
        animate={{
          rotateX: rotateX,
          rotateY: rotateY,
          y: isZeroG ? [0, -12, 0] : [0, -6, 0],
        }}
        transition={{
          rotateX: { type: "spring", stiffness: 300, damping: 25 },
          rotateY: { type: "spring", stiffness: 300, damping: 25 },
          y: { duration: isZeroG ? 4 : 7, repeat: Infinity, ease: "easeInOut" },
        }}
        className="relative"
      >
        {/* Top Wooden Roller Spindle of the Ninjutsu Scroll */}
        <div className="relative z-20 flex items-center justify-between -mb-2 px-2">
          {/* Left Brass Finial */}
          <div className="w-5 sm:w-7 h-6 sm:h-8 rounded-l-md scroll-brass-cap flex items-center justify-center shadow-md">
            <div className="w-1.5 h-full bg-amber-200/40 rounded-l" />
          </div>

          {/* Wooden Roller Cylinder */}
          <div className="flex-1 h-5 scroll-wood-roller rounded-xs mx-0.5 relative flex items-center justify-center overflow-hidden">
            <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-hanko/70 to-transparent" />
            <div className="absolute right-10 top-0 bottom-0 w-2.5 bg-hanko/75 transform rotate-12" />
            <div className="absolute left-10 top-0 bottom-0 w-2.5 bg-hanko/75 transform -rotate-12" />
          </div>

          {/* Right Brass Finial */}
          <div className="w-5 sm:w-7 h-6 sm:h-8 rounded-r-md scroll-brass-cap flex items-center justify-center shadow-md">
            <div className="w-1.5 h-full bg-amber-200/40 rounded-r" />
          </div>
        </div>

        {/* Scroll Body (Aged Dark Ninjutsu Washi Parchment) */}
        <div className="relative z-10 washi-parchment-dark rounded-md border border-wood-cap/40 shadow-[0_20px_50px_rgba(40,20,6,0.65)] overflow-hidden">
          
          {/* Scroll Header Bar */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-wood-cap/30 bg-[#1D1109]/90">
            <div className="flex items-center gap-2">
              <HankoStamp kanji="秘" size="sm" variant="square" className="shrink-0" />
              <div className="flex flex-col">
                <span className="text-xs font-calligraphy text-amber-200 font-bold tracking-wider flex items-center gap-1.5">
                  <LeafVillageIcon className="w-3.5 h-3.5 text-konoha-moss" />
                  <span>木ノ葉忍術秘伝書 (Shinobi Codex)</span>
                </span>
                <span className="text-[9px] font-mono text-parchment-400">suryansh@konoha:~/makimono</span>
              </div>
            </div>

            {/* Tab Switcher Styled as Miniature Wooden Plaques */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setActiveTab('stack')}
                className={`px-2 py-1 text-[11px] font-serif rounded transition-all ${
                  activeTab === 'stack'
                    ? 'wooden-plaque text-amber-200 font-bold border-hanko shadow-xs'
                    : 'text-parchment-400 hover:text-parchment-200 hover:bg-white/5'
                }`}
              >
                chakra.json
              </button>
              <button
                onClick={() => setActiveTab('diagnostics')}
                className={`px-2 py-1 text-[11px] font-serif rounded transition-all ${
                  activeTab === 'diagnostics'
                    ? 'wooden-plaque text-amber-200 font-bold border-hanko shadow-xs'
                    : 'text-parchment-400 hover:text-parchment-200 hover:bg-white/5'
                }`}
              >
                jutsu_diag.sh
              </button>
              <button
                onClick={() => setActiveTab('telemetry')}
                className={`px-2 py-1 text-[11px] font-serif rounded transition-all ${
                  activeTab === 'telemetry'
                    ? 'wooden-plaque text-amber-200 font-bold border-hanko shadow-xs'
                    : 'text-parchment-400 hover:text-parchment-200 hover:bg-white/5'
                }`}
              >
                mission.log
              </button>
            </div>
          </div>

          {/* Terminal Screen Body (Dark Sumi Ink Wash with Calligraphy Monospace) */}
          <div className="p-5 font-mono text-xs min-h-[300px] max-h-[350px] overflow-y-auto space-y-3 bg-[#170E08]/95 relative text-parchment-200">
            {/* Watermark Uzumaki Spiral */}
            <div className="absolute right-4 bottom-4 opacity-10 pointer-events-none">
              <UzumakiSpiralIcon className="w-48 h-48 text-hanko" />
            </div>

            {activeTab === 'stack' && (
              <div className="space-y-1.5 relative z-10 leading-relaxed">
                <div className="text-amber-300 font-calligraphy text-xs font-bold tracking-wider mb-2">
                  // 木ノ葉忍者台帳 · Mastered Ninjutsu Stack
                </div>
                <div><span className="text-amber-400">"shinobi"</span>: <span className="text-emerald-300">"{resumeData.personal.name}"</span>,</div>
                <div><span className="text-amber-400">"academyRank"</span>: <span className="text-cyan-300">"B.Tech CSE (Artificial Intelligence)"</span>,</div>
                <div><span className="text-amber-400">"academyBase"</span>: <span className="text-parchment-100">"ABESIT, Ghaziabad (2023-2027)"</span>,</div>
                <div>
                  <span className="text-amber-400">"elementalNatures"</span>: [
                    <span className="text-amber-200">"Java (OOP Architecture)"</span>, 
                    <span className="text-amber-200">"Python (AI & Data Science)"</span>, 
                    <span className="text-amber-200">"JavaScript"</span>, 
                    <span className="text-amber-200">"SQL (3NF Normalization)"</span>
                  ],
                </div>
                <div>
                  <span className="text-amber-400">"masteredJutsu"</span>: [
                    <span className="text-rose-300">"Artificial Intelligence"</span>,
                    <span className="text-rose-300">"Deep Learning"</span>,
                    <span className="text-rose-300">"Natural Language Processing"</span>,
                    <span className="text-rose-300">"Data Science & Analytics"</span>,
                    <span className="text-rose-300">"Cybersecurity Incident Response"</span>
                  ],
                </div>
                <div>
                  <span className="text-amber-400">"sealedScrolls"</span>: <span className="text-emerald-300">"6 Verified Certifications (AWS + Infosys)"</span>,
                </div>
                <div><span className="text-amber-400">"readinessState"</span>: <span className="text-cyan-300 font-bold">"OPEN_TO_ENGINEERING_MISSIONS"</span></div>
              </div>
            )}

            {activeTab === 'diagnostics' && (
              <div className="space-y-2 relative z-10">
                <div className="text-parchment-300 flex items-center justify-between font-mono">
                  <span>$ ./run_jutsu_diagnostics.sh --senjutsu</span>
                  <span className="text-amber-300 font-bold">{diagProgress}%</span>
                </div>
                
                {/* Progress bar in bamboo / cinnabar style */}
                <div className="w-full h-2 bg-[#2D1B10] rounded-full overflow-hidden border border-wood-cap/40">
                  <div
                    className="h-full bg-gradient-to-r from-hanko via-amber-600 to-amber-400 transition-all duration-200"
                    style={{ width: `${diagProgress}%` }}
                  />
                </div>

                <div className="space-y-1.5 pt-2">
                  {diagResults.length === 0 ? (
                    <div className="text-parchment-400 italic py-6 text-center font-serif">
                      Click the wooden seal below to weave hand seals and verify chakra balance.
                    </div>
                  ) : (
                    diagResults.map((line, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={`flex items-start gap-2 ${
                          line.includes("100%") 
                            ? "text-amber-200 font-bold bg-hanko/20 p-2 rounded border border-hanko/60" 
                            : "text-parchment-200"
                        }`}
                      >
                        <Zap className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <span>{line}</span>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>
            )}

            {activeTab === 'telemetry' && (
              <div className="space-y-3 relative z-10">
                <div className="text-amber-300 font-calligraphy text-xs font-bold tracking-wider">
                  // 任務遠隔測定 · Mission Telemetry
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-[#24170E] border border-wood-light/40">
                    <div className="text-parchment-400 text-[10px] flex items-center gap-1 font-serif">
                      <Cpu className="w-3 h-3 text-amber-400" /> Core Engine
                    </div>
                    <div className="text-parchment-100 font-bold mt-1">Java 21 / Py 3.13</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#24170E] border border-wood-light/40">
                    <div className="text-parchment-400 text-[10px] flex items-center gap-1 font-serif">
                      <Database className="w-3 h-3 text-cyan-400" /> Relational Sealing
                    </div>
                    <div className="text-parchment-100 font-bold mt-1">3NF Relational SQL</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#24170E] border border-wood-light/40">
                    <div className="text-parchment-400 text-[10px] flex items-center gap-1 font-serif">
                      <ShieldCheck className="w-3 h-3 text-emerald-400" /> Barrier Defense
                    </div>
                    <div className="text-parchment-100 font-bold mt-1">Incident Response</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#24170E] border border-wood-light/40">
                    <div className="text-parchment-400 text-[10px] flex items-center gap-1 font-serif">
                      <Activity className="w-3 h-3 text-rose-400" /> Cloud Ninjutsu
                    </div>
                    <div className="text-parchment-100 font-bold mt-1">AWS Architecture</div>
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-hanko/15 border border-hanko/40 text-[11px] text-parchment-200 font-serif">
                  <span className="text-amber-300 font-bold font-calligraphy">忍の道 (Shinobi Creed):</span> Engineering with algorithmic precision, zero latency, and production integrity.
                </div>
              </div>
            )}
          </div>

          {/* Terminal Interactive Action Bar */}
          <div className="flex items-center justify-between px-4 py-3 border-t border-wood-cap/30 bg-[#1D1109]/90">
            <div className="flex items-center gap-2 text-[11px] font-mono text-parchment-300">
              <span className="w-2 h-2 rounded-full bg-hanko animate-ping" />
              <span className="text-amber-300 font-serif font-semibold">CHAKRA: 100% AWAKENED</span>
            </div>

            {/* Execute Button Styled as Rustic Wooden Plaque */}
            <button
              onClick={runDiagnostics}
              disabled={isRunningDiag}
              className="wooden-plaque px-4 py-2 rounded-lg text-xs font-serif text-parchment-100 font-bold border border-wood-cap hover:brightness-110 active:scale-95 transition-all flex items-center gap-2 shadow-md disabled:opacity-50"
            >
              {isRunningDiag ? (
                <>
                  <Flame className="w-3.5 h-3.5 animate-spin text-amber-300" />
                  <span className="font-calligraphy">Weaving Hand Seals...</span>
                </>
              ) : (
                <>
                  <HankoStamp kanji="検" size="sm" variant="circle" className="w-4 h-4 text-[9px] border-amber-300 text-amber-200 bg-transparent shadow-none" />
                  <span className="font-calligraphy">Execute Diagnostics</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Bottom Wooden Roller Spindle of the Ninjutsu Scroll */}
        <div className="relative z-20 flex items-center justify-between -mt-2 px-2">
          {/* Left Brass Finial */}
          <div className="w-5 sm:w-7 h-6 sm:h-8 rounded-l-md scroll-brass-cap flex items-center justify-center shadow-md">
            <div className="w-1.5 h-full bg-amber-200/40 rounded-l" />
          </div>

          {/* Wooden Roller Cylinder */}
          <div className="flex-1 h-5 scroll-wood-roller rounded-xs mx-0.5 relative flex items-center justify-center overflow-hidden">
            <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-hanko/70 to-transparent" />
          </div>

          {/* Right Brass Finial */}
          <div className="w-5 sm:w-7 h-6 sm:h-8 rounded-r-md scroll-brass-cap flex items-center justify-center shadow-md">
            <div className="w-1.5 h-full bg-amber-200/40 rounded-r" />
          </div>
        </div>
      </motion.div>
    </div>
  );
};
