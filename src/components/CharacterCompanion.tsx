import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  MessageSquareQuote, 
  X, 
  ChevronUp, 
  ChevronDown,
  Volume2
} from "lucide-react";
import { SHINOBI_CHARACTERS } from "./ShinobiCharacters";
import type { ShinobiCompanion } from "./ShinobiCharacters";
import { HankoStamp } from "./TraditionalElements";
import { useZeroGravity } from "../context/ZeroGravityContext";

export const CharacterCompanion: React.FC = () => {
  const { showToast, triggerChakraConfetti, isZeroG, toggleZeroG } = useZeroGravity();
  const [selectedCompanion, setSelectedCompanion] = useState<ShinobiCompanion>(SHINOBI_CHARACTERS[0]);
  const [isOpen, setIsOpen] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);

  const AvatarComponent = selectedCompanion.avatarComponent;

  const handleSelect = (companion: ShinobiCompanion) => {
    setSelectedCompanion(companion);
    showToast(`Summoned ${companion.name} (${companion.japanese})!`, "chakra");
    triggerChakraConfetti();
  };

  const speakQuote = () => {
    showToast(`"${selectedCompanion.quote}" — ${selectedCompanion.name}`, "info");
    triggerChakraConfetti();
  };

  if (!isOpen) {
    return (
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 p-2.5 rounded-lg wooden-plaque border-2 border-wood-cap shadow-xl flex items-center gap-2 group select-none"
        title="Summon Shinobi Companion"
      >
        <div className="w-8 h-8 rounded-full overflow-hidden border border-amber-300 bg-[#FAF1E3] flex items-center justify-center">
          <AvatarComponent className="w-8 h-8" />
        </div>
        <span className="text-xs font-calligraphy font-bold text-amber-200 pr-1 flex items-center gap-1.5">
          <HankoStamp kanji="友" size="sm" variant="circle" className="w-4 h-4 text-[9px] border-amber-300 text-amber-200 bg-transparent shadow-none" />
          <span>{selectedCompanion.name.split(" ")[0]}</span>
        </span>
      </motion.button>
    );
  }

  return (
    <div className="fixed bottom-6 right-4 sm:right-6 z-40 max-w-sm w-full pointer-events-none px-2 sm:px-0 select-none">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="pointer-events-auto rounded-lg washi-parchment border-2 border-wood-light/60 p-4 sm:p-5 shadow-2xl relative overflow-hidden"
      >
        {/* Top Control Bar */}
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-wood-light/40">
          <div className="flex items-center gap-2">
            <HankoStamp kanji="師" size="sm" variant="square" />
            <span className="text-[11px] font-calligraphy text-hanko font-bold tracking-wide uppercase flex items-center gap-1.5">
              <span>Shinobi Mentor</span>
              <span className="text-wood-light">|</span>
              <span className="text-ink-deep font-normal">{selectedCompanion.japanese}</span>
            </span>
          </div>

          <div className="flex items-center gap-1 text-ink-wash">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1 rounded hover:text-ink-deep hover:bg-black/5 transition-colors"
              title={isExpanded ? "Collapse Character Roster" : "Switch Character Companion"}
            >
              {isExpanded ? <ChevronDown className="w-4 h-4 text-hanko" /> : <ChevronUp className="w-4 h-4 text-hanko" />}
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded hover:text-ink-deep hover:bg-black/5 transition-colors"
              title="Minimize Companion"
            >
              <X className="w-4 h-4 text-hanko" />
            </button>
          </div>
        </div>

        {/* Character Roster Drawer (When Expanded) */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden py-3 border-b border-wood-light/40 space-y-2"
            >
              <div className="text-[10px] font-serif text-ink-wash uppercase tracking-wider font-bold">
                Select Mentor / Companion:
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {SHINOBI_CHARACTERS.map((char) => {
                  const CharAvatar = char.avatarComponent;
                  const isCur = char.id === selectedCompanion.id;
                  return (
                    <button
                      key={char.id}
                      onClick={() => handleSelect(char)}
                      className={`p-2 rounded-md flex flex-col items-center gap-1 transition-all border ${
                        isCur
                          ? "wooden-plaque text-amber-200 border-hanko shadow-xs"
                          : "bg-[#FAF4E8] border-wood-light/40 hover:border-hanko hover:brightness-105"
                      }`}
                      title={`${char.name} (${char.japanese})`}
                    >
                      <CharAvatar className="w-6 h-6" />
                      <span className="text-[9px] font-serif font-bold truncate w-full text-center">
                        {char.name.split(" ")[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Current Active Character Card */}
        <div className="flex items-start gap-3.5 pt-3">
          {/* Avatar Container with wooden frame */}
          <div 
            onClick={speakQuote}
            className="w-12 h-12 rounded-lg p-1 bg-[#FAF1E3] border-2 border-wood-cap shrink-0 flex items-center justify-center cursor-pointer shadow-sm hover:scale-105 transition-transform"
            title="Click to hear Shinobi Philosophy"
          >
            <AvatarComponent className="w-10 h-10" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-baseline justify-between gap-1">
              <h4 className="text-sm font-bold text-ink-deep truncate font-serif">
                {selectedCompanion.name}
              </h4>
              <span className="text-[10px] font-calligraphy text-hanko font-bold shrink-0">
                {selectedCompanion.element.split(" ")[0]}
              </span>
            </div>

            <div className="text-[10px] font-serif text-ink-wash mt-0.5 truncate font-semibold">
              {selectedCompanion.title}
            </div>

            {/* Dynamic Quote Box */}
            <div 
              onClick={speakQuote}
              className="mt-2 p-2 rounded-md bg-[#FAF4E8] border border-wood-light/40 text-[11px] font-serif text-ink-charcoal italic flex items-start gap-1.5 cursor-pointer hover:bg-white transition-colors shadow-2xs"
            >
              <MessageSquareQuote className="w-3.5 h-3.5 text-hanko shrink-0 mt-0.5" />
              <p className="line-clamp-2 leading-tight">
                "{selectedCompanion.quote}"
              </p>
            </div>
          </div>
        </div>

        {/* Quick Action Buttons as Wooden Plaques */}
        <div className="mt-3 pt-3 border-t border-wood-light/30 flex items-center justify-between gap-2">
          <button
            onClick={speakQuote}
            className="wooden-plaque-light px-3 py-1.5 rounded-md text-[10px] font-serif text-ink-deep hover:brightness-105 transition-colors flex items-center gap-1.5 border border-wood-light/60 font-bold shadow-2xs"
          >
            <Volume2 className="w-3 h-3 text-hanko" />
            <span className="font-calligraphy">Ninja Way (忍道)</span>
          </button>

          <button
            onClick={toggleZeroG}
            className={`px-3 py-1.5 rounded-md text-[10px] font-serif transition-all flex items-center gap-1.5 border shadow-2xs ${
              isZeroG
                ? "wooden-plaque text-amber-200 border-hanko font-bold shadow-xs"
                : "wooden-plaque-light text-ink-wash hover:text-ink-deep"
            }`}
          >
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span className="font-calligraphy">Chakra: {isZeroG ? "AWAKENED" : "DORMANT"}</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
