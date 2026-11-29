import React from "react";

// The Iconic Hokage Rock Monument Silhouette
export const HokageMountainSvg: React.FC<{ className?: string }> = ({ className = "w-full h-auto" }) => (
  <svg
    viewBox="0 0 1200 320"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    preserveAspectRatio="none"
  >
    <defs>
      <linearGradient id="hokageGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#1A2238" stopOpacity="0.45" />
        <stop offset="60%" stopColor="#0E1424" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#06080E" stopOpacity="0.95" />
      </linearGradient>
      <linearGradient id="sunHaze" x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stopColor="#FF7A00" stopOpacity="0.2" />
        <stop offset="100%" stopColor="transparent" stopOpacity="0" />
      </linearGradient>
    </defs>

    {/* Background Mountain Ridge */}
    <path
      d="M0 240 L120 180 L280 210 L450 140 L620 190 L780 130 L950 170 L1100 120 L1200 160 L1200 320 L0 320 Z"
      fill="url(#sunHaze)"
    />

    {/* The Hokage Faces Cliff (Hashirama, Tobirama, Hiruzen, Minato, Tsunade) */}
    <path
      d="M0 220 
         Q 80 200, 140 185 
         C 160 170, 180 155, 210 160 
         C 230 145, 250 140, 270 155 
         Q 310 170, 360 190 
         C 380 160, 410 150, 440 165 
         C 460 140, 490 135, 520 150 
         Q 560 175, 610 190 
         C 630 165, 660 155, 690 170 
         C 710 145, 740 140, 770 160 
         Q 820 180, 870 195 
         C 890 165, 930 155, 970 175 
         Q 1040 190, 1120 210 
         L 1200 230 L 1200 320 L 0 320 Z"
      fill="url(#hokageGrad)"
    />

    {/* Facial Carving Highlight Contours */}
    {/* 1st Hokage: Hashirama */}
    <path d="M190 180 Q 210 195, 205 220 M195 200 Q 215 205, 225 200 M180 230 Q 210 245, 240 230" stroke="#FF7A00" strokeWidth="1.5" strokeOpacity="0.25" fill="none" />
    {/* 2nd Hokage: Tobirama */}
    <path d="M420 175 Q 440 190, 435 215 M415 195 Q 435 200, 450 195 M410 225 Q 435 240, 460 225" stroke="#00F2FE" strokeWidth="1.5" strokeOpacity="0.25" fill="none" />
    {/* 3rd Hokage: Hiruzen */}
    <path d="M670 180 Q 690 195, 685 220 M665 200 Q 685 205, 705 200 M660 230 Q 685 245, 715 230" stroke="#F59E0B" strokeWidth="1.5" strokeOpacity="0.25" fill="none" />
    {/* 4th Hokage: Minato */}
    <path d="M920 180 Q 940 195, 935 220 M915 200 Q 935 205, 955 200 M910 230 Q 935 245, 965 230" stroke="#FF7A00" strokeWidth="1.8" strokeOpacity="0.35" fill="none" />
  </svg>
);

// The Iconic Akatsuki Red Cloud
export const AkatsukiCloudIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg
    viewBox="0 0 100 65"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Outer White Border of Akatsuki Cloud */}
    <path
      d="M32 55 C22 55 12 48 10 38 C8 27 18 16 28 17 C32 10 42 6 52 8 C62 4 75 7 80 16 C88 17 95 24 93 33 C92 42 85 49 77 50 C75 54 70 56 65 56 C58 56 52 52 48 50 C44 54 38 55 32 55 Z"
      fill="#DC2626"
      stroke="#FFFFFF"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    {/* Internal Cloud Swirl Line */}
    <path
      d="M28 32 C35 28 42 32 45 37 C48 42 55 42 60 38 C65 34 72 35 75 40"
      stroke="#FFFFFF"
      strokeWidth="3"
      strokeLinecap="round"
      opacity="0.8"
    />
  </svg>
);

