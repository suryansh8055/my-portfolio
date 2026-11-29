import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { LeafVillageIcon } from "./Icons";
import { HankoStamp } from "./TraditionalElements";
import { useZeroGravity } from "../context/ZeroGravityContext";

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useZeroGravity();

  return (
    <aside aria-label="Shinobi Alerts" className="fixed bottom-6 left-6 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none select-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={`pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 rounded-md washi-parchment border-2 shadow-lg text-xs font-serif ${
              toast.type === "chakra"
                ? "border-hanko bg-[#FAF4E8]"
                : "border-wood-light/60 bg-[#FAF4E8]"
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              {toast.type === "chakra" ? (
                <HankoStamp kanji="火" size="sm" variant="circle" className="shrink-0" />
              ) : toast.type === "cyan" ? (
                <HankoStamp kanji="眼" size="sm" variant="square" className="shrink-0" />
              ) : (
                <LeafVillageIcon className="w-4 h-4 text-konoha-moss shrink-0" />
              )}
              <span className="text-ink-deep font-bold font-serif truncate">{toast.message}</span>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="p-1 rounded text-ink-wash hover:text-hanko hover:bg-black/5 transition-colors shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </aside>
  );
};
