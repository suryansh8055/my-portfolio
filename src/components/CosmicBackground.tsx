import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { LeafVillageIcon } from "./Icons";

// Drifting leaf definition
interface DriftingLeaf {
  id: number;
  x: number;
  size: number;
  delay: number;
  duration: number;
  rotation: number;
  color: string;
}

export const CosmicBackground: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const [leaves, setLeaves] = useState<DriftingLeaf[]>([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const leafColors = ["#2F4F38", "#8B5628", "#A86612", "#42694E", "#B92E15"];
    const leafItems: DriftingLeaf[] = Array.from({ length: 16 }).map((_, i) => ({
      id: i,
      x: (i * 6.5 + (Math.random() * 4)) % 100,
      size: 16 + (i % 3) * 6,
      delay: i * 0.9,
      duration: 16 + (i % 5) * 4,
      rotation: (i * 40) % 360,
      color: leafColors[i % leafColors.length],
    }));
    setLeaves(leafItems);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* 1. Ancient Japanese Washi Parchment Paper Base */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundColor: "#EDE1C9",
          backgroundImage: `
            radial-gradient(circle at 20% 20%, rgba(245, 236, 215, 0.9) 0%, transparent 50%),
            radial-gradient(circle at 80% 30%, rgba(217, 196, 156, 0.4) 0%, transparent 60%),
            radial-gradient(circle at 40% 80%, rgba(210, 185, 140, 0.45) 0%, transparent 55%),
            linear-gradient(to bottom, #F5ECD7 0%, #EDE0C8 50%, #E2CEAA 100%)
          `
        }}
      />

      {/* 2. Interactive Sumi-e Ink-Wash / Chakra Spotlight following cursor */}
      <div
        className="absolute w-[500px] h-[500px] rounded-full blur-[100px] opacity-20 transition-all duration-300 ease-out pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(185, 46, 21, 0.4) 0%, rgba(139, 86, 40, 0.25) 50%, transparent 70%)',
          left: `${mousePos.x - 250}px`,
          top: `${mousePos.y - 250}px`,
        }}
      />

      {/* 3. Distant Watercolor Mist & Mountain Layers (Ghibli & Sumi-e Wash) */}
      <div className="absolute inset-0 opacity-45 pointer-events-none">
        <svg
          viewBox="0 0 1440 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-cover"
          preserveAspectRatio="none"
        >
          <defs>
            {/* Distant Mountain Indigo/Sage Wash */}
            <linearGradient id="mistMountainGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4A5C6B" stopOpacity="0.35" />
              <stop offset="50%" stopColor="#6C7F8C" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#EDE1C9" stopOpacity="0" />
            </linearGradient>

            {/* Midground Sage Hills */}
            <linearGradient id="mistMountainGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#3B5244" stopOpacity="0.4" />
              <stop offset="70%" stopColor="#556E5D" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#EDE1C9" stopOpacity="0" />
            </linearGradient>

            {/* Sumi ink cliff stone */}
            <linearGradient id="hokageSumiGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#3E2A1C" stopOpacity="0.65" />
              <stop offset="40%" stopColor="#4D3523" stopOpacity="0.55" />
              <stop offset="85%" stopColor="#694C35" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#EDE1C9" stopOpacity="0.1" />
            </linearGradient>

            {/* Village Roof Tiles Sepia */}
            <linearGradient id="roofGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2E1C11" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#4E3221" stopOpacity="0.5" />
            </linearGradient>
          </defs>

          {/* Distant Layer 1: Whispering Cloud Peaks */}
          <path
            d="M0 320 
               Q 180 220, 360 260 
               Q 540 180, 720 230 
               Q 900 160, 1080 210 
               Q 1260 170, 1440 220 
               L 1440 600 L 0 600 Z"
            fill="url(#mistMountainGrad1)"
          />

          {/* Layer 2: Pine Ridge Mist (Midground) */}
          <path
            d="M0 400 
               Q 220 300, 440 340 
               Q 660 270, 880 320 
               Q 1100 280, 1320 310 
               L 1440 330 L 1440 700 L 0 700 Z"
            fill="url(#mistMountainGrad2)"
          />
        </svg>
      </div>

      {/* 4. Detailed Sumi-e Hokage Rock Monument & Village Horizon (Bottom/Mid View) */}
      <div className="absolute bottom-0 left-0 right-0 h-[380px] sm:h-[480px] pointer-events-none flex items-end">
        <svg
          viewBox="0 0 1440 480"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full object-cover object-bottom"
          preserveAspectRatio="none"
        >
          {/* Main Hokage Rock Cliff Base */}
          <path
            d="M0 160 
               C 120 130, 240 110, 360 125 
               C 420 85, 480 80, 540 100 
               C 620 65, 700 70, 780 95 
               C 860 60, 940 55, 1020 85 
               C 1120 70, 1220 80, 1320 105 
               L 1440 130 L 1440 480 L 0 480 Z"
            fill="url(#hokageSumiGrad)"
            opacity="0.55"
          />

          {/* Sumi-e Carved Hokage Faces (Hashirama, Tobirama, Hiruzen, Minato) */}
          {/* 1. Hashirama Senju Face Contours */}
          <g stroke="#26170D" strokeWidth="2" strokeLinecap="round" opacity="0.65" fill="none">
            <path d="M220 145 C 240 160, 245 190, 240 215" />
            <path d="M230 170 Q 250 175, 260 170" />
            <path d="M225 195 Q 245 205, 265 195" />
            {/* Long Hair Strands */}
            <path d="M195 130 Q 185 180, 190 225 M205 135 Q 200 175, 202 210" strokeWidth="1.5" />
          </g>

          {/* 2. Tobirama Senju Face Contours (Happuri Headpiece) */}
          <g stroke="#26170D" strokeWidth="2" strokeLinecap="round" opacity="0.65" fill="none">
            <path d="M470 135 C 490 150, 495 180, 490 205" />
            <path d="M475 160 Q 495 165, 510 160" />
            <path d="M470 185 Q 495 195, 515 185" />
            {/* Happuri Armor Cheek Guards */}
            <path d="M455 130 L 460 185 L 475 195" strokeWidth="2.5" />
            <path d="M525 130 L 520 185 L 505 195" strokeWidth="2.5" />
          </g>

          {/* 3. Hiruzen Sarutobi Face Contours (Hat & Beard) */}
          <g stroke="#26170D" strokeWidth="2" strokeLinecap="round" opacity="0.65" fill="none">
            <path d="M720 130 C 740 145, 745 175, 740 200" />
            <path d="M725 155 Q 745 160, 758 155" />
            <path d="M720 180 Q 740 190, 760 180" />
            {/* Small pointed chin goatee */}
            <path d="M735 202 L 740 215 L 745 202" />
          </g>

          {/* 4. Minato Namikaze Face Contours (Spiky Hair Sweep) */}
          <g stroke="#26170D" strokeWidth="2.2" strokeLinecap="round" opacity="0.75" fill="none">
            <path d="M960 120 C 985 135, 990 170, 985 195" />
            <path d="M965 145 Q 985 150, 1005 145" />
            <path d="M960 170 Q 985 180, 1010 170" />
            {/* Spiky hair silhouette atop cliff */}
            <path d="M930 100 L 950 120 L 940 90 L 970 115 L 980 80 L 1005 110 L 1020 85 L 1030 115" strokeWidth="3" />
          </g>

          {/* 5. Traditional Konohagakure Village Rooftops & Lanterns (Foreground Silhouette) */}
          <g fill="url(#roofGrad)" opacity="0.75">
            {/* House Group 1 (Left) */}
            <polygon points="60,360 160,330 180,360 70,380" />
            <rect x="75" y="375" width="90" height="75" fill="#3B2616" />
            {/* House Group 2 (Center-Left) */}
            <polygon points="260,370 380,335 410,370 280,395" />
            <rect x="285" y="388" width="105" height="72" fill="#332012" />
            {/* Pagoda / Watchtower (Center) */}
            <polygon points="590,320 640,300 690,320 640,325" />
            <polygon points="595,350 640,335 685,350 640,355" />
            <rect x="625" y="355" width="30" height="95" fill="#2E1C11" />
            {/* House Group 3 (Center-Right) */}
            <polygon points="760,365 890,330 920,365 790,395" />
            <rect x="785" y="385" width="115" height="75" fill="#382314" />
            {/* House Group 4 (Right) */}
            <polygon points="1060,355 1190,325 1220,360 1090,385" />
            <rect x="1085" y="375" width="115" height="85" fill="#332012" />
          </g>

          {/* Warm Amber Shoji Window Lantern Glow */}
          <g fill="#F59E0B" opacity="0.6">
            <rect x="95" y="395" width="18" height="22" rx="2" />
            <rect x="315" y="405" width="22" height="25" rx="2" />
            <rect x="632" y="380" width="16" height="18" rx="2" />
            <rect x="815" y="405" width="22" height="25" rx="2" />
            <rect x="1115" y="395" width="20" height="24" rx="2" />
          </g>

          {/* Elegant Pine Trees (Matsu) in Sumi-e Wash */}
          <g fill="#253D2C" opacity="0.7">
            {/* Left Pine */}
            <ellipse cx="210" cy="350" rx="35" ry="12" />
            <ellipse cx="225" cy="335" rx="25" ry="10" />
            <ellipse cx="205" cy="320" rx="20" ry="8" />
            <line x1="215" y1="355" x2="220" y2="420" stroke="#3E2716" strokeWidth="4" />

            {/* Right Pine */}
            <ellipse cx="1010" cy="340" rx="40" ry="14" />
            <ellipse cx="1025" cy="325" rx="28" ry="10" />
            <line x1="1015" y1="345" x2="1020" y2="415" stroke="#3E2716" strokeWidth="4.5" />
          </g>
        </svg>
      </div>

      {/* 5. Gently Drifting Autumn & Konoha Leaves across Viewport */}
      {leaves.map((leaf) => (
        <motion.div
          key={leaf.id}
          initial={{
            x: `${leaf.x}vw`,
            y: "-8vh",
            rotate: leaf.rotation,
            opacity: 0,
          }}
          animate={{
            x: [`${leaf.x}vw`, `${(leaf.x + 10) % 100}vw`, `${(leaf.x - 6) % 100}vw`, `${leaf.x}vw`],
            y: ["-4vh", "108vh"],
            rotate: [leaf.rotation, leaf.rotation + 180, leaf.rotation + 360],
            opacity: [0, 0.65, 0.7, 0],
          }}
          transition={{
            duration: leaf.duration,
            repeat: Infinity,
            delay: leaf.delay,
            ease: "easeInOut",
          }}
          className="absolute filter drop-shadow-[0_2px_4px_rgba(60,32,12,0.25)] pointer-events-none"
          style={{ width: leaf.size, height: leaf.size, color: leaf.color }}
        >
          <LeafVillageIcon className="w-full h-full transform hover:scale-125" />
        </motion.div>
      ))}

      {/* 6. Subtle Vintage Washi Deckled Border / Vignette */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          boxShadow: "inset 0 0 100px rgba(110, 75, 38, 0.25), inset 0 0 30px rgba(70, 40, 16, 0.15)"
        }}
      />
    </div>
  );
};