// Kurama Nine-Tails Avatar
export const KuramaAvatar: React.FC<{ className?: string }> = ({ className = "w-12 h-12" }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <defs>
      <linearGradient id="kuramaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FF7A00" />
        <stop offset="50%" stopColor="#FF4500" />
        <stop offset="100%" stopColor="#B91C1C" />
      </linearGradient>
    </defs>
    {/* Fox Ears */}
    <path d="M22 45 L10 12 L35 28 Z" fill="url(#kuramaGrad)" />
    <path d="M78 45 L90 12 L65 28 Z" fill="url(#kuramaGrad)" />
    {/* Inner Ear Highlights */}
    <path d="M20 38 L14 18 L30 28 Z" fill="#FFE4D6" opacity="0.6" />
    <path d="M80 38 L86 18 L70 28 Z" fill="#FFE4D6" opacity="0.6" />
    {/* Head Outline */}
    <path d="M25 40 Q 50 30, 75 40 Q 88 60, 78 78 Q 50 95, 22 78 Q 12 60, 25 40 Z" fill="url(#kuramaGrad)" stroke="#FFA040" strokeWidth="2" />
    {/* Fierce Eyes */}
    <polygon points="32,55 42,60 34,62" fill="#DC2626" />
    <circle cx="37" cy="58" r="1.5" fill="#FFFFFF" />
    <polygon points="68,55 58,60 66,62" fill="#DC2626" />
    <circle cx="63" cy="58" r="1.5" fill="#FFFFFF" />
    {/* Dark Eye Markings */}
    <path d="M28 50 L44 58 L40 66 L25 58 Z" fill="#7F1D1D" opacity="0.8" />
    <path d="M72 50 L56 58 L60 66 L75 58 Z" fill="#7F1D1D" opacity="0.8" />
    {/* Snout & Fangs */}
    <polygon points="46,68 54,68 50,74" fill="#06080E" />
    <path d="M42 76 Q 50 82, 58 76" stroke="#06080E" strokeWidth="2" fill="none" />
    {/* Whisker Marks */}
    <line x1="16" y1="64" x2="28" y2="67" stroke="#7F1D1D" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="15" y1="72" x2="27" y2="72" stroke="#7F1D1D" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="84" y1="64" x2="72" y2="67" stroke="#7F1D1D" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="85" y1="72" x2="73" y2="72" stroke="#7F1D1D" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

// Naruto Uzumaki Sage Mode Avatar
export const NarutoAvatar: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="narutoHair" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FACC15" />
        <stop offset="100%" stopColor="#EAB308" />
      </linearGradient>
    </defs>
    {/* Spiky Blonde Hair */}
    <polygon points="50,6 40,22 30,12 28,26 16,20 22,34 12,36 20,48 16,56 26,58 26,70 34,70 34,78 66,78 66,70 74,70 74,58 84,56 80,48 88,36 78,34 84,20 72,26 70,12 60,22" fill="url(#narutoHair)" stroke="#CA8A04" strokeWidth="1.5" />
    {/* Face Base */}
    <path d="M30 42 Q 50 38, 70 42 Q 74 65, 50 82 Q 26 65, 30 42 Z" fill="#FED7AA" />
    {/* Konoha Headband Metal Plate */}
    <rect x="28" y="34" width="44" height="15" rx="3" fill="#94A3B8" stroke="#475569" strokeWidth="1.5" />
    {/* Konoha Spiral on Plate */}
    <circle cx="50" cy="41" r="3.5" stroke="#1E293B" strokeWidth="1.5" fill="none" />
    {/* Sage Mode Orange Eye Shadow */}
    <path d="M34 52 Q 42 48, 46 54 Q 40 58, 34 52 Z" fill="#FB923C" opacity="0.9" />
    <path d="M66 52 Q 58 48, 54 54 Q 60 58, 66 52 Z" fill="#FB923C" opacity="0.9" />
    {/* Sage Yellow/Orange Eyes with Horizontal Pupil */}
    <ellipse cx="40" cy="53" rx="4" ry="3" fill="#FACC15" />
    <rect x="37" y="52" width="6" height="2" rx="1" fill="#78350F" />
    <ellipse cx="60" cy="53" rx="4" ry="3" fill="#FACC15" />
    <rect x="57" y="52" width="6" height="2" rx="1" fill="#78350F" />
    {/* Whisker Marks */}
    <line x1="33" y1="62" x2="41" y2="64" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="32" y1="67" x2="40" y2="68" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="67" y1="62" x2="59" y2="64" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="68" y1="67" x2="60" y2="68" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
    {/* Confident Smile */}
    <path d="M44 72 Q 50 76, 56 72" stroke="#78350F" strokeWidth="2" strokeLinecap="round" fill="none" />
  </svg>
);

