import React, { useEffect, useRef, useState } from "react";

export const TacticalCursor: React.FC = () => {
  const [enabled] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      const isTouch = "ontouchstart" in window && navigator.maxTouchPoints > 0 && !finePointer;
      return finePointer && !isTouch;
    } catch {
      return false;
    }
  });
  const reticleRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled || typeof window === "undefined") return;

    try {
      document.documentElement.classList.add("doom-custom-cursor");

      let targetX = window.innerWidth / 2;
      let targetY = window.innerHeight / 2;
      let trailX = targetX;
      let trailY = targetY;
      let isHoveringInteractive = false;
      let rafId = 0;

      const onMove = (e: MouseEvent) => {
        targetX = e.clientX;
        targetY = e.clientY;

        const targetEl = e.target as HTMLElement | null;
        isHoveringInteractive = Boolean(
          targetEl?.closest("a, button, input, textarea, [role='button'], [data-interactive='true']")
        );

        if (reticleRef.current) {
          const scale = isHoveringInteractive ? 1.32 : 1;
          reticleRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${scale})`;
        }
      };

      const renderTrail = () => {
        trailX += (targetX - trailX) * 0.14;
        trailY += (targetY - trailY) * 0.14;

        if (trailRef.current) {
          trailRef.current.style.transform = `translate3d(${trailX}px, ${trailY}px, 0) translate(-50%, -50%)`;
        }
        rafId = window.requestAnimationFrame(renderTrail);
      };

      window.addEventListener("mousemove", onMove, { passive: true });
      rafId = window.requestAnimationFrame(renderTrail);

      return () => {
        document.documentElement.classList.remove("doom-custom-cursor");
        window.removeEventListener("mousemove", onMove);
        window.cancelAnimationFrame(rafId);
      };
    } catch {
      document.documentElement.classList.remove("doom-custom-cursor");
    }
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Smooth Trailing Mystic Energy Glow */}
      <div
        ref={trailRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[90] pointer-events-none w-24 h-24 rounded-full opacity-55 mix-blend-screen"
        style={{
          background:
            "radial-gradient(circle, rgba(0, 255, 102, 0.25) 0%, rgba(16, 185, 129, 0.08) 45%, transparent 72%)",
        }}
      />

      {/* Precision Glowing Emerald HUD Reticle */}
      <div
        ref={reticleRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[95] pointer-events-none w-8 h-8 transition-transform duration-75 ease-out flex items-center justify-center"
      >
        {/* Outer Corner Brackets */}
        <svg viewBox="0 0 36 36" className="w-8 h-8 text-[#00ff66] drop-shadow-[0_0_8px_rgba(0,255,102,0.85)]">
          <path d="M9 3 L3 3 L3 9" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M27 3 L33 3 L33 9" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3 27 L3 33 L9 33" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M27 33 L33 33 L33 27" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="18" cy="18" r="2" fill="#00ff66" />
        </svg>
      </div>
    </>
  );
};
