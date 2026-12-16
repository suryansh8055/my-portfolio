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
  side: "stark" | "doom";
}

interface DualSpark {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
  phase: number;
  tone: "emerald" | "gold" | "crimson" | "cyan";
}

interface EnergyArc {
  points: { x: number; y: number }[];
  alpha: number;
  decay: number;
  color: string;
  glow: string;
}

function makeGlowSprite(inner: string, mid: string): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 48;
  c.height = 48;
  const ctx = c.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(24, 24, 0, 24, 24, 24);
    g.addColorStop(0, inner);
    g.addColorStop(0.28, mid);
    g.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 48, 48);
  }
  return c;
}

export const CosmicBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseNormRef = useRef({ x: 0, y: 0 });
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [hasWallpaper, setHasWallpaper] = useState(false);

  // Safely check audio and optional ironman-doom-bg.jpg wallpaper manifest
  useEffect(() => {
    let active = true;
    fetch("./doomsday-manifest.json")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: DoomsdayAssetManifest | null) => {
        if (!active || !data) return;
        doomsdayAudio.setHasCustomMp3(Boolean(data.audio));
        setHasWallpaper(Boolean(data.wallpaper));
      })
      .catch(() => {
        // Fallback atmosphere & synth audio always available
      });
    return () => {
      active = false;
    };
  }, []);

  // Mouse-movement parallax reactivity (clamped smoothly)
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const nx = e.clientX / Math.max(window.innerWidth, 1) - 0.5;
      const ny = e.clientY / Math.max(window.innerHeight, 1) - 0.5;
      mouseNormRef.current = { x: nx, y: ny };
      setParallax({ x: nx * -24, y: ny * -18 });
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  // 60fps Dual-Energy HTML5 Canvas VFX:
  // Left: Iron Man Stark-tech red/gold metallic sparks & subtle cyan HUD pulses
  // Right: Doctor Doom swirling emerald smoke, green embers & crackling energy arcs
  // Center Collision: Smooth blending across the midline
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

    const sprites = {
      emerald: makeGlowSprite("rgba(0, 255, 102, 1)", "rgba(16, 185, 129, 0.55)"),
      gold: makeGlowSprite("rgba(253, 224, 71, 1)", "rgba(245, 158, 11, 0.55)"),
      crimson: makeGlowSprite("rgba(248, 113, 113, 0.95)", "rgba(220, 38, 38, 0.52)"),
      cyan: makeGlowSprite("rgba(125, 211, 252, 0.95)", "rgba(56, 189, 248, 0.5)"),
    };

    let width = window.innerWidth;
    let height = window.innerHeight;
    let clouds: MistCloud[] = [];
    let sparks: DualSpark[] = [];
    const arcs: EnergyArc[] = [];
    let frame = 0;
    let nextArcAt = 95;
    let rafId = 0;

    const pickToneForX = (x: number): DualSpark["tone"] => {
      const ratio = x / Math.max(width, 1);
      // Soft probabilistic crossover zone between 36% and 64%
      const starkBias = Math.max(0, Math.min(1, (0.64 - ratio) / 0.28));
      if (Math.random() < starkBias) {
        const r = Math.random();
        if (r < 0.46) return "gold";
        if (r < 0.84) return "crimson";
        return "cyan";
      }
      return "emerald";
    };

    const initEntities = () => {
      clouds = [
        // Subtle left warm Iron Man atmospheric haze
        ...Array.from({ length: 3 }).map((_, i) => ({
          x: width * (0.1 + i * 0.13),
          y: height * (0.25 + Math.random() * 0.5),
          r: 230 + Math.random() * 160,
          vx: (Math.random() - 0.5) * 0.2,
          vy: (Math.random() - 0.5) * 0.14,
          alpha: 0.045 + Math.random() * 0.03,
          phase: Math.random() * Math.PI * 2,
          side: "stark" as const,
        })),
        // Swirling right Doctor Doom emerald mystic smoke
        ...Array.from({ length: 6 }).map((_, i) => ({
          x: width * (0.45 + i * 0.11),
          y: height * (0.15 + Math.random() * 0.7),
          r: 240 + Math.random() * 200,
          vx: (Math.random() - 0.5) * 0.26,
          vy: (Math.random() - 0.5) * 0.16,
          alpha: 0.055 + Math.random() * 0.04,
          phase: Math.random() * Math.PI * 2,
          side: "doom" as const,
        })),
      ];

      const sparkCount = width < 768 ? 40 : 74;
      sparks = Array.from({ length: sparkCount }).map(() => {
        const x = Math.random() * width;
        return {
          x,
          y: Math.random() * height,
          r: 1.0 + Math.random() * 2.1,
          vy: 0.35 + Math.random() * 0.78,
          vx: (Math.random() - 0.5) * 0.3,
          alpha: 0.38 + Math.random() * 0.58,
          phase: Math.random() * Math.PI * 2,
          tone: pickToneForX(x),
        };
      });
    };

    const spawnArc = () => {
      const isCenterCollision = Math.random() < 0.25;
      const isRightDoom = !isCenterCollision && Math.random() < 0.8;

      const startX = isCenterCollision
        ? width * (0.46 + Math.random() * 0.08)
        : isRightDoom
        ? width - Math.random() * (width * 0.24)
        : Math.random() * (width * 0.2);

      const startY = Math.random() * (height * 0.68);
      const points: { x: number; y: number }[] = [{ x: startX, y: startY }];
      let cx = startX;
      let cy = startY;
      const segs = 6 + Math.floor(Math.random() * 5);

      for (let i = 0; i < segs; i++) {
        cx += (isRightDoom ? -1 : 1) * (10 + Math.random() * 32) + (Math.random() - 0.5) * 46;
        cy += (Math.random() - 0.3) * 60;
        points.push({ x: cx, y: cy });
      }

      const starkSide = !isRightDoom && Math.random() < 0.5;
      arcs.push({
        points,
        alpha: 0.44,
        decay: 0.02 + Math.random() * 0.015,
        color: starkSide ? "rgba(56, 189, 248, " : "rgba(0, 255, 102, ",
        glow: starkSide ? "rgba(245, 158, 11, 0.8)" : "rgba(0, 255, 102, 0.85)",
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

        // Volumetric smoke clouds (Stark warm mist left + Doom emerald fog right)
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
          if (c.side === "stark") {
            grad.addColorStop(0, `rgba(220, 38, 38, ${c.alpha})`);
            grad.addColorStop(0.45, `rgba(245, 158, 11, ${c.alpha * 0.5})`);
            grad.addColorStop(1, "rgba(5, 7, 6, 0)");
          } else {
            grad.addColorStop(0, `rgba(0, 255, 102, ${c.alpha})`);
            grad.addColorStop(0.45, `rgba(16, 185, 129, ${c.alpha * 0.55})`);
            grad.addColorStop(1, "rgba(5, 7, 6, 0)");
          }
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(px, py, c.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Dual-tone sparks & embers
        for (const s of sparks) {
          s.phase += 0.025;
          s.y -= s.vy;
          s.x += s.vx + Math.sin(s.phase) * 0.24;
          if (s.y < -20) {
            s.y = height + 20;
            s.x = Math.random() * width;
            s.tone = pickToneForX(s.x);
          }
          if (s.x < -20) s.x = width + 20;
          if (s.x > width + 20) s.x = -20;

          const sx = s.x + mx * -14;
          const sy = s.y + my * -12;
          const pulse = 0.58 + 0.42 * Math.sin(s.phase * 2.4);
          ctx.globalAlpha = s.alpha * pulse;
          const sz = s.r * 10;
          ctx.drawImage(sprites[s.tone], sx - sz / 2, sy - sz / 2, sz, sz);
        }
        ctx.globalAlpha = 1;

        // Energy & lightning arcs (Doom green sorcery + rare Stark arc-discharge)
        if (frame >= nextArcAt) {
          spawnArc();
          nextArcAt = frame + 130 + Math.floor(Math.random() * 180);
        }

        for (let i = arcs.length - 1; i >= 0; i--) {
          const arc = arcs[i];
          ctx.strokeStyle = `${arc.color}${arc.alpha})`;
          ctx.lineWidth = 1.4;
          ctx.shadowBlur = 14;
          ctx.shadowColor = arc.glow;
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
        // Never allow canvas rendering failure to crash page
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
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#050706]"
    >
      {/* Dramatic Dual-Energy Split Atmosphere Fallback (Crimson/Gold Left -> Obsidian Center -> Emerald Right) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 75% at 14% 48%, rgba(153, 27, 27, 0.36) 0%, rgba(234, 179, 8, 0.14) 34%, transparent 72%), radial-gradient(ellipse 62% 75% at 86% 48%, rgba(0, 255, 102, 0.24) 0%, rgba(16, 185, 129, 0.15) 38%, transparent 74%), linear-gradient(100deg, #160707 0%, #050706 48%, #04120b 100%)",
        }}
      />

      {/* Optional High-Res Split Wallpaper (public/assets/ironman-doom-bg.jpg) with Parallax & Ken Burns Zoom */}
      {hasWallpaper && (
        <div
          className="absolute -inset-8 transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${parallax.x * 0.65}px, ${parallax.y * 0.65}px, 0)`,
          }}
        >
          <motion.img
            src="./assets/ironman-doom-bg.jpg"
            alt=""
            onError={() => setHasWallpaper(false)}
            animate={{ scale: [1.02, 1.09, 1.02] }}
            transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-full object-cover object-center opacity-70"
          />
        </div>
      )}

      {/* Dark Cinematic Vignette & Contrast Gradient Scrim (rgba(5, 7, 6, 0.72)) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(5, 7, 6, 0.76) 0%, rgba(5, 7, 6, 0.68) 45%, rgba(5, 7, 6, 0.84) 100%)",
        }}
      />

      {/* Center Clash Seam Halo (Stark Cyan/Gold colliding with Doom Emerald) */}
      <div
        className="hidden md:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-[260px] opacity-30 blur-[70px]"
        style={{
          background:
            "linear-gradient(90deg, rgba(245, 158, 11, 0.35) 0%, rgba(56, 189, 248, 0.25) 45%, rgba(0, 255, 102, 0.38) 100%)",
        }}
      />

      {/* DUAL-SIDE INTERACTIVE PARALLAX VECTOR HUD + SORCERY RINGS */}
      <div
        className="absolute inset-0 transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
        }}
      >
        {/* LEFT SIDE: Iron Man Stark-Tech Arc Reactor Pulse Rings & Targeting Lines */}
        <div className="absolute -left-28 sm:-left-16 top-1/2 -translate-y-1/2 w-[360px] h-[360px] sm:w-[480px] sm:h-[480px] flex items-center justify-center opacity-35 sm:opacity-45">
          {/* Outer Stark HUD Targeting Ring */}
          <motion.svg
            viewBox="0 0 400 400"
            animate={{ rotate: 360 }}
            transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
            className="w-full h-full text-[#38bdf8]"
          >
            <circle
              cx="200"
              cy="200"
              r="182"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="16 10 4 10"
              opacity="0.45"
            />
            <circle
              cx="200"
              cy="200"
              r="146"
              fill="none"
              stroke="#f59e0b"
              strokeWidth="1"
              strokeDasharray="24 14"
              opacity="0.35"
            />
            {/* HUD Crosshair Ticks */}
            <line x1="200" y1="8" x2="200" y2="28" stroke="#38bdf8" strokeWidth="1.5" />
            <line x1="200" y1="372" x2="200" y2="392" stroke="#38bdf8" strokeWidth="1.5" />
            <line x1="8" y1="200" x2="28" y2="200" stroke="#ef4444" strokeWidth="1.5" />
            <line x1="372" y1="200" x2="392" y2="200" stroke="#ef4444" strokeWidth="1.5" />
          </motion.svg>

          {/* Pulsing Arc Reactor Core */}
          <motion.svg
            viewBox="0 0 220 220"
            animate={{ scale: [0.96, 1.05, 0.96], opacity: [0.5, 0.85, 0.5] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-[52%] h-[52%]"
          >
            <polygon
              points="110,185 38,62 182,62"
              fill="none"
              stroke="#7dd3fc"
              strokeWidth="1.6"
              opacity="0.7"
            />
            <circle cx="110" cy="108" r="56" fill="none" stroke="#38bdf8" strokeWidth="2.2" />
            <circle cx="110" cy="108" r="24" fill="rgba(56, 189, 248, 0.16)" stroke="#7dd3fc" strokeWidth="1.4" />
          </motion.svg>
        </div>

        {/* RIGHT SIDE: Doctor Doom Latverian Mystic Sorcery Mandala */}
        <div className="absolute -right-28 sm:-right-16 top-1/2 -translate-y-1/2 w-[380px] h-[380px] sm:w-[520px] sm:h-[520px] flex items-center justify-center opacity-35 sm:opacity-45">
          <motion.svg
            viewBox="0 0 600 600"
            animate={{ rotate: -360 }}
            transition={{ duration: 110, repeat: Infinity, ease: "linear" }}
            className="w-full h-full text-[#00ff66]"
          >
            <circle cx="300" cy="300" r="275" fill="none" stroke="currentColor" strokeWidth="1.1" strokeDasharray="8 14" opacity="0.55" />
            <circle cx="300" cy="300" r="230" fill="none" stroke="#10b981" strokeWidth="1.2" strokeDasharray="28 10" opacity="0.5" />
            <polygon
              points="300,32 532,166 532,434 300,568 68,434 68,166"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              opacity="0.6"
            />
            <rect
              x="140"
              y="140"
              width="320"
              height="320"
              transform="rotate(45 300 300)"
              fill="none"
              stroke="#2dd4bf"
              strokeWidth="1"
              opacity="0.45"
            />
          </motion.svg>
        </div>
      </div>

      {/* Subtle Tactical Grid Overlay */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundSize: "54px 54px",
          backgroundImage:
            "linear-gradient(to right, rgba(16, 185, 129, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.04) 1px, transparent 1px)",
        }}
      />

      {/* 60fps Dual-Energy Canvas VFX Layer */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Scanlines & Outer Dark Edge Vignette */}
      <div className="absolute inset-0 hud-scanlines opacity-30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_34%,rgba(3,4,4,0.88)_100%)]" />
    </div>
  );
};
