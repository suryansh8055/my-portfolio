import React from "react";

// Tactical Doomsday Hex Emblem
export const DoomHexIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg
    className={className}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <polygon
      points="50,6 90,28 90,72 50,94 10,72 10,28"
      stroke="currentColor"
      strokeWidth="5"
      strokeLinejoin="miter"
    />
    <polygon
      points="50,24 72,37 72,63 50,76 28,63 28,37"
      stroke="currentColor"
      strokeWidth="3"
      opacity="0.7"
    />
    <circle cx="50" cy="50" r="8" fill="currentColor" />
  </svg>
);

// HUD Crosshair Rail Node (Inspired by Hacknovate 8.0 viewport rail)
export const HudCrosshairIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-12" }) => (
  <svg
    viewBox="0 0 26 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <line x1="13" y1="2" x2="13" y2="62" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <line x1="2" y1="32" x2="24" y2="32" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M 6 22 L 6 42 M 20 22 L 20 42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <polygon points="13,26 18,32 13,38 8,32" stroke="currentColor" strokeWidth="1.2" fill="#050505" />
    <circle cx="13" cy="32" r="2" fill="currentColor" />
    <circle cx="13" cy="6" r="1.5" fill="currentColor" />
    <circle cx="13" cy="58" r="1.5" fill="currentColor" />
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
