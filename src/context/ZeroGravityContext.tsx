import React, { createContext, useContext, useRef, useState } from "react";
import type { ReactNode } from "react";
import confetti from "canvas-confetti";
import type { Project } from "../data/resumeData";
import { doomsdayAudio } from "../utils/doomsdayAudio";

interface ToastInfo {
  id: string;
  message: string;
  type?: 'success' | 'info';
}

interface ZeroGravityContextType {
  isZeroG: boolean;
  toggleZeroG: () => void;
  isCmdKOpen: boolean;
  setIsCmdKOpen: (open: boolean) => void;
  isResumeOpen: boolean;
  setIsResumeOpen: (open: boolean) => void;
  selectedProject: Project | null;
  setSelectedProject: (project: Project | null) => void;
  toasts: ToastInfo[];
  showToast: (message: string, type?: 'success' | 'info') => void;
  removeToast: (id: string) => void;
  triggerDoomBurst: () => void;
}

const ZeroGravityContext = createContext<ZeroGravityContextType | undefined>(undefined);

export const ZeroGravityProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isZeroG, setIsZeroG] = useState(false);
  const [isCmdKOpen, setIsCmdKOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [toasts, setToasts] = useState<ToastInfo[]>([]);
  const toastCounterRef = useRef(0);

  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    toastCounterRef.current += 1;
    const id = `toast-${toastCounterRef.current}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const triggerDoomBurst = () => {
    confetti({
      particleCount: 75,
      spread: 70,
      origin: { y: 0.82 },
      colors: ['#00ff66', '#00df81', '#10b981', '#e5e7eb', '#064e3b']
    });
  };

  const toggleZeroG = () => {
    doomsdayAudio.playClick();
    setIsZeroG((prev) => {
      const next = !prev;
      if (next) {
        showToast("ZERO-G OVERRIDE ENGAGED // Kinetic skill cards unlocked.", "success");
        triggerDoomBurst();
        doomsdayAudio.playPowerUp();
      } else {
        showToast("GRAVITY LOCK RESTORED // Tactical HUD matrix stabilized.", "info");
      }
      return next;
    });
  };

  return (
    <ZeroGravityContext.Provider
      value={{
        isZeroG,
        toggleZeroG,
        isCmdKOpen,
        setIsCmdKOpen,
        isResumeOpen,
        setIsResumeOpen,
        selectedProject,
        setSelectedProject,
        toasts,
        showToast,
        removeToast,
        triggerDoomBurst
      }}
    >
      {children}
    </ZeroGravityContext.Provider>
  );
};

export const useZeroGravity = () => {
  const context = useContext(ZeroGravityContext);
  if (!context) {
    throw new Error("useZeroGravity must be used within a ZeroGravityProvider");
  }
  return context;
};
