import React from "react";
import { LeafVillageIcon } from "./Icons";

// 1. Reusable Authentic Hanko Cinnabar Seal Stamp (印鑑 / 朱肉印)
export const HankoStamp: React.FC<{
  kanji?: string;
  subtext?: string;
  variant?: "square" | "circle";
  size?: "sm" | "md" | "lg";
  className?: string;
}> = ({
  kanji = "忍",
  subtext,
  variant = "square",
  size = "md",
  className = "",
}) => {
  const sizeClasses = {
    sm: "w-7 h-7 text-xs",
    md: "w-9 h-9 text-sm",
    lg: "w-12 h-12 text-lg",
  }[size];

  const shapeClasses = variant === "circle" ? "rounded-full" : "rounded-sm";

  return (
    <div
      className={`inline-flex flex-col items-center justify-center border-2 border-hanko text-hanko select-none relative font-calligraphy shadow-[0_0_8px_rgba(185,46,21,0.25)] bg-[#FAF1E3]/80 backdrop-blur-xs transition-transform hover:rotate-0 rotate-[-2deg] ${sizeClasses} ${shapeClasses} ${className}`}
      style={{
        textShadow: "0 0 1px rgba(185, 46, 21, 0.4)",
      }}
    >
      <span className="font-extrabold leading-none">{kanji}</span>
      {subtext && <span className="text-[7px] font-mono tracking-tighter opacity-80 mt-0.5">{subtext}</span>}
      {/* Distressed ink edge micro-artifacts */}
      <span className="absolute -top-0.5 -right-0.5 w-1 h-1 bg-hanko rounded-full opacity-60" />
      <span className="absolute -bottom-0.5 -left-0.5 w-0.8 h-0.8 bg-hanko rounded-full opacity-50" />
    </div>
  );
};

// 2. Rustic Wooden Plaque (木札 / 絵馬 Ema / Fuda)
export const WoodenPlaque: React.FC<{
  children: React.ReactNode;
  variant?: "dark" | "light";
  withCord?: boolean;
  className?: string;
  onClick?: () => void;
}> = ({
  children,
  variant = "dark",
  withCord = true,
  className = "",
  onClick,
}) => {
  const isDark = variant === "dark";
  return (
    <div
      onClick={onClick}
      className={`relative inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg select-none transition-all duration-200 ${
        isDark ? "wooden-plaque hover:brightness-110" : "wooden-plaque-light hover:brightness-105"
      } ${className}`}
    >
      {/* Top Rope Hole and Red Braided Cord */}
      {withCord && (
        <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none">
          {/* Braided Red Knot */}
          <div className="w-1.5 h-1.5 rounded-full bg-hanko shadow-xs" />
          <div className="w-0.5 h-2 bg-gradient-to-b from-hanko to-amber-700" />
        </div>
      )}
      {children}
    </div>
  );
};

// 3. Ancient Unrolled Makimono Scroll Container (巻物)
export const ScrollContainer: React.FC<{
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  kanjiTitle?: string;
  hankoText?: string;
  className?: string;
  contentClassName?: string;
  dark?: boolean;
}> = ({
  children,
  title,
  subtitle,
  kanjiTitle,
  hankoText = "秘",
  className = "",
  contentClassName = "",
  dark = false,
}) => {
  return (
    <div className={`relative my-6 ${className}`}>
      {/* Top Wooden Roller Spindle (Cylindrical Wood with Brass Caps) */}
      <div className="relative z-20 flex items-center justify-between -mb-2 px-2">
        {/* Left Brass Finial Cap */}
        <div className="w-4 sm:w-6 h-5 sm:h-7 rounded-l-md scroll-brass-cap flex items-center justify-center shadow-md">
          <div className="w-1.5 sm:w-2 h-full bg-amber-200/40 rounded-l" />
        </div>

        {/* Main Cedar Wood Spindle Body */}
        <div className="flex-1 h-4 sm:h-5 scroll-wood-roller rounded-xs mx-0.5 relative flex items-center justify-center overflow-hidden">
          {/* Decorative Red Braided Cord running along roller */}
          <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-hanko/70 to-transparent" />
          <div className="absolute right-8 top-0 bottom-0 w-2 bg-hanko/80 transform rotate-12" />
          <div className="absolute left-8 top-0 bottom-0 w-2 bg-hanko/80 transform -rotate-12" />
        </div>

        {/* Right Brass Finial Cap */}
        <div className="w-4 sm:w-6 h-5 sm:h-7 rounded-r-md scroll-brass-cap flex items-center justify-center shadow-md">
          <div className="w-1.5 sm:w-2 h-full bg-amber-200/40 rounded-r" />
        </div>
      </div>

      {/* Main Washi Parchment Body */}
      <div
        className={`relative z-10 px-5 sm:px-8 py-7 sm:py-9 rounded-md transition-all ${
          dark ? "washi-parchment-dark" : "washi-parchment"
        } ${contentClassName}`}
      >
        {/* Decorative Leaf & Rope Tie at Corner */}
        <div className="absolute -top-3.5 right-6 z-30 flex items-center gap-1 bg-[#F5ECD7] px-2 py-0.5 rounded-full border border-wood-light/50 shadow-sm">
          <LeafVillageIcon className="w-3.5 h-3.5 text-konoha-moss" />
          <span className="text-[10px] font-calligraphy text-ink-charcoal font-bold tracking-wider">木ノ葉隠れ</span>
        </div>

        {/* Optional Header Banner inside the Scroll */}
        {(title || kanjiTitle) && (
          <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-wood-light/30">
            <div>
              {kanjiTitle && (
                <div className="text-xs font-calligraphy font-bold text-hanko tracking-widest mb-1 flex items-center gap-1.5">
                  <span>{kanjiTitle}</span>
                  <span className="text-wood-light opacity-50">·</span>
                  <span className="text-[10px] font-mono text-ink-wash">巻ノ一</span>
                </div>
              )}
              {title && (
                <h3 className={`text-xl sm:text-2xl font-bold font-serif tracking-tight ${dark ? "text-parchment" : "text-ink-deep"}`}>
                  {title}
                </h3>
              )}
              {subtitle && (
                <p className={`text-xs sm:text-sm font-serif mt-1 ${dark ? "text-parchment-300" : "text-ink-wash"}`}>
                  {subtitle}
                </p>
              )}
            </div>

            {hankoText && (
              <HankoStamp kanji={hankoText} size="md" variant="square" className="shrink-0" />
            )}
          </div>
        )}

        {/* Scroll Content */}
        {children}
      </div>

      {/* Bottom Wooden Roller Spindle */}
      <div className="relative z-20 flex items-center justify-between -mt-2 px-2">
        {/* Left Brass Finial Cap */}
        <div className="w-4 sm:w-6 h-5 sm:h-7 rounded-l-md scroll-brass-cap flex items-center justify-center shadow-md">
          <div className="w-1.5 sm:w-2 h-full bg-amber-200/40 rounded-l" />
        </div>

        {/* Main Cedar Wood Spindle Body */}
        <div className="flex-1 h-4 sm:h-5 scroll-wood-roller rounded-xs mx-0.5 relative flex items-center justify-center overflow-hidden">
          <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-hanko/70 to-transparent" />
        </div>

        {/* Right Brass Finial Cap */}
        <div className="w-4 sm:w-6 h-5 sm:h-7 rounded-r-md scroll-brass-cap flex items-center justify-center shadow-md">
          <div className="w-1.5 sm:w-2 h-full bg-amber-200/40 rounded-r" />
        </div>
      </div>
    </div>
  );
};
