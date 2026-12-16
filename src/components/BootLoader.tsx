import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ShieldAlert, SkipForward, CheckCircle2, Zap } from "lucide-react";
import { doomsdayAudio } from "../utils/doomsdayAudio";

interface BootLoaderProps {
  onComplete: () => void;
}

const SEQUENCE_STEPS = [
  { progress: 24, status: "LATVERIAN KERNEL // ONLINE" },
  { progress: 52, status: "SORCERY & TITANIUM HUD // SYNCED" },
  { progress: 80, status: "SURYANSH SHARMA DOSSIER // DECRYPTED" },
  { progress: 100, status: "DOOMSDAY PROTOCOL // AUTHORIZED" },
];

export const BootLoader: React.FC<BootLoaderProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<"idle" | "entering" | "granted">("idle");
  const [progress, setProgress] = useState(0);
  const [statusLine, setStatusLine] = useState("DOOMSDAY PROTOCOL // AWAITING ENTRY");
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const handleEnterPortfolio = () => {
    if (phase !== "idle") return;
    setPhase("entering");

    // Unlock audio engine & fire iconic bass "BWAAAM" impact inside user gesture
    try {
      doomsdayAudio.enable();
      doomsdayAudio.playBwaaam();
    } catch {
      // Audio playback must never interrupt portfolio entrance
    }

    SEQUENCE_STEPS.forEach((step, idx) => {
      const t = window.setTimeout(() => {
        setProgress(step.progress);
        setStatusLine(step.status);
        try {
          if (idx < SEQUENCE_STEPS.length - 1) {
            doomsdayAudio.playBootBeep(idx);
          } else {
            doomsdayAudio.playPowerUp();
          }
        } catch {
          // Ignore sound failure
        }
      }, idx * 360 + 80);
      timersRef.current.push(t);
    });

    const grantedTimer = window.setTimeout(() => {
      setPhase("granted");
    }, 1520);
    timersRef.current.push(grantedTimer);

    const exitTimer = window.setTimeout(() => {
      clearTimers();
      onComplete();
    }, 1880);
    timersRef.current.push(exitTimer);
  };

  const handleSkip = () => {
    clearTimers();
    try {
      doomsdayAudio.playClick();
    } catch {
      // Safe fallback
    }
    onComplete();
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030504] overflow-hidden select-none px-4"
    >
      {/* Volumetric Mystic Emerald Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 44%, rgba(0, 255, 102, 0.16) 0%, rgba(16, 185, 129, 0.06) 34%, rgba(3, 5, 4, 0.96) 72%)",
        }}
      />

      {/* Tactical HUD Scanlines & Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0, 255, 102, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 255, 102, 0.1) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hud-scanlines" />

      {/* Rotating Outer Mystic Rings Centered Around Custom SS Emblem */}
      <div className="relative z-10 flex flex-col items-center max-w-lg w-full">
        <div className="relative w-52 h-52 sm:w-60 sm:h-60 flex items-center justify-center mb-6">
          {/* Outer Geometric Rune Ring */}
          <motion.svg
            viewBox="0 0 240 240"
            animate={{ rotate: 360 }}
            transition={{ duration: phase === "entering" ? 6 : 26, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 w-full h-full drop-shadow-[0_0_16px_rgba(0,255,102,0.35)]"
          >
            <circle
              cx="120"
              cy="120"
              r="112"
              fill="none"
              stroke="rgba(0, 255, 102, 0.25)"
              strokeWidth="1"
              strokeDasharray="10 6 3 6"
            />
            <polygon
              points="120,12 214,66 214,174 120,228 26,174 26,66"
              fill="none"
              stroke="rgba(16, 185, 129, 0.42)"
              strokeWidth="1.25"
            />
            <circle cx="120" cy="8" r="2.5" fill="#00ff66" />
            <circle cx="120" cy="232" r="2.5" fill="#00ff66" />
          </motion.svg>

          {/* Counter-Rotating Inner Arcane-Tech Ring */}
          <motion.svg
            viewBox="0 0 200 200"
            animate={{ rotate: -360 }}
            transition={{ duration: phase === "entering" ? 4.5 : 18, repeat: Infinity, ease: "linear" }}
            className="absolute inset-5 w-[calc(100%-2.5rem)] h-[calc(100%-2.5rem)]"
          >
            <circle
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke="rgba(45, 212, 191, 0.35)"
              strokeWidth="1.2"
              strokeDasharray="18 8 4 8"
            />
            <rect
              x="36"
              y="36"
              width="128"
              height="128"
              rx="10"
              fill="none"
              stroke="rgba(0, 255, 102, 0.22)"
              strokeWidth="1"
            />
          </motion.svg>

          {/* Emblem Housing Plate */}
          <motion.div
            animate={
              phase === "entering"
                ? { scale: [1, 1.07, 1], filter: ["brightness(1)", "brightness(1.3)", "brightness(1.05)"] }
                : { scale: [1, 1.02, 1] }
            }
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl armor-plate flex items-center justify-center p-3 shadow-[0_0_45px_rgba(0,255,102,0.28)]"
          >
            <img
              src="./assets/logo-ss.png"
              alt="Suryansh Sharma — Doomsday Protocol Emblem"
              className="w-full h-full object-contain drop-shadow-[0_0_20px_rgba(0,255,102,0.55)]"
            />
          </motion.div>
        </div>

        {/* Armored Control Card */}
        <div className="w-full doom-armor-shell shadow-[0_24px_80px_rgba(0,0,0,0.9)]">
          <div className="doom-armor-inner armor-plate p-6 sm:p-7 space-y-5 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00ff66]/10 border border-[#00ff66]/35 text-[11px] font-mono text-[#00ff66] uppercase tracking-[0.22em]">
              <ShieldAlert className="w-3.5 h-3.5 animate-pulse" />
              <span>DOOMSDAY PROTOCOL // LATVERIA_NODE</span>
            </div>

            <div className="space-y-1.5">
              <h1 className="font-cinzel text-2xl sm:text-3xl font-extrabold tracking-[0.14em] text-[#e2e8f0] uppercase doom-text-glow">
                SURYANSH SHARMA
              </h1>
              <p className="text-[11px] font-mono text-[#94a3b8] tracking-[0.18em] uppercase">
                {statusLine}
              </p>
            </div>

            {/* Energy Progress Bar */}
            <div className="space-y-2 text-left">
              <div className="flex items-center justify-between text-[10px] font-mono text-[#94a3b8]">
                <span className="flex items-center gap-1.5">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      phase === "granted"
                        ? "bg-[#00ff66] shadow-[0_0_8px_#00ff66]"
                        : phase === "entering"
                        ? "bg-[#2dd4bf] animate-ping"
                        : "bg-[#10b981]"
                    }`}
                  />
                  {phase === "granted"
                    ? "CLEARANCE CONFIRMED"
                    : phase === "entering"
                    ? "IGNITING CORE SYSTEMS"
                    : "SYSTEM READY // ARMOR LOCKED"}
                </span>
                <span className="text-[#00ff66] font-bold tabular-nums">{progress}%</span>
              </div>

              <div className="h-1.5 w-full rounded-full bg-black/70 border border-[#10b981]/25 overflow-hidden">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: `${phase === "idle" ? 12 : progress}%` }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-[#059669] via-[#10b981] to-[#00ff66] shadow-[0_0_16px_rgba(0,255,102,0.85)]"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleEnterPortfolio}
                disabled={phase !== "idle"}
                className="w-full flex-1 flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#059669] via-[#10b981] to-[#00ff66] hover:from-[#00ff66] hover:via-[#f59e0b] hover:to-[#ef4444] text-[#030504] font-display font-extrabold text-xs sm:text-sm uppercase tracking-[0.18em] hover:brightness-110 transition-all shadow-[0_0_28px_rgba(0,255,102,0.45)] hover:shadow-[0_0_30px_rgba(245,158,11,0.42)] cursor-pointer disabled:opacity-75 disabled:cursor-default"
              >
                {phase === "granted" ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    ACCESS GRANTED
                  </>
                ) : phase === "entering" ? (
                  <>
                    <Zap className="w-4 h-4 animate-pulse" />
                    ENGAGING SYSTEMS...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 fill-current" />
                    ENTER PORTFOLIO
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleSkip}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3.5 rounded-xl bg-[#0f1412] border border-[#10b981]/30 hover:border-[#00ff66]/60 text-[11px] font-mono uppercase tracking-wider text-[#94a3b8] hover:text-[#e2e8f0] transition-colors cursor-pointer"
              >
                <SkipForward className="w-3.5 h-3.5 text-[#00ff66]" />
                Skip
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
