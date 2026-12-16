import React from "react";
import { motion } from "framer-motion";

interface DoctorDoomSilhouetteProps {
  mouseOffset?: { x: number; y: number };
}

export const DoctorDoomSilhouette: React.FC<DoctorDoomSilhouetteProps> = ({
  mouseOffset = { x: 0, y: 0 },
}) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden flex items-center justify-end select-none z-0"
    >
      {/* Parallax Container */}
      <motion.div
        animate={{
          x: mouseOffset.x * -20,
          y: mouseOffset.y * -14,
        }}
        transition={{ type: "spring", stiffness: 80, damping: 24 }}
        className="relative w-[380px] sm:w-[500px] lg:w-[620px] h-[540px] sm:h-[660px] mr-[-60px] sm:mr-[-20px] lg:mr-0 opacity-65 lg:opacity-80"
      >
        {/* Mystic Emerald Halo */}
        <motion.div
          animate={{
            scale: [1, 1.09, 1],
            opacity: [0.35, 0.62, 0.35],
          }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-6 rounded-full blur-[70px]"
          style={{
            background:
              "radial-gradient(circle, rgba(0, 255, 102, 0.28) 0%, rgba(0, 223, 129, 0.14) 45%, transparent 72%)",
          }}
        />

        {/* Rotating Outer Sigil (Matches Hacknovate .sigil-a) */}
        <motion.svg
          viewBox="0 0 800 800"
          animate={{ rotate: 360 }}
          transition={{ duration: 180, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 w-full h-full opacity-25 text-[#00df81]"
        >
          <circle cx="400" cy="400" r="340" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="8 14" />
          <circle cx="400" cy="400" r="295" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="36 18" />
          <polygon
            points="400,72 684,236 684,564 400,728 116,564 116,236"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            opacity="0.7"
          />
        </motion.svg>

        {/* Counter-Rotating Inner Sigil (Matches Hacknovate .sigil-b) */}
        <motion.svg
          viewBox="0 0 800 800"
          animate={{ rotate: -360 }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 w-full h-full opacity-25 text-[#00ff66]"
        >
          <circle cx="400" cy="400" r="230" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 10" />
          <polygon
            points="400,145 620,525 180,525"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            opacity="0.55"
          />
          <polygon
            points="400,655 620,275 180,275"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.4"
          />
        </motion.svg>

        {/* Extracted Official Doctor Doom Figure Render */}
        <div className="relative z-10 w-full h-full flex items-end justify-center overflow-hidden">
          <img
            src="./assets/singleDoom.webp"
            alt=""
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
            className="w-full h-full object-contain object-bottom opacity-80 brightness-90 contrast-115 drop-shadow-[0_0_32px_rgba(0,223,129,0.28)]"
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0,0,0,0.95) 55%, rgba(0,0,0,0) 100%)",
              maskImage:
                "linear-gradient(to bottom, rgba(0,0,0,0.95) 55%, rgba(0,0,0,0) 100%)",
            }}
          />
        </div>

        {/* Floating Mystic Smoke Overlay */}
        <motion.img
          src="./assets/smoke.webp"
          alt=""
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
          animate={{ x: [-12, 12, -12], opacity: [0.18, 0.3, 0.18] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-x-0 bottom-0 w-full h-1/2 object-cover mix-blend-screen pointer-events-none"
        />
      </motion.div>
    </div>
  );
};
