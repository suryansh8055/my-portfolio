import React from "react";
import { motion } from "framer-motion";

interface DoctorDoomSilhouetteProps {
  mouseOffset?: { x: number; y: number };
}

/**
 * Original Geometric Titanium & Mystic Emerald Doctor Doom Armor Emblem.
 * Pure SVG + Framer Motion (zero external dependency fallback issues).
 */
export const DoctorDoomSilhouette: React.FC<DoctorDoomSilhouetteProps> = ({
  mouseOffset = { x: 0, y: 0 },
}) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden flex items-center justify-end select-none z-0"
    >
      <motion.div
        animate={{
          x: mouseOffset.x * -18,
          y: mouseOffset.y * -14,
        }}
        transition={{ type: "spring", stiffness: 75, damping: 24 }}
        className="relative w-[340px] sm:w-[460px] lg:w-[560px] h-[440px] sm:h-[560px] mr-[-50px] sm:mr-[-15px] lg:mr-6 opacity-50 lg:opacity-70"
      >
        {/* Mystic Emerald Halo */}
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.3, 0.56, 0.3],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-8 rounded-full blur-[75px]"
          style={{
            background:
              "radial-gradient(circle, rgba(0, 255, 102, 0.28) 0%, rgba(16, 185, 129, 0.12) 48%, transparent 74%)",
          }}
        />

        {/* Rotating Outer Mystic Sigil Ring */}
        <motion.svg
          viewBox="0 0 420 420"
          animate={{ rotate: 360 }}
          transition={{ duration: 54, repeat: Infinity, ease: "linear" }}
          className="w-full h-full"
        >
          <circle
            cx="210"
            cy="210"
            r="192"
            fill="none"
            stroke="rgba(0, 255, 102, 0.16)"
            strokeWidth="1"
            strokeDasharray="12 8 3 8"
          />
          <polygon
            points="210,18 376,114 376,306 210,402 44,306 44,114"
            fill="none"
            stroke="rgba(16, 185, 129, 0.2)"
            strokeWidth="1.2"
          />
          <polygon
            points="210,42 355,294 65,294"
            fill="none"
            stroke="rgba(45, 212, 191, 0.12)"
            strokeWidth="1"
          />
        </motion.svg>

        {/* Counter-Rotating Inner Arcane Seal */}
        <motion.svg
          viewBox="0 0 360 360"
          animate={{ rotate: -360 }}
          transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
          className="absolute inset-10 w-[calc(100%-5rem)] h-[calc(100%-5rem)]"
        >
          <circle
            cx="180"
            cy="180"
            r="148"
            fill="none"
            stroke="rgba(0, 255, 102, 0.24)"
            strokeWidth="1.1"
            strokeDasharray="6 10"
          />
          <circle
            cx="180"
            cy="180"
            r="116"
            fill="none"
            stroke="rgba(16, 185, 129, 0.16)"
            strokeWidth="1"
          />
        </motion.svg>

        {/* Stylized Brushed-Titanium Hooded Mask Silhouette */}
        <svg
          viewBox="0 0 320 360"
          className="absolute inset-0 m-auto w-[62%] h-[68%] drop-shadow-[0_0_32px_rgba(0,255,102,0.2)]"
        >
          <defs>
            <linearGradient id="doomArmorMetal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1f2924" stopOpacity="0.92" />
              <stop offset="48%" stopColor="#0b100d" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#161f1b" stopOpacity="0.92" />
            </linearGradient>
            <linearGradient id="doomHoodCloak" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#072216" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#030806" stopOpacity="0.95" />
            </linearGradient>
          </defs>

          {/* Outer Sovereign Hood */}
          <path
            d="M160 20 C95 20 50 75 36 165 L24 315 L96 340 L160 324 L224 340 L296 315 L284 165 C270 75 225 20 160 20 Z"
            fill="url(#doomHoodCloak)"
            stroke="rgba(16, 185, 129, 0.35)"
            strokeWidth="1.5"
          />

          {/* Armored Titanium Faceplate */}
          <path
            d="M160 58 L216 88 L224 176 L196 276 L160 296 L124 276 L96 176 L104 88 Z"
            fill="url(#doomArmorMetal)"
            stroke="rgba(148, 163, 184, 0.35)"
            strokeWidth="1.4"
          />

          {/* Brow & Nose Bridge Armor Seams */}
          <path
            d="M104 128 L145 144 L160 138 L175 144 L216 128"
            fill="none"
            stroke="rgba(0, 255, 102, 0.4)"
            strokeWidth="1.5"
          />
          <path
            d="M160 66 L160 286"
            fill="none"
            stroke="rgba(148, 163, 184, 0.16)"
            strokeWidth="1"
          />

          {/* Piercing Emerald Sorcerer Eyes */}
          <motion.g
            animate={{ opacity: [0.75, 1, 0.78] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <polygon
              points="116,154 146,162 142,171 119,165"
              fill="#00ff66"
              style={{ filter: "drop-shadow(0 0 10px #00ff66)" }}
            />
            <polygon
              points="204,154 174,162 178,171 201,165"
              fill="#00ff66"
              style={{ filter: "drop-shadow(0 0 10px #00ff66)" }}
            />
          </motion.g>

          {/* Cheek Vent Slits & Mouth Grille */}
          <path
            d="M132 232 L188 232 M136 246 L184 246 M142 260 L178 260"
            stroke="rgba(148, 163, 184, 0.35)"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Shoulder Mantle Cloak Clasps */}
          <circle cx="88" cy="292" r="9" fill="#0f1412" stroke="#10b981" strokeWidth="1.5" />
          <circle cx="232" cy="292" r="9" fill="#0f1412" stroke="#10b981" strokeWidth="1.5" />
          <circle cx="88" cy="292" r="3" fill="#00ff66" />
          <circle cx="232" cy="292" r="3" fill="#00ff66" />
        </svg>
      </motion.div>
    </div>
  );
};
