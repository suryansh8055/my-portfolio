import React, { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import confetti from "canvas-confetti";
import type { Project } from "../data/resumeData";

interface ToastInfo {
  id: string;
  message: string;
  type?: 'success' | 'info' | 'cyan' | 'chakra';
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
  showToast: (message: string, type?: 'success' | 'info' | 'cyan' | 'chakra') => void;
  removeToast: (id: string) => void;
  triggerChakraConfetti: () => void;
}

const ZeroGravityContext = createContext<ZeroGravityContextType | undefined>(undefined);

export const ZeroGravityProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isZeroG, setIsZeroG] = useState(false);
  const [isCmdKOpen, setIsCmdKOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [toasts, setToasts] = useState<ToastInfo[]>([]);

  const showToast = (message: string, type: 'success' | 'info' | 'cyan' | 'chakra' = 'chakra') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const triggerChakraConfetti = () => {
    confetti({
      particleCount: 85,
      spread: 70,
      origin: { y: 0.8 },
      colors: ['#FF7A00', '#FF4500', '#00F2FE', '#10B981', '#FBBF24', '#EF4444']
    });
  };

  const toggleZeroG = () => {
    setIsZeroG((prev) => {
      const next = !prev;
      if (next) {
        showToast("🔥 Sage Chakra Activated! Jutsu badges & scrolls are now throwable!", "chakra");
        triggerChakraConfetti();
      } else {
        showToast("🍃 Normal Chakra Restored. Sealing formula stabilized.", "info");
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
        triggerChakraConfetti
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
