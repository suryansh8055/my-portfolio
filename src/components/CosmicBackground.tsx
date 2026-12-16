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
  const [parallax, setParallax] = useState({ x: 0, y: 0, rx: 0, ry: 0 });
  // Default true when file is present, safely falls back if error or manifest says false
  const [hasWallpaper, setHasWallpaper] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("./doomsday-manifest.json")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: DoomsdayAssetManifest | null) => {
        if (!active || !data) return;
        doomsdayAudio.setHasCustomMp3(Boolean(data.audio));
        if (typeof data.wallpaper === "boolean") {
          setHasWallpaper(data.wallpaper);
        }
      })
      .catch(() => {
        // Fallback atmosphere & synth audio remain active
      });
    return () => {
      active = false;
    };
  }, []);

  // Smooth 3D mouse-parallax tracking across depth layers
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const nx = e.clientX / Math.max(window.innerWidth, 1) - 0.5;
      const ny = e.clientY / Math.max(window.innerHeight, 1) - 0.5;
      mouseNormRef.current = { x: nx, y: ny };
      setParallax({
        x: nx * -28,
        y: ny * -22,
        rx: -ny * 3.2,
        ry: nx * 3.2,
      });
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  // 60fps Dual-Energy Marvel VFX Canvas:
  // - IRON MAN SIDE (Left / Top-Left): Molten red/gold sparks + cyan Stark Arc wisps & streaks
  // - DOCTOR DOOM SIDE (Right / Bottom-Right): Swirling emerald mystic smoke, green embers & crackling lightning arcs
  // - DYNAMIC COLLISION: Blended spark & lightning crossover zone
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
      emerald: makeGlowSprite("rgba(0, 255, 102, 1)", "rgba(16, 185, 129, 0.58)"),
      gold: makeGlowSprite("rgba(253, 224, 71, 1)", "rgba(245, 158, 11, 0.58)"),
      crimson: makeGlowSprite("rgba(248, 113, 113, 0.96)", "rgba(220, 38, 38, 0.54)"),
      cyan: makeGlowSprite("rgba(125, 211, 252, 0.96)", "rgba(56, 189, 248, 0.52)"),
    };

    let width = window.innerWidth;
    let height = window.innerHeight;
    let clouds: MistCloud[] = [];
    let sparks: DualSpark[] = [];
    const arcs: EnergyArc[] = [];
    let frame = 0;
    let nextArcAt = 85;
    let rafId = 0;

    const pickToneForPos = (x: number, y: number): DualSpark["tone"] => {
      const rx = x / Math.max(width, 1);
      const ry = y / Math.max(height, 1);
      // Diagonal split bias favoring Top-Left Stark vs Bottom-Right Doom, smoothly blended in center
      const diagFactor = (rx * 0.72 + ry * 0.28);
      const starkBias = Math.max(0, Math.min(1, (0.64 - diagFactor) / 0.28));
      if (Math.random() < starkBias) {
        const r = Math.random();
        if (r < 0.48) return "gold";
        if (r < 0.85) return "crimson";
        return "cyan";
      }
      return "emerald";
    };

    const initEntities = () => {
      clouds = [
        // Warm molten haze on Left / Top-Left
        ...Array.from({ length: 4 }).map((_, i) => ({
          x: width * (0.06 + i * 0.11),
          y: height * (0.14 + Math.random() * 0.55),
          r: 220 + Math.random() * 170,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.15,
          alpha: 0.048 + Math.random() * 0.032,
          phase: Math.random() * Math.PI * 2,
          side: "stark" as const,
        })),
        // Emerald mystic fog on Right / Bottom-Right
        ...Array.from({ length: 7 }).map((_, i) => ({
          x: width * (0.44 + i * 0.09),
          y: height * (0.25 + Math.random() * 0.65),
          r: 250 + Math.random() * 210,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.18,
          alpha: 0.06 + Math.random() * 0.045,
          phase: Math.random() * Math.PI * 2,
          side: "doom" as const,
        })),
      ];

      const sparkCount = width < 768 ? 44 : 84;
      sparks = Array.from({ length: sparkCount }).map(() => {
        const x = Math.random() * width;
        const y = Math.random() * height;
        return {
          x,
          y,
          r: 1.0 + Math.random() * 2.2,
          vy: 0.38 + Math.random() * 0.85,
          vx: (Math.random() - 0.5) * 0.34,
          alpha: 0.4 + Math.random() * 0.58,
          phase: Math.random() * Math.PI * 2,
          tone: pickToneForPos(x, y),
        };
      });
    };

    const spawnArc = () => {
      const modeRoll = Math.random();
      const isRightDoom = modeRoll < 0.62;
      const isCollision = modeRoll >= 0.62 && modeRoll < 0.84;

      const startX = isCollision
        ? width * (0.44 + Math.random() * 0.12)
        : isRightDoom
        ? width - Math.random() * (width * 0.28)
        : Math.random() * (width * 0.24);

      const startY = isRightDoom
        ? height * (0.28 + Math.random() * 0.6)
        : height * (0.1 + Math.random() * 0.65);

      const points: { x: number; y: number }[] = [{ x: startX, y: startY }];
      let cx = startX;
      let cy = startY;
      const segs = 6 + Math.floor(Math.random() * 5);

      for (let i = 0; i < segs; i++) {
        cx += (isRightDoom ? -1 : 1) * (12 + Math.random() * 34) + (Math.random() - 0.5) * 48;
        cy += (Math.random() - 0.35) * 62;
        points.push({ x: cx, y: cy });
      }

      const useStark = !isRightDoom && Math.random() < 0.55;
      arcs.push({
        points,
        alpha: 0.48,
        decay: 0.018 + Math.random() * 0.015,
        color: useStark ? "rgba(56, 189, 248, " : "rgba(0, 255, 102, ",
        glow: useStark ? "rgba(245, 158, 11, 0.85)" : "rgba(0, 255, 102, 0.9)",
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

        // Volumetric smoke plumes (Stark molten mist + Doom emerald fog)
        for (const c of clouds) {
          c.phase += 0.0065;
          c.x += c.vx + Math.sin(c.phase) * 0.24;
          c.y += c.vy + Math.cos(c.phase * 0.7) * 0.16;

          if (c.x < -c.r) c.x = width + c.r;
          if (c.x > width + c.r) c.x = -c.r;
          if (c.y < -c.r) c.y = height + c.r;
          if (c.y > height + c.r) c.y = -c.r;

          const px = c.x + mx * -24;
          const py = c.y + my * -18;
          const grad = ctx.createRadialGradient(px, py, 0, px, py, c.r);
          if (c.side === "stark") {
            grad.addColorStop(0, `rgba(220, 38, 38, ${c.alpha})`);
            grad.addColorStop(0.45, `rgba(245, 158, 11, ${c.alpha * 0.52})`);
            grad.addColorStop(1, "rgba(4, 6, 5, 0)");
          } else {
            grad.addColorStop(0, `rgba(0, 255, 102, ${c.alpha})`);
            grad.addColorStop(0.45, `rgba(16, 185, 129, ${c.alpha * 0.58})`);
            grad.addColorStop(1, "rgba(4, 6, 5, 0)");
          }
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(px, py, c.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Floating molten Stark sparks & Doom emerald embers
        for (const s of sparks) {
          s.phase += 0.026;
          s.y -= s.vy;
          s.x += s.vx + Math.sin(s.phase) * 0.26;
          if (s.y < -20) {
            s.y = height + 20;
            s.x = Math.random() * width;
            s.tone = pickToneForPos(s.x, s.y);
          }
          if (s.x < -20) s.x = width + 20;
          if (s.x > width + 20) s.x = -20;

          const sx = s.x + mx * -16;
          const sy = s.y + my * -14;
          const pulse = 0.58 + 0.42 * Math.sin(s.phase * 2.4);
          ctx.globalAlpha = s.alpha * pulse;
          const sz = s.r * 10.5;
          ctx.drawImage(sprites[s.tone], sx - sz / 2, sy - sz / 2, sz, sz);
        }
        ctx.globalAlpha = 1;

        // Crackling energy & lightning arcs across Doom + Collision seam
        if (frame >= nextArcAt) {
          spawnArc();
          nextArcAt = frame + 105 + Math.floor(Math.random() * 155);
        }

        for (let i = arcs.length - 1; i >= 0; i--) {
          const arc = arcs[i];
          ctx.strokeStyle = `${arc.color}${arc.alpha})`;
          ctx.lineWidth = 1.5;
          ctx.shadowBlur = 16;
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
        // Safe canvas fallback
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
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#040605]"
      style={{ perspective: 1200 }}
    >
      {/* Dual-Energy Split Atmosphere Fallback */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 62% 75% at 15% 32%, rgba(153, 27, 27, 0.36) 0%, rgba(234, 179, 8, 0.14) 36%, transparent 72%), radial-gradient(ellipse 64% 75% at 85% 68%, rgba(0, 255, 102, 0.25) 0%, rgba(16, 185, 129, 0.15) 38%, transparent 74%), linear-gradient(110deg, #160506 0%, #040605 50%, #03130a 100%)",
        }}
      />

      {/* High-Res Split Wallpaper with 3D Mouse-Parallax + Slow Ken Burns Pan/Zoom */}
      {hasWallpaper && (
        <motion.div
          animate={{
            x: parallax.x * 0.72,
            y: parallax.y * 0.72,
            rotateX: parallax.rx,
            rotateY: parallax.ry,
          }}
          transition={{ type: "spring", stiffness: 55, damping: 24 }}
          className="absolute -inset-12 will-change-transform"
        >
          <motion.img
            src="./assets/ironman-doom-bg.jpg"
            alt=""
            onError={() => setHasWallpaper(false)}
            animate={{
              scale: [1.03, 1.11, 1.03],
              x: [-10, 12, -10],
              y: [-6, 8, -6],
            }}
            transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-full object-cover object-center opacity-85"
          />
        </motion.div>
      )}

      {/* Deep Dark Scrim (rgba(4, 6, 5, 0.70)) ensuring 100% Crisp Portfolio Text & Cards */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(4, 6, 5, 0.72) 0%, rgba(4, 6, 5, 0.68) 55%, rgba(4, 6, 5, 0.86) 100%)",
        }}
      />

      {/* Center Collision Rim Flare (Stark Crimson/Gold/Cyan meeting Doom Emerald) */}
      <div
        className="hidden md:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-[280px] opacity-30 blur-[80px]"
        style={{
          background:
            "linear-gradient(90deg, rgba(239, 68, 68, 0.25) 0%, rgba(245, 158, 11, 0.28) 32%, rgba(56, 189, 248, 0.25) 52%, rgba(0, 255, 102, 0.38) 100%)",
        }}
      />

      {/* INTERACTIVE 3D PARALLAX DUAL VECTOR LAYER */}
      <div
        className="absolute inset-0 transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
        }}
      >
        {/* LEFT / TOP-LEFT: Iron Man J.A.R.V.I.S. / F.R.I.D.A.Y. Tactical HUD & Arc Reactor Rings */}
        <div className="absolute -left-24 sm:-left-12 -top-12 sm:top-6 w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] flex items-center justify-center opacity-40 sm:opacity-50">
          <motion.svg
            viewBox="0 0 420 420"
            animate={{ rotate: 360 }}
            transition={{ duration: 52, repeat: Infinity, ease: "linear" }}
            className="w-full h-full text-[#38bdf8]"
          >
            <circle cx="210" cy="210" r="192" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="18 10 4 10" opacity="0.5" />
            <circle cx="210" cy="210" r="158" fill="none" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="28 16" opacity="0.38" />
            <circle cx="210" cy="210" r="120" fill="none" stroke="#ef4444" strokeWidth="0.9" strokeDasharray="8 14" opacity="0.35" />
            {/* Targeting Bracket Crosshairs */}
            <line x1="210" y1="6" x2="210" y2="30" stroke="#38bdf8" strokeWidth="1.8" />
            <line x1="210" y1="390" x2="210" y2="414" stroke="#38bdf8" strokeWidth="1.8" />
            <line x1="6" y1="210" x2="30" y2="210" stroke="#f59e0b" strokeWidth="1.8" />
            <line x1="390" y1="210" x2="414" y2="210" stroke="#f59e0b" strokeWidth="1.8" />
          </motion.svg>

          <motion.svg
            viewBox="0 0 220 220"
            animate={{ scale: [0.95, 1.06, 0.95], opacity: [0.48, 0.85, 0.48] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-[46%] h-[46%]"
          >
            <polygon points="110,185 38,62 182,62" fill="none" stroke="#7dd3fc" strokeWidth="1.8" opacity="0.72" />
            <circle cx="110" cy="108" r="54" fill="none" stroke="#38bdf8" strokeWidth="2.2" />
            <circle cx="110" cy="108" r="22" fill="rgba(56, 189, 248, 0.16)" stroke="#e0f2fe" strokeWidth="1.4" />
          </motion.svg>
        </div>

        {/* RIGHT / BOTTOM-RIGHT: Doctor Doom Latverian Mystic Runes & Mandala */}
        <div className="absolute -right-24 sm:-right-12 -bottom-16 sm:bottom-0 w-[360px] h-[360px] sm:w-[500px] sm:h-[500px] flex items-center justify-center opacity-40 sm:opacity-50">
          <motion.svg
            viewBox="0 0 600 600"
            animate={{ rotate: -360 }}
            transition={{ duration: 96, repeat: Infinity, ease: "linear" }}
            className="w-full h-full text-[#00ff66]"
          >
            <circle cx="300" cy="300" r="275" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="8 14" opacity="0.55" />
            <circle cx="300" cy="300" r="228" fill="none" stroke="#10b981" strokeWidth="1.2" strokeDasharray="28 10" opacity="0.5" />
            <polygon points="300,32 532,166 532,434 300,568 68,434 68,166" fill="none" stroke="currentColor" strokeWidth="1.3" opacity="0.62" />
            <rect
              x="140"
              y="140"
              width="320"
              height="320"
              transform="rotate(45 300 300)"
              fill="none"
              stroke="#2dd4bf"
              strokeWidth="1.1"
              opacity="0.48"
            />
          </motion.svg>
        </div>
      </div>

      {/* Subtle Tactical Mesh Grid */}
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundSize: "54px 54px",
          backgroundImage:
            "linear-gradient(to right, rgba(16, 185, 129, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.04) 1px, transparent 1px)",
        }}
      />

      {/* High-FPS Dual-Energy VFX Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Scanlines & Outer Dark Edge Vignette */}
      <div className="absolute inset-0 hud-scanlines opacity-28" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_36%,rgba(2,3,3,0.9)_100%)]" />
    </div>
  );
};