// Sasuke Uchiha Avatar (Sharingan)
export const SasukeAvatar: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Dark Spiky Uchiha Hair */}
    <polygon points="50,8 38,20 28,14 26,30 16,28 20,44 14,48 20,62 18,72 26,74 34,80 66,80 74,74 82,72 80,62 86,48 80,44 84,28 74,30 72,14 62,20" fill="#0F172A" stroke="#1E293B" strokeWidth="1.5" />
    {/* Face Base */}
    <path d="M30 42 Q 50 40, 70 42 Q 72 65, 50 82 Q 28 65, 30 42 Z" fill="#FDE68A" opacity="0.9" />
    {/* Bangs Framing Face */}
    <path d="M26 36 Q 34 52, 33 66 L 36 60 Q 38 46, 32 36 Z" fill="#0F172A" />
    <path d="M74 36 Q 66 52, 67 66 L 64 60 Q 62 46, 68 36 Z" fill="#0F172A" />
    {/* Left Sharingan Eye (Red Glow) */}
    <ellipse cx="41" cy="54" rx="4.5" ry="3.5" fill="#EF4444" />
    <circle cx="41" cy="54" r="1.5" fill="#000000" />
    {/* Right Rinnegan Eye (Purple Concentric) */}
    <ellipse cx="59" cy="54" rx="4.5" ry="3.5" fill="#A855F7" />
    <circle cx="59" cy="54" r="2.5" stroke="#581C87" strokeWidth="0.8" fill="none" />
    <circle cx="59" cy="54" r="1" fill="#3B0764" />
    {/* Subtle smirk */}
    <path d="M46 72 Q 52 73, 56 71" stroke="#334155" strokeWidth="1.8" strokeLinecap="round" fill="none" />
  </svg>
);

// Kakashi Hatake Avatar (Forehead protector + Mask)
export const KakashiAvatar: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Silver Spiky Hair Sweep to Left */}
    <polygon points="50,8 36,18 24,12 26,26 14,26 22,40 16,48 24,60 30,68 68,68 76,60 82,46 80,32 86,22 74,20 70,12 60,18" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
    {/* Forehead Protector Tilted down over left eye */}
    <path d="M24 38 L 74 32 L 76 46 L 24 54 Z" fill="#1E293B" />
    <rect x="36" y="36" width="30" height="14" rx="2" fill="#94A3B8" transform="rotate(-6 51 43)" stroke="#475569" strokeWidth="1" />
    {/* Face Base */}
    <path d="M30 48 Q 50 46, 70 48 Q 72 68, 50 84 Q 28 68, 30 48 Z" fill="#FED7AA" />
    {/* Visible Right Eye (Calm) */}
    <path d="M57 52 Q 62 48, 66 52" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" fill="none" />
    <ellipse cx="61" cy="54" rx="2" ry="1.5" fill="#1E293B" />
    {/* Shinobi Mask Covering Mouth and Nose */}
    <path d="M30 58 Q 50 56, 70 58 L 68 84 Q 50 88, 32 84 Z" fill="#0F172A" />
  </svg>
);

// Minato Namikaze (The Yellow Flash) Avatar
export const MinatoAvatar: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Spiky Bright Yellow Hair */}
    <polygon points="50,6 38,18 28,10 26,26 14,22 20,38 10,42 18,58 24,64 34,76 66,76 76,64 82,58 90,42 80,38 86,22 74,26 72,10 62,18" fill="#FBBF24" stroke="#D97706" strokeWidth="1.5" />
    {/* Face Base */}
    <path d="M30 40 Q 50 36, 70 40 Q 72 65, 50 82 Q 28 65, 30 40 Z" fill="#FED7AA" />
    {/* Long Hair Bangs framing cheeks */}
    <path d="M26 38 Q 32 54, 30 68 L 34 62 Q 36 48, 32 38 Z" fill="#FBBF24" />
    <path d="M74 38 Q 68 54, 70 68 L 66 62 Q 64 48, 68 38 Z" fill="#FBBF24" />
    {/* Konoha Headband */}
    <rect x="28" y="32" width="44" height="14" rx="2" fill="#1E293B" />
    <rect x="35" y="33" width="30" height="12" rx="2" fill="#94A3B8" />
    {/* Piercing Blue Eyes */}
    <ellipse cx="40" cy="52" rx="3.5" ry="2.5" fill="#0284C7" />
    <circle cx="41" cy="51" r="1" fill="#FFFFFF" />
    <ellipse cx="60" cy="52" rx="3.5" ry="2.5" fill="#0284C7" />
    <circle cx="61" cy="51" r="1" fill="#FFFFFF" />
    {/* Calm Confident Smile */}
    <path d="M44 70 Q 50 74, 56 70" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" fill="none" />
  </svg>
);

