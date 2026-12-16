import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%@&*+=<>";

interface DecryptTextProps {
  text: string;
  className?: string;
  delayMs?: number;
  speedMs?: number;
  triggerOnView?: boolean;
  as?: "span" | "h1" | "h2" | "h3" | "div" | "p";
}

export const DecryptText: React.FC<DecryptTextProps> = ({
  text,
  className = "",
  delayMs = 0,
  speedMs = 28,
  triggerOnView = true,
  as = "span",
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const shouldStart = triggerOnView ? isInView : true;

  const [display, setDisplay] = useState(text);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!shouldStart || hasAnimated) return;

    let frame = 0;
    let intervalId: number | null = null;
    const totalLength = text.length;

    const startTimeout = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        frame += 0.65;
        const resolvedCount = Math.floor(frame);

        const scrambled = text
          .split("")
          .map((char, idx) => {
            if (char === " " || char === "\n") return char;
            if (idx < resolvedCount) return char;
            if (idx > resolvedCount + 6) return char;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("");

        setDisplay(scrambled);

        if (resolvedCount >= totalLength) {
          if (intervalId) window.clearInterval(intervalId);
          setDisplay(text);
          setHasAnimated(true);
        }
      }, speedMs);
    }, delayMs);

    return () => {
      window.clearTimeout(startTimeout);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [shouldStart, hasAnimated, text, delayMs, speedMs]);

  const Component = motion[as];

  return (
    <Component
      ref={ref as React.Ref<never>}
      initial={{ opacity: 0, y: 10 }}
      animate={shouldStart ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`inline-block relative ${className}`}
    >
      {display}
    </Component>
  );
};

// Interactive 3D tilt wrapper for Doomsday HUD Cards
export const DoomTiltCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  onMouseEnter?: () => void;
}> = ({ children, className = "", onMouseEnter }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 6, ry: x * 6 });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onMouseEnter={onMouseEnter}
      style={{ perspective: 900 }}
      className={className}
    >
      <motion.div
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        className="h-full"
      >
        {children}
      </motion.div>
    </div>
  );
};
