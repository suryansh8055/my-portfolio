import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Play,
  Activity,
  Cpu,
  ShieldCheck,
  Database,
  Terminal,
  Zap
} from "lucide-react";
import { useZeroGravity } from "../context/ZeroGravityContext";
import { resumeData } from "../data/resumeData";
import { doomsdayAudio } from "../utils/doomsdayAudio";

export const TelemetryTerminal: React.FC = () => {
  const { isZeroG, showToast, triggerDoomBurst } = useZeroGravity();
  const [activeTab, setActiveTab] = useState<'stack' | 'diagnostics' | 'telemetry'>('stack');
  const [isRunningDiag, setIsRunningDiag] = useState(false);
  const [diagProgress, setDiagProgress] = useState(0);
  const [diagResults, setDiagResults] = useState<string[]>([]);

  const cardRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<number | null>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
      }
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    setRotateX(((y - centerY) / centerY) * -7);
    setRotateY(((x - centerX) / centerX) * 7);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const runDiagnostics = () => {
    if (isRunningDiag) return;

    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    try {
      doomsdayAudio.playClick();
    } catch {
      // Safe audio fallback
    }

    setIsRunningDiag(true);
    setDiagProgress(0);
    setDiagResults([]);
    setActiveTab('diagnostics');

    const logs = [
      `KERNEL: ${resumeData.profileDiagnostics.coreKernel} [VERIFIED]`,
      `DB ENGINE: ${resumeData.profileDiagnostics.dbEngine} [3NF LOCKED]`,
      `SECURITY: ${resumeData.profileDiagnostics.securityPosture} [ACTIVE]`,
      `CLOUD SIM: AWS Solutions Architecture (EC2, S3, VPC, IAM) [PASS]`,
      `AI / ML: Artificial Intelligence, Deep Learning, NLP, Data Science [SYNCED]`,
      `FOCUS: ${resumeData.profileDiagnostics.currentFocus} [READY]`,
      `>> PROFILE DIAGNOSTICS: ${resumeData.profileDiagnostics.systemHealth}`
    ];

    let current = 0;
    intervalRef.current = window.setInterval(() => {
      if (current < logs.length) {
        const line = logs[current];
        const nextProgress = Math.round(((current + 1) / logs.length) * 100);
        const stepIndex = current;
        current++;

        if (typeof line === "string") {
          setDiagResults((prev) => [...prev, line]);
        }
        setDiagProgress(nextProgress);

        try {
          doomsdayAudio.playBootBeep(stepIndex);
        } catch {
          // Safe audio fallback
        }
      } else {
        if (intervalRef.current !== null) {
          window.clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        setIsRunningDiag(false);
        showToast("PROFILE DIAGNOSTICS COMPLETE // All 7 telemetry checks passed (100%).", "success");
        try {
          triggerDoomBurst();
          doomsdayAudio.playPowerUp();
        } catch {
          // Safe celebration fallback
        }
      }
    }, 280);
  };

  const switchTab = (tab: 'stack' | 'diagnostics' | 'telemetry') => {
    try {
      doomsdayAudio.playClick();
    } catch {
      // Ignore audio errors
    }
    setActiveTab(tab);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => doomsdayAudio.playHover()}
      style={{ perspective: 1000 }}
      className="w-full max-w-lg mx-auto select-none"
    >
      <motion.div
        animate={{
          rotateX: rotateX,
          rotateY: rotateY,
          y: isZeroG ? [0, -10, 0] : [0, -4, 0],
        }}
        transition={{
          rotateX: { type: "spring", stiffness: 280, damping: 24 },
          rotateY: { type: "spring", stiffness: 280, damping: 24 },
          y: { duration: isZeroG ? 3.5 : 6.5, repeat: Infinity, ease: "easeInOut" },
        }}
        className="doom-armor-shell shadow-[0_24px_60px_rgba(0,0,0,0.88)]"
      >
        <div className="doom-armor-inner armor-plate flex flex-col overflow-hidden">
          {/* HUD Header Bar */}
          <header className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-white/[0.08] bg-black/40">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00df81] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00df81]" />
              </span>
              <span className="text-[11px] font-mono font-bold text-[#00df81] tracking-wider">
                SYS_TELEMETRY // SURYANSH
              </span>
            </div>

            {/* Tab Switcher */}
            <div className="flex items-center gap-1 bg-black/50 p-0.5 rounded-md border border-white/[0.08]">
              <button
                type="button"
                onMouseEnter={() => doomsdayAudio.playHover()}
                onClick={() => switchTab('stack')}
                className={`px-2 py-1 text-[10px] font-mono rounded transition-colors cursor-pointer ${
                  activeTab === 'stack'
                    ? 'bg-[#00df81]/20 text-[#00ff66] border border-[#00df81]/40 font-bold'
                    : 'text-[#8ea296] hover:text-white'
                }`}
              >
                stack.json
              </button>
              <button
                type="button"
                onMouseEnter={() => doomsdayAudio.playHover()}
                onClick={() => switchTab('diagnostics')}
                className={`px-2 py-1 text-[10px] font-mono rounded transition-colors cursor-pointer ${
                  activeTab === 'diagnostics'
                    ? 'bg-[#00df81]/20 text-[#00ff66] border border-[#00df81]/40 font-bold'
                    : 'text-[#8ea296] hover:text-white'
                }`}
              >
                diag.sh
              </button>
              <button
                type="button"
                onMouseEnter={() => doomsdayAudio.playHover()}
                onClick={() => switchTab('telemetry')}
                className={`px-2 py-1 text-[10px] font-mono rounded transition-colors cursor-pointer ${
                  activeTab === 'telemetry'
                    ? 'bg-[#00df81]/20 text-[#00ff66] border border-[#00df81]/40 font-bold'
                    : 'text-[#8ea296] hover:text-white'
                }`}
              >
                hud.sys
              </button>
            </div>
          </header>

          {/* Terminal Body */}
          <div className="p-5 font-mono text-xs min-h-[295px] max-h-[340px] overflow-y-auto space-y-2.5 bg-[#040705]/90 relative text-[#e5e7eb]">
            {activeTab === 'stack' && (
              <div className="space-y-1.5 leading-relaxed">
                <div className="text-[#00df81] font-bold mb-2 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>// PROFILE SPECIFICATION &amp; CORE STACK</span>
                </div>
                <div>
                  <span className="text-[#8ea296]">"engineer"</span>: <span className="text-[#00ff66]">"{resumeData.personal.name}"</span>,
                </div>
                <div>
                  <span className="text-[#8ea296]">"degree"</span>: <span className="text-white">"B.Tech CSE (Artificial Intelligence)"</span>,
                </div>
                <div>
                  <span className="text-[#8ea296]">"institution"</span>: <span className="text-[#e5e7eb]">"ABESIT, Ghaziabad (2023-2027)"</span>,
                </div>
                <div>
                  <span className="text-[#8ea296]">"languages"</span>: [
                  <span className="text-[#00df81]">"Java"</span>,{" "}
                  <span className="text-[#00df81]">"Python"</span>,{" "}
                  <span className="text-[#00df81]">"JavaScript"</span>,{" "}
                  <span className="text-[#00df81]">"SQL"</span>,{" "}
                  <span className="text-[#00df81]">"HTML5/CSS3"</span>
                  ],
                </div>
                <div>
                  <span className="text-[#8ea296]">"domains"</span>: [
                  <span className="text-emerald-300">"Artificial Intelligence"</span>,{" "}
                  <span className="text-emerald-300">"Deep Learning"</span>,{" "}
                  <span className="text-emerald-300">"NLP"</span>,{" "}
                  <span className="text-emerald-300">"Data Science"</span>,{" "}
                  <span className="text-emerald-300">"DBMS (3NF)"</span>,{" "}
                  <span className="text-emerald-300">"Incident Response"</span>
                  ],
                </div>
                <div>
                  <span className="text-[#8ea296]">"credentials"</span>: <span className="text-[#00ff66]">"6 Verified Certifications (AWS + Infosys)"</span>,
                </div>
                <div>
                  <span className="text-[#8ea296]">"status"</span>: <span className="text-[#00ff66] font-bold">"OPEN_FOR_INTERNSHIPS"</span>
                </div>
              </div>
            )}

            {activeTab === 'diagnostics' && (
              <div className="space-y-2.5">
                <div className="text-[#8ea296] flex items-center justify-between">
                  <span>$ ./run_profile_diagnostics.sh --verify</span>
                  <span className="text-[#00ff66] font-bold">{diagProgress}%</span>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-1.5 bg-[#02130a] rounded-sm overflow-hidden border border-emerald-500/30">
                  <div
                    className="h-full bg-gradient-to-r from-[#0a7a4f] via-[#00df81] to-[#00ff66] transition-all duration-200 shadow-[0_0_12px_#00ff66]"
                    style={{ width: `${diagProgress}%` }}
                  />
                </div>

                <div className="space-y-1.5 pt-1">
                  {diagResults.length === 0 ? (
                    <div className="text-[#8ea296] italic py-8 text-center">
                      Click "Run Diagnostics" below to execute live profile and stack verification.
                    </div>
                  ) : (
                    diagResults.filter((line): line is string => typeof line === "string").map((line, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={`flex items-start gap-2 ${
                          line.includes("100%")
                            ? "text-[#00ff66] font-bold bg-[#00df81]/10 p-2 rounded border border-[#00df81]/40"
                            : "text-[#e5e7eb]"
                        }`}
                      >
                        <Zap className="w-3.5 h-3.5 text-[#00df81] shrink-0 mt-0.5" />
                        <span>{line}</span>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>
            )}

            {activeTab === 'telemetry' && (
              <div className="space-y-3">
                <div className="text-[#00df81] font-bold">// SYSTEM TELEMETRY MATRIX</div>
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="p-2.5 rounded-lg bg-[#02130a]/80 border border-emerald-500/25">
                    <div className="text-[#8ea296] text-[10px] flex items-center gap-1">
                      <Cpu className="w-3 h-3 text-[#00df81]" /> CORE KERNEL
                    </div>
                    <div className="text-white font-bold mt-1">Java 21 / Py 3.13</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#02130a]/80 border border-emerald-500/25">
                    <div className="text-[#8ea296] text-[10px] flex items-center gap-1">
                      <Database className="w-3 h-3 text-[#00df81]" /> DATA LAYER
                    </div>
                    <div className="text-white font-bold mt-1">SQL / 3NF DBMS</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#02130a]/80 border border-emerald-500/25">
                    <div className="text-[#8ea296] text-[10px] flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-[#00df81]" /> DEFENSE
                    </div>
                    <div className="text-white font-bold mt-1">Incident Response</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#02130a]/80 border border-emerald-500/25">
                    <div className="text-[#8ea296] text-[10px] flex items-center gap-1">
                      <Activity className="w-3 h-3 text-[#00df81]" /> CLOUD OPS
                    </div>
                    <div className="text-white font-bold mt-1">AWS Architecture</div>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-[#00df81]/10 border border-[#00df81]/30 text-[11px] text-[#e5e7eb] leading-relaxed">
                  <span className="text-[#00ff66] font-bold">ACTIVE FOCUS:</span>{" "}
                  {resumeData.profileDiagnostics.currentFocus}
                </div>
              </div>
            )}
          </div>

          {/* Terminal Footer Action Bar */}
          <div className="flex items-center justify-between px-4 py-3 border-t border-white/[0.08] bg-black/40">
            <div className="flex items-center gap-2 text-[10px] font-mono text-[#8ea296]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00ff66] animate-pulse" />
              <span className="text-emerald-300 font-semibold">{resumeData.profileDiagnostics.systemHealth}</span>
            </div>

            <button
              type="button"
              onMouseEnter={() => doomsdayAudio.playHover()}
              onClick={runDiagnostics}
              disabled={isRunningDiag}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-md text-[11px] font-mono uppercase tracking-wider border border-[#00df81] bg-[#00df81] text-[#021008] font-bold hover:bg-white hover:border-white hover:text-black transition-all shadow-[0_0_16px_rgba(0,223,129,0.28)] disabled:opacity-50 cursor-pointer doom-border-beam"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>{isRunningDiag ? "Running..." : "Run Diagnostics"}</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
