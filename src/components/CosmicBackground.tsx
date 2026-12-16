import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { doomsdayAudio, type DoomsdayAssetManifest } from "../utils/doomsdayAudio";

interface MistCloud {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
}

interface Ember {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
  phase: number;
}

interface EnergyArc {
  points: { x: number; y: number }[];
  alpha: number;
  decay: number;
}

export const CosmicBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseNormRef = useRef({ x: 0, y: 0 });
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  // Safely check audio asset manifest once on mount
  useEffect(() => {
    let active = true;
    fetch("./doomsday-manifest.json")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: DoomsdayAssetManifest | null) => {
        if (!active || !data) return;
        doomsdayAudio.setHasCustomMp3(Boolean(data.audio));
      })
      .catch(() => {
        // Silent synth drone fallback always active
      });
    return () => {
      active = false;
    };
  }, []);

  // Mouse-movement parallax reactivity
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const nx = e.clientX / Math.max(window.innerWidth, 1) - 0.5;
      const ny = e.clientY / Math.max(window.innerHeight, 1) - 0.5;
      mouseNormRef.current = { x: nx, y: ny };
      setParallax({ x: nx * -26, y: ny * -20 });
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  // Original 60fps HTML5 Canvas VFX:
  // Layer 1: Volumetric Emerald Mist/Smoke
  // Layer 3: Floating Glowing Green Embers + Edge Lightning/Energy Arcs
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext("2d");
    } catch {
      return;
    }
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Pre-render glowing emerald sprite for smooth 60fps ember rendering
    const emberSprite = document.createElement("canvas");
    emberSprite.width = 48;
    emberSprite.height = 48;
    const eCtx = emberSprite.getContext("2d");
    if (eCtx) {
      const g = eCtx.createRadialGradient(24, 24, 0, 24, 24, 24);
      g.addColorStop(0, "rgba(0, 255, 102, 1)");
      g.addColorStop(0.25, "rgba(16, 185, 129, 0.55)");
      g.addColorStop(0.6, "rgba(0, 223, 129, 0.12)");
      g.addColorStop(1, "rgba(3, 5, 4, 0)");
      eCtx.fillStyle = g;
      eCtx.fillRect(0, 0, 48, 48);
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let clouds: MistCloud[] = [];
    let embers: Ember[] = [];
    const arcs: EnergyArc[] = [];
    let frame = 0;
    let nextArcAt = 100;
    let rafId = 0;

    const initEntities = () => {
      clouds = Array.from({ length: 8 }).map((_, i) => ({
        x: (width / 7) * i + Math.random() * 140,
        y: height * (0.15 + Math.random() * 0.72),
        r: 240 + Math.random() * 200,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.16,
        alpha: 0.05 + Math.random() * 0.045,
        phase: Math.random() * Math.PI * 2,
      }));

      const emberCount = width < 768 ? 36 : 68;
      embers = Array.from({ length: emberCount }).map(() => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.0 + Math.random() * 2.2,
        vy: 0.35 + Math.random() * 0.8,
        vx: (Math.random() - 0.5) * 0.25,
        alpha: 0.35 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const spawnEdgeArc = () => {
      const fromLeft = Math.random() < 0.5;
      const startX = fromLeft ? Math.random() * (width * 0.22) : width - Math.random() * (width * 0.22);
      const startY = Math.random() * (height * 0.65);
      const points: { x: number; y: number }[] = [{ x: startX, y: startY }];
      let cx = startX;
      let cy = startY;
      const segs = 6 + Math.floor(Math.random() * 5);
      for (let i = 0; i < segs; i++) {
        cx += (fromLeft ? 1 : -1) * (12 + Math.random() * 35) + (Math.random() - 0.5) * 50;
        cy += (Math.random() - 0.3) * 65;
        points.push({ x: cx, y: cy });
      }
      arcs.push({
        points,
        alpha: 0.45,
        decay: 0.02 + Math.random() * 0.015,
      });
    };

    const drawFrame = () => {
      if (!ctx) return;
      try {
        ctx.clearRect(0, 0, width, height);
        const mx = mouseNormRef.current.x;
        const my = mouseNormRef.current.y;

        ctx.save();
        ctx.globalCompositeOperation = "screen";

        // Layer 1: Volumetric drifting emerald mist
        for (const c of clouds) {
          c.phase += 0.006;
          c.x += c.vx + Math.sin(c.phase) * 0.22;
          c.y += c.vy + Math.cos(c.phase * 0.7) * 0.14;

          if (c.x < -c.r) c.x = width + c.r;
          if (c.x > width + c.r) c.x = -c.r;
          if (c.y < -c.r) c.y = height + c.r;
          if (c.y > height + c.r) c.y = -c.r;

          const px = c.x + mx * -22;
          const py = c.y + my * -16;
          const grad = ctx.createRadialGradient(px, py, 0, px, py, c.r);
          grad.addColorStop(0, `rgba(0, 255, 102, ${c.alpha})`);
          grad.addColorStop(0.45, `rgba(16, 185, 129, ${c.alpha * 0.55})`);
          grad.addColorStop(1, "rgba(3, 5, 4, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(px, py, c.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Layer 3A: Floating glowing green embers & sparks
        for (const e of embers) {
          e.phase += 0.025;
          e.y -= e.vy;
          e.x += e.vx + Math.sin(e.phase) * 0.22;
          if (e.y < -20) {
            e.y = height + 20;
            e.x = Math.random() * width;
          }
          if (e.x < -20) e.x = width + 20;
          if (e.x > width + 20) e.x = -20;

          const ex = e.x + mx * -14;
          const ey = e.y + my * -12;
          const pulse = 0.6 + 0.4 * Math.sin(e.phase * 2.5);
          ctx.globalAlpha = e.alpha * pulse;
          const sz = e.r * 10;
          ctx.drawImage(emberSprite, ex - sz / 2, ey - sz / 2, sz, sz);
        }
        ctx.globalAlpha = 1;

        // Layer 3B: Occasional crackling emerald energy/lightning arcs along edges
        if (frame >= nextArcAt) {
          spawnEdgeArc();
          nextArcAt = frame + 140 + Math.floor(Math.random() * 190);
        }

        for (let i = arcs.length - 1; i >= 0; i--) {
          const arc = arcs[i];
          ctx.strokeStyle = `rgba(0, 255, 102, ${arc.alpha})`;
          ctx.lineWidth = 1.4;
          ctx.shadowBlur = 14;
          ctx.shadowColor = "rgba(0, 255, 102, 0.85)";
          ctx.beginPath();
          arc.points.forEach((pt, idx) => {
            if (idx === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          });
          ctx.stroke();

          arc.alpha -= arc.decay;
          if (arc.alpha <= 0) arcs.splice(i, 1);
        }
        ctx.shadowBlur = 0;
        ctx.restore();
      } catch {
        // Never allow canvas draw exception to propagate
      }
    };

    const tick = () => {
      frame++;
      drawFrame();
      rafId = window.requestAnimationFrame(tick);
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
      initEntities();
      if (reducedMotion) drawFrame();
    };

    const handleVisibility = () => {
      window.cancelAnimationFrame(rafId);
      if (!document.hidden && !reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibility);

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#030504]"
    >
      {/* Layer 2: Interactive Doctor Doom Mystic Runes & Latverian Sorcery Mandala (Parallax) */}
      <div
        className="absolute inset-0 flex items-center justify-center transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
        }}
      >
        {/* Outer Slow-Rotating Latverian Mystic Mandala */}
        <motion.svg
          viewBox="0 0 900 900"
          animate={{ rotate: 360 }}
          transition={{ duration: 160, repeat: Infinity, ease: "linear" }}
          className="w-[1050px] max-w-none h-[1050px] opacity-[0.14] text-[#00ff66]"
        >
          <circle cx="450" cy="450" r="420" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="8 16" />
          <circle cx="450" cy="450" r="365" fill="none" stroke="#10b981" strokeWidth="1.2" strokeDasharray="28 12" />
          <polygon
            points="450,55 792,252 792,648 450,845 108,648 108,252"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <polygon
            points="450,85 766,633 134,633"
            fill="none"
            stroke="#2dd4bf"
            strokeWidth="0.9"
            opacity="0.7"
          />
          <polygon
            points="450,815 766,267 134,267"
            fill="none"
            stroke="#2dd4bf"
            strokeWidth="0.9"
            opacity="0.7"
          />
        </motion.svg>

        {/* Inner Counter-Rotating Rune Ring */}
        <motion.svg
          viewBox="0 0 600 600"
          animate={{ rotate: -360 }}
          transition={{ duration: 95, repeat: Infinity, ease: "linear" }}
          className="absolute w-[620px] max-w-none h-[620px] opacity-[0.16] text-[#00df81]"
        >
          <circle cx="300" cy="300" r="245" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 10" />
          <circle cx="300" cy="300" r="195" fill="none" stroke="#00ff66" strokeWidth="0.8" strokeDasharray="2 14" />
          <rect x="130" y="130" width="340" height="340" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.6" />
          <rect
            x="130"
            y="130"
            width="340"
            height="340"
            transform="rotate(45 300 300)"
            fill="none"
            stroke="#00ff66"
            strokeWidth="0.8"
            opacity="0.6"
          />
        </motion.svg>
      </div>

      {/* Subtle Stark/Latverian Geometric Mesh Overlay */}
      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundSize: "54px 54px",
          backgroundImage:
            "linear-gradient(to right, rgba(0, 255, 102, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(16, 185, 129, 0.05) 1px, transparent 1px)",
        }}
      />

      {/* Layer 1 & Layer 3: 60fps Canvas Mist, Glowing Embers & Energy Arcs */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Subtle Scanline Texture + Dark Obsidian Vignette */}
      <div className="absolute inset-0 hud-scanlines opacity-35" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_32%,rgba(2,3,3,0.92)_100%)]" />
    </div>
  );
};
