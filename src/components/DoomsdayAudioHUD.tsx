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
    <div className="fixed bottom-5 left-5 xl:left-20 z-40 select-none no-print">
      <button
        onClick={handleToggle}
        onMouseEnter={() => doomsdayAudio.playHover()}
        className={`group flex items-center gap-2.5 px-3.5 py-2 rounded-md border font-mono text-[11px] uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-[0_10px_30px_rgba(0,0,0,0.85)] backdrop-blur-md ${
          enabled
            ? "border-[#00df81] bg-[#03150c]/90 text-[#00ff66] shadow-[0_0_20px_rgba(0,223,129,0.28)]"
            : "border-white/[0.14] bg-[#0a0c0a]/90 text-[#8ea296] hover:border-[#00df81]/60 hover:text-white"
        }`}
        title={enabled ? "Mute Doomsday Soundtrack & SFX" : "Enable Doomsday Theme & Interactive SFX"}
        aria-label={enabled ? "Sound On, click to mute" : "Sound Off, click to enable"}
      >
        {enabled ? (
          <Volume2 className="w-3.5 h-3.5 text-[#00ff66]" />
        ) : (
          <VolumeX className="w-3.5 h-3.5 text-[#8ea296] group-hover:text-[#00df81]" />
        )}

        {/* Exact Hacknovate 8.0 Animated Music Bar Visualizer */}
        <div className="flex items-end justify-center gap-[2.5px] h-[16px]" aria-hidden="true">
          {[0.45, 0.9, 0.65, 1.0].map((bar, i) => (
            <span
              key={i}
              className={`w-[2px] rounded-full origin-bottom transition-all duration-300 ${
                enabled ? "bg-[#00ff66]" : "bg-white/30"
              }`}
              style={{
                height: enabled ? `${Math.round(bar * 15)}px` : "4px",
                animation: enabled
                  ? `musicBar ${0.42 + i * 0.14}s ease-in-out infinite alternate`
                  : "none",
              }}
            />
          ))}
        </div>

        <span className="font-bold">
          {enabled ? "SOUND: ON" : "SOUND: OFF"}
        </span>

        {enabled && (
          <span className="hidden sm:inline text-[9px] text-[#8ea296] border-l border-white/15 pl-2">
            {mode === "mp3" ? "DOOMSDAY_OST" : "SYNTH_DRONE"}
          </span>
        )}
      </button>
    </div>
  );
};
