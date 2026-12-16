import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, Terminal } from "lucide-react";
import { useZeroGravity } from "../context/ZeroGravityContext";

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useZeroGravity();

  return (
    <aside
      aria-label="System Notifications"
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none select-none px-4 sm:px-0"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-auto doom-armor-shell shadow-[0_12px_35px_rgba(0,0,0,0.85)]"
          >
            <div className="doom-armor-inner armor-plate flex items-center justify-between gap-3 px-4 py-3 text-xs font-mono">
              <div className="flex items-center gap-2.5 min-w-0">
                {toast.type === "info" ? (
                  <Terminal className="w-4 h-4 text-[#00df81] shrink-0" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-[#00ff66] shrink-0" />
                )}
                <span className="text-white font-medium truncate">{toast.message}</span>
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="p-1 rounded text-[#8ea296] hover:text-[#00ff66] transition-colors shrink-0 cursor-pointer"
                aria-label="Dismiss notification"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </aside>
  );
};