// Itachi Uchiha Avatar
export const ItachiAvatar: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Jet Black Hair with Center Parting */}
    <polygon points="50,12 36,22 26,18 24,32 14,34 20,50 14,56 22,70 32,80 68,80 78,70 86,56 80,50 86,34 76,32 74,18 64,22" fill="#020617" stroke="#0F172A" strokeWidth="1.5" />
    {/* Face Base */}
    <path d="M30 42 Q 50 40, 70 42 Q 72 65, 50 82 Q 28 65, 30 42 Z" fill="#FDE68A" opacity="0.85" />
    {/* Forehead Protector with Slit */}
    <rect x="28" y="34" width="44" height="14" rx="2" fill="#0F172A" />
    <rect x="35" y="35" width="30" height="12" rx="2" fill="#94A3B8" />
    <line x1="38" y1="41" x2="62" y2="41" stroke="#DC2626" strokeWidth="1.5" />
    {/* Signature Stress / Tear Trough Lines */}
    <line x1="37" y1="56" x2="44" y2="68" stroke="#475569" strokeWidth="1.2" strokeLinecap="round" />
    <line x1="63" y1="56" x2="56" y2="68" stroke="#475569" strokeWidth="1.2" strokeLinecap="round" />
    {/* Sharingan Eyes */}
    <ellipse cx="40" cy="53" rx="4" ry="2.5" fill="#EF4444" />
    <circle cx="40" cy="53" r="1.2" fill="#000000" />
    <ellipse cx="60" cy="53" rx="4" ry="2.5" fill="#EF4444" />
    <circle cx="60" cy="53" r="1.2" fill="#000000" />
    {/* Serene Expression */}
    <path d="M46 72 Q 50 72, 54 72" stroke="#334155" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export interface ShinobiCompanion {
  id: string;
  name: string;
  japanese: string;
  title: string;
  role: string;
  element: string;
  quote: string;
  accentColor: string;
  badgeBg: string;
  avatarComponent: React.FC<{ className?: string }>;
}

export const SHINOBI_CHARACTERS: ShinobiCompanion[] = [
  {
    id: "naruto",
    name: "Naruto Uzumaki",
    japanese: "うずまきナルト",
    title: "Seventh Hokage & Sage of Six Paths",
    role: "Unstoppable Drive & Core Engine",
    element: "Wind Style & Nine-Tails Chakra",
    quote: "I never go back on my word, and I never give up—that is my ninja way!",
    accentColor: "#FF7A00",
    badgeBg: "from-amber-500/20 to-orange-600/20 border-chakra-orange/50",
    avatarComponent: NarutoAvatar,
  },
  {
    id: "sasuke",
    name: "Sasuke Uchiha",
    japanese: "うちはサスケ",
    title: "Shadow Hokage & Sharingan Prodigy",
    role: "Surgical Code Analysis & Zero Latency",
    element: "Lightning & Flame Release",
    quote: "My eyes see through all complexity. I build with absolute precision.",
    accentColor: "#8B5CF6",
    badgeBg: "from-violet-500/20 to-blue-600/20 border-violet-500/50",
    avatarComponent: SasukeAvatar,
  },
  {
    id: "kakashi",
    name: "Kakashi Hatake",
    japanese: "はたけカカシ",
    title: "The Copy Ninja & Sixth Hokage",
    role: "Architectural Strategy & Systems Mastery",
    element: "Lightning Cutter (Raikiri)",
    quote: "In the ninja world, those who break the rules are scum, but those who abandon code quality are worse than scum.",
    accentColor: "#00F2FE",
    badgeBg: "from-cyan-500/20 to-blue-600/20 border-cyan-400/50",
    avatarComponent: KakashiAvatar,
  },
  {
    id: "minato",
    name: "Minato Namikaze",
    japanese: "波風ミナト",
    title: "The Yellow Flash & Fourth Hokage",
    role: "High-Frequency Speed & Low-Latency Engines",
    element: "Flying Raijin Space-Time Ninjutsu",
    quote: "Speed without precision is meaningless. True optimization arrives in an instant.",
    accentColor: "#F59E0B",
    badgeBg: "from-amber-400/20 to-yellow-500/20 border-amber-400/50",
    avatarComponent: MinatoAvatar,
  },
  {
    id: "itachi",
    name: "Itachi Uchiha",
    japanese: "うちはイタチ",
    title: "Guardian of the Shadows",
    role: "Defensive Security & Incident Response",
    element: "Tsukuyomi & Fire Release",
    quote: "True strength is not measured by power alone, but by wisdom in defense.",
    accentColor: "#EF4444",
    badgeBg: "from-red-500/20 to-rose-600/20 border-red-500/50",
    avatarComponent: ItachiAvatar,
  },
];
