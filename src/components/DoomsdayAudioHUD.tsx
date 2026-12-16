import React, { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { doomsdayAudio } from "../utils/doomsdayAudio";

export const DoomsdayAudioHUD: React.FC = () => {
  const [enabled, setEnabled] = useState(doomsdayAudio.isEnabled);
  const [mode, setMode] = useState(doomsdayAudio.mode);

  useEffect(() => {
    return doomsdayAudio.subscribe(() => {
      setEnabled(doomsdayAudio.isEnabled);
      setMode(doomsdayAudio.mode);
    });
  }, []);

  const handleToggle = () => {
    doomsdayAudio.toggle();
  };

  return (
    <div className="fixed bottom-5 left-5 z-40 select-none no-print">
      <button
        type="button"
        onClick={handleToggle}
        onMouseEnter={() => doomsdayAudio.playHover()}
        className={`group flex items-center gap-2.5 px-3.5 py-2 rounded-md border font-mono text-[11px] uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-[0_12px_32px_rgba(0,0,0,0.9)] backdrop-blur-md ${
          enabled
            ? "border-[#00ff66]/70 bg-[#081510]/95 text-[#00ff66] shadow-[0_0_22px_rgba(0,255,102,0.28)]"
            : "border-white/[0.14] bg-[#0f1412]/90 text-[#8da399] hover:border-[#00ff66]/50 hover:text-white"
        }`}
        title={enabled ? "Mute Doomsday Audio" : "Activate Doomsday Audio & SFX"}
        aria-label={enabled ? "Audio On, click to turn off" : "Audio Off, click to turn on"}
      >
        {enabled ? (
          <Volume2 className="w-3.5 h-3.5 text-[#00ff66]" />
        ) : (
          <VolumeX className="w-3.5 h-3.5 text-[#8da399] group-hover:text-[#00ff66]" />
        )}

        {/* Mini Emerald Equalizer Wave */}
        <div className="flex items-end justify-center gap-[2.5px] h-[14px]" aria-hidden="true">
          {[0.5, 1.0, 0.7, 0.9].map((bar, i) => (
            <span
              key={i}
              className={`w-[2px] rounded-full origin-bottom transition-all duration-300 ${
                enabled ? "bg-[#00ff66]" : "bg-white/25"
              }`}
              style={{
                height: enabled ? `${Math.round(bar * 14)}px` : "4px",
                animation: enabled
                  ? `eqWave ${0.38 + i * 0.13}s ease-in-out infinite alternate`
                  : "none",
              }}
            />
          ))}
        </div>

        <span className="font-bold">
          {enabled ? "AUDIO: ON" : "AUDIO: OFF"}
        </span>

        {enabled && (
          <span className="hidden sm:inline text-[9px] text-[#8da399] border-l border-white/15 pl-2">
            {mode === "mp3" ? "THEME_OST" : "SYNTH_HUD"}
          </span>
        )}
      </button>
    </div>
  );
};
