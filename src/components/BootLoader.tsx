import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LeafVillageIcon, UzumakiSpiralIcon } from "./Icons";
import { HankoStamp } from "./TraditionalElements";
import { Flame } from "lucide-react";

interface BootLoaderProps {
  onComplete: () => void;
}

export const BootLoader: React.FC<BootLoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState("印を結ぶ：寅 → 巳 → 未 (Weaving Hand Seals...)");

  useEffect(() => {
    const steps = [
      { progress: 25, label: "印を結ぶ：寅 → 巳 → 未 (Weaving Hand Seals...)" },
      { progress: 55, label: "仙術チャクラ注入 (Infusing Sage Chakra & Will of Fire...)" },
      { progress: 85, label: "巻物召喚 // ABESIT AI DIVISION (Unrolling Shinobi Scrolls...)" },
      { progress: 100, label: "木ノ葉秘伝書展開 // SURYANSH SHARMA AWAKENED" },
    ];

    let currentIdx = 0;
    const interval = setInterval(() => {
      if (currentIdx < steps.length) {
        setProgress(steps[currentIdx].progress);
        setCurrentStep(steps[currentIdx].label);
        currentIdx++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          onComplete();
        }, 280);
      }
    }, 280);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.02 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1F120A] text-parchment-100 overflow-hidden select-none"
      >
        {/* Ambient Watercolor Mist Halo */}
        <div className="absolute w-[600px] h-[600px] bg-hanko/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="relative z-10 w-full max-w-md px-6 flex flex-col items-center">
          {/* Animated Konoha & Hanko Stamp Emblem */}
          <motion.div
            animate={{
              rotate: [0, 360],
              scale: [1, 1.08, 1],
            }}
            transition={{
              rotate: { duration: 12, repeat: Infinity, ease: "linear" },
              scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
            }}
            className="w-20 h-20 rounded-2xl washi-parchment-dark flex items-center justify-center border-2 border-wood-cap mb-8 shadow-xl relative"
          >
            <LeafVillageIcon className="w-10 h-10 text-amber-300" />
            <div className="absolute -top-1.5 -right-1.5">
              <HankoStamp kanji="火" size="sm" variant="circle" />
            </div>
            <div className="absolute -bottom-1 -left-1">
              <UzumakiSpiralIcon className="w-4 h-4 text-hanko" />
            </div>
          </motion.div>

          {/* Konoha Seal Label */}
          <div className="flex items-center gap-2 text-xs uppercase font-calligraphy tracking-widest text-amber-200 mb-3">
            <Flame className="w-3.5 h-3.5 text-hanko animate-bounce" />
            <span>木ノ葉隠れの里 // SURYANSH_SHINOBI_CODEX</span>
          </div>

          <div className="text-xs sm:text-sm font-calligraphy text-amber-100 mb-6 h-5 text-center transition-all duration-150 font-bold tracking-wide">
            {currentStep}
          </div>

          {/* Chakra Energy Bar styled as bamboo spindle */}
          <div className="w-full h-2.5 bg-[#140B05] rounded-full overflow-hidden p-[1px] border border-wood-cap/50 relative">
            <motion.div
              className="h-full bg-gradient-to-r from-hanko via-amber-600 to-amber-400 rounded-full shadow-md"
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "easeOut", duration: 0.25 }}
            />
          </div>

          <div className="w-full flex justify-between items-center text-[10px] font-mono text-parchment-400 mt-3 font-semibold">
            <span className="text-amber-300">SENJUTSU CHAKRA: 100%</span>
            <span className="text-parchment-100 font-bold">{progress}%</span>
            <span className="text-emerald-400">STATUS: AWAKENED</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
