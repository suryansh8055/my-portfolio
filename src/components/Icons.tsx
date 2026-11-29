import React from "react";

// Leaf Village (Konohagakure) Symbol
export const LeafVillageIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg
    className={className}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Konoha Leaf Spiral */}
    <path
      d="M50 15 C68 15 82 28 85 45 C87 56 82 68 72 75 C62 82 48 85 38 80 C28 75 20 64 22 52 C24 38 35 28 48 28 C60 28 68 37 68 48 C68 58 58 64 50 63 C44 62 40 57 42 50 C44 43 51 40 55 43"
      stroke="currentColor"
      strokeWidth="7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Konoha Triangle Arrow */}
    <path
      d="M20 52 L5 56 L15 40 Z"
      fill="currentColor"
    />
  </svg>
);

// Uzumaki Spiral Crest
export const UzumakiSpiralIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg
    className={className}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M50 20 A 30 30 0 0 1 80 50 A 25 25 0 0 1 55 75 A 20 20 0 0 1 35 55 A 15 15 0 0 1 50 40 A 10 10 0 0 1 60 50"
      stroke="currentColor"
      strokeWidth="8"
      strokeLinecap="round"
    />
    <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="4" strokeDasharray="4 6" opacity="0.4" />
  </svg>
);

// Sharingan 3-Tomoe Emblem
export const SharinganIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg
    className={className}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="4" />
    <circle cx="50" cy="50" r="28" stroke="currentColor" strokeWidth="3" opacity="0.6" />
    <circle cx="50" cy="50" r="10" fill="currentColor" />
    {/* Tomoe 1 (Top) */}
    <path d="M50 22 C53 22 56 25 55 28 C54 31 49 34 46 32 C43 30 44 26 47 23 C48 22 49 22 50 22 Z" fill="currentColor" />
    {/* Tomoe 2 (Bottom Right) */}
    <path d="M72 65 C74 67 74 71 71 73 C68 75 63 73 62 69 C61 65 64 63 68 63 C70 63 71 64 72 65 Z" fill="currentColor" />
    {/* Tomoe 3 (Bottom Left) */}
    <path d="M28 65 C26 67 26 71 29 73 C32 75 37 73 38 69 C39 65 36 63 32 63 C30 63 29 64 28 65 Z" fill="currentColor" />
  </svg>
);

// Kunai Dagger Icon
export const KunaiIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 2L8 8L11 9L7 17L11 17L10 20" />
    <circle cx="12" cy="22" r="1.5" />
    <path d="M12 2L16 8L13 9L17 17L13 17L14 20" />
  </svg>
);

// Shinobi Scroll Icon
export const NinjaScrollIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M7 4V20" />
    <path d="M17 4V20" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

// Chakra Flame Icon
export const ChakraFlameIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
  </svg>
);

// Professional Social Icons
export const GithubIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

export const LinkedinIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.65 1.65 0 0 0 0-3.3 1.66 1.66 0 0 0 0 3.3m1.39 9.74v-8.37H5.07v8.37h2.78z" />
  </svg>
);
