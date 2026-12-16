import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ShieldAlert, Terminal, Play, SkipForward, CheckCircle2 } from "lucide-react";
import { doomsdayAudio } from "../utils/doomsdayAudio";

interface BootLoaderProps {
  onComplete: () => void;
}

const DIAGNOSTIC_STEPS = [
  { progress: 20, label: "INITIALIZING SYSTEM..." },
  { progress: 45, label: "LOADING DOOMSDAY PROTOCOL // LATVERIAN HUD..." },
  { progress: 72, label: "CALIBRATING NEURAL & DATABASE KERNEL..." },
  { progress: 90, label: "DECRYPTING SURYANSH SHARMA DOSSIER..." },
  { progress: 100, label: "ACCESS GRANTED // SYSTEMS ONLINE" },
];

export const BootLoader: React.FC<BootLoaderProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<"idle" | "running" | "granted">("idle");
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([
    "DOOMSDAY_OS v8.0 // STANDBY",
    "AWAITING DIAGNOSTIC AUTHORIZATION...",
  ]);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const handleRunDiagnostics = () => {
    if (phase !== "idle") return;
    setPhase("running");
    setProgress(8);
    setLogs([]);

    try {
      doomsdayAudio.enable();
      doomsdayAudio.playClick();
    } catch {
      // Safe audio fallback
    }

    clearAllTimers();

    // 2-second cinematic sequence
    DIAGNOSTIC_STEPS.forEach((step, idx) => {
      const delay = idx * 380;
      const tId = window.setTimeout(() => {
        setLogs((prev) => [...prev, step.label]);
        setProgress(step.progress);

        try {
          if (idx === DIAGNOSTIC_STEPS.length - 1) {
            setPhase("granted");
            doomsdayAudio.playPowerUp();
          } else {
            doomsdayAudio.playBootBeep(idx);
          }
        } catch {
          // Ignore audio errors
        }
      }, delay);
      timersRef.current.push(tId);
    });

    // Complete cleanly after ~2.0 seconds and reveal portfolio
    const finishTimer = window.setTimeout(() => {
      onComplete();
    }, 2050);
    timersRef.current.push(finishTimer);
  };

  const handleSkip = () => {
    clearAllTimers();
    onComplete();
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: "blur(6px)", pointerEvents: "none" }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#020504] text-[#e5e7eb] overflow-hidden select-none"
    >
      {/* Safe Background Texture Layer */}
      <img
        src="./assets/doomsday-bg.jpg"
        alt=""
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
        className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale brightness-75 pointer-events-none"
      />
      <div className="absolute inset-0 bg-[#0b8f58] opacity-45 mix-blend-color pointer-events-none" />
      <div className="absolute inset-0 tactical-grid opacity-60 pointer-events-none" />
      <div className="absolute inset-0 hud-scanlines opacity-45 pointer-events-none" />

      {/* Pulsing Emerald Core Aura */}
      <motion.div
        animate={{ scale: [1, 1.18, 1], opacity: [0.22, 0.42, 0.22] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[520px] h-[520px] bg-[#00df81]/20 rounded-full blur-[135px] pointer-events-none"
      />

      <div className="relative z-10 w-full max-w-lg px-5 flex flex-col items-center">
        {/* SS Brand Emblem */}
        <motion.div
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          className="w-20 h-20 mb-6 rounded-xl overflow-hidden border border-[#00df81]/40 bg-[#0a0c0a] p-1 shadow-[0_0_40px_rgba(0,255,102,0.28)] relative flex items-center justify-center"
        >
          <img
            src="./assets/logo_ss.png"
            alt="Suryansh Sharma Logo"
            className="w-full h-full object-contain"
          />
        </motion.div>

        {/* Header */}
        <div className="flex items-center gap-2 text-[11px] uppercase font-mono tracking-[0.22em] text-[#00df81] mb-1.5">
          <ShieldAlert className="w-3.5 h-3.5 text-[#00ff66]" />
          <span>DOOMSDAY_PROTOCOL // TERMINAL GATE</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-black font-display tracking-wider text-white mb-5 doom-text-glow text-center">
          SURYANSH SHARMA
        </h1>

        {/* Terminal Readout Window */}
        <div className="w-full doom-panel-shell mb-6 shadow-[0_18px_50px_rgba(0,0,0,0.85)]">
          <div className="doom-panel-inner p-4 sm:p-5 bg-[#040705]/95">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#8ea296] pb-2.5 mb-3 border-b border-white/[0.08]">
              <span className="flex items-center gap-1.5 text-[#00df81] font-bold">
                <Terminal className="w-3.5 h-3.5" />
                SYS_DIAGNOSTICS.SH
              </span>
              <span className="text-[#00ff66] font-bold">{progress}%</span>
            </div>

            {/* Scrolling Status Lines */}
            <div className="font-mono text-xs space-y-1.5 min-h-[112px] max-h-[140px] overflow-hidden">
              {logs.map((line, i) => {
                const isGranted = line.includes("ACCESS GRANTED");
                return (
                  <motion.div
                    key={`${line}-${i}`}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.18 }}
                    className={`flex items-center gap-2 ${
                      isGranted
                        ? "text-[#00ff66] font-bold pt-1"
                        : "text-[#00df81]/90"
                    }`}
                  >
                    {isGranted ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#00ff66] shrink-0" />
                    ) : (
                      <span className="text-[#00ff66] font-bold">&gt;</span>
                    )}
                    <span className="truncate">{line}</span>
                  </motion.div>
                );
              })}
            </div>

            {/* Progress Bar */}
            <div className="w-full h-1.5 bg-[#0a0c0a] rounded-sm overflow-hidden p-[1px] border border-[#00df81]/40 mt-4">
              <motion.div
                className="h-full bg-gradient-to-r from-[#0a7a4f] via-[#00df81] to-[#00ff66] shadow-[0_0_16px_#00ff66]"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeOut", duration: 0.2 }}
              />
            </div>
          </div>
        </div>

        {/* Action Buttons: Run Diagnostics + Skip */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full">
          <button
            type="button"
            onClick={handleRunDiagnostics}
            disabled={phase !== "idle"}
            className="w-full sm:flex-1 py-3 px-5 rounded-md border-2 border-[#00df81] bg-[#00df81] text-[#021008] font-mono text-xs font-bold uppercase tracking-wider hover:bg-white hover:border-white hover:text-black shadow-[0_0_25px_rgba(0,223,129,0.4)] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-wait"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>
              {phase === "idle"
                ? "Run Diagnostics"
                : phase === "granted"
                ? "Access Granted..."
                : "Running Diagnostics..."}
            </span>
          </button>

          <button
            type="button"
            onClick={handleSkip}
            className="w-full sm:w-auto py-3 px-4 rounded-md border border-white/[0.14] bg-[#0a0c0a]/90 text-[#8ea296] hover:text-white hover:border-[#00df81]/60 font-mono text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>Skip</span>
            <SkipForward className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
