import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { HudCrosshairIcon } from "./Icons";
import { doomsdayAudio, type DoomsdayAssetManifest } from "../utils/doomsdayAudio";

interface SpriteEmber {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  ph: number;
  a: number;
}

interface EnergyArc {
  points: { x: number; y: number }[];
  alpha: number;
  decay: number;
}

export const CosmicBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseNormRef = useRef({ x: 0, y: 0 });
  const [cursorGlow, setCursorGlow] = useState(() => ({
    x: typeof window !== "undefined" ? window.innerWidth * 0.7 : 800,
    y: typeof window !== "undefined" ? window.innerHeight * 0.3 : 260,
  }));
  const [bgDrift, setBgDrift] = useState({ x: 0, y: 0 });
  const [assets, setAssets] = useState<DoomsdayAssetManifest>({
    video: false,
    image: true,
    audio: true,
  });

  // Check asset manifest cleanly so zero 404 console errors ever occur
  useEffect(() => {
    let active = true;
    fetch("./doomsday-manifest.json")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: DoomsdayAssetManifest | null) => {
        if (!active || !data) return;
        setAssets(data);
        doomsdayAudio.setHasCustomMp3(Boolean(data.audio));
      })
      .catch(() => {
        // Manifest optional
      });
    return () => {
      active = false;
    };
  }, []);

  // Replicate exact Hacknovate 8.0 mouse parallax (.bg-drift) + .cursor-glow tracking
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const nx = e.clientX / Math.max(window.innerWidth, 1) - 0.5;
      const ny = e.clientY / Math.max(window.innerHeight, 1) - 0.5;
      mouseNormRef.current = { x: nx, y: ny };
      setBgDrift({ x: -(nx * 16), y: -(ny * 12) });
      setCursorGlow({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  // Replicate Hacknovate 8.0 Offscreen Radial Sprite Particle Canvas + Subtle Mystic Lightning Arcs
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Pre-render exact 64x64 glowing #00df81 sprite (Hacknovate 8.0 engine)
    const sprite = document.createElement("canvas");
    sprite.width = 64;
    sprite.height = 64;
    const sCtx = sprite.getContext("2d");
    if (sCtx) {
      const grad = sCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, "rgba(0,223,129,1)");
      grad.addColorStop(0.2, "rgba(0,223,129,0.5)");
      grad.addColorStop(0.55, "rgba(0,223,129,0.12)");
      grad.addColorStop(1, "rgba(0,223,129,0)");
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 64, 64);
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles: SpriteEmber[] = [];
    const arcs: EnergyArc[] = [];
    let nextArcFrame = 110;
    let frameCount = 0;
    let rafId = 0;

    const createEmber = (randomY: boolean): SpriteEmber => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 20,
      r: 2.4 * Math.random() + 0.8,
      vy: 0.35 * Math.random() + 0.14,
      vx: (Math.random() - 0.45) * 0.16,
      ph: Math.random() * Math.PI * 2,
      a: 0.6 * Math.random() + 0.25,
    });

    const spawnArc = () => {
      const startX = Math.random() * width;
      const startY = Math.random() * (height * 0.5);
      const pts: { x: number; y: number }[] = [{ x: startX, y: startY }];
      let cx = startX;
      let cy = startY;
      const segments = 6 + Math.floor(Math.random() * 5);
      for (let i = 0; i < segments; i++) {
        cx += (Math.random() - 0.5) * 90;
        cy += 24 + Math.random() * 44;
        pts.push({ x: cx, y: cy });
      }
      arcs.push({
        points: pts,
        alpha: 0.38,
        decay: 0.018 + Math.random() * 0.014,
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";

      const mx = mouseNormRef.current.x;
      const my = mouseNormRef.current.y;

      for (const p of particles) {
        const fadeTop = Math.min(1, Math.max(0, (p.y / Math.max(height, 1)) * 1.6));
        ctx.globalAlpha = p.a * (0.6 + 0.4 * Math.sin(3 * p.ph)) * fadeTop;
        const size = 10 * p.r;
        const px = p.x + mx * -12;
        const py = p.y + my * -10;
        ctx.drawImage(sprite, px - size / 2, py - size / 2, size, size);
      }
      ctx.globalAlpha = 1;

      // Subtle lightning arcs
      for (let i = arcs.length - 1; i >= 0; i--) {
        const arc = arcs[i];
        ctx.strokeStyle = `rgba(0, 255, 102, ${arc.alpha})`;
        ctx.lineWidth = 1.3;
        ctx.shadowBlur = 12;
        ctx.shadowColor = "rgba(0, 255, 102, 0.75)";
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
    };

    const loop = () => {
      frameCount++;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.ph += 0.02;
        p.y -= p.vy;
        p.x += p.vx + 0.2 * Math.sin(p.ph);
        if (p.y < -20) particles[i] = createEmber(false);
      }

      if (frameCount >= nextArcFrame) {
        spawnArc();
        nextArcFrame = frameCount + 160 + Math.floor(Math.random() * 200);
      }

      draw();
      rafId = window.requestAnimationFrame(loop);
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(72, (width * height) / 24000));
      particles = Array.from({ length: count }, () => createEmber(true));
      if (reducedMotion) draw();
    };

    const handleVisibility = () => {
      window.cancelAnimationFrame(rafId);
      if (!document.hidden && !reducedMotion) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibility);
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <>
      {/* Exact Hacknovate 8.0 .bg-stack Fixed Atmospheric Background */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2.0, ease: "easeOut" }}
        className="bg-stack pointer-events-none fixed inset-0 z-0 isolate overflow-hidden bg-[#020504]"
      >
        {/* .bg-drift Mouse-Parallax Downloaded Wallpaper / Optional Video Layer */}
        <div
          className="bg-drift absolute inset-[-24px] transition-transform duration-700 ease-out"
          style={{
            transform: `translate3d(${bgDrift.x}px, ${bgDrift.y}px, 0)`,
          }}
        >
          {assets.video ? (
            <video
              autoPlay
              loop
              muted
              playsInline
              src="./assets/doomsday-bg.mp4"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              className="bg-img w-full h-full object-cover object-center opacity-[0.75] brightness-[0.85] contrast-[1.15] grayscale"
            />
          ) : assets.image ? (
            <motion.img
              src="./assets/doomsday-bg.jpg"
              alt=""
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 3.0, ease: "easeOut" }}
              className="bg-img w-full h-full object-cover object-center opacity-[0.75] brightness-[0.85] contrast-[1.15] grayscale"
            />
          ) : null}
        </div>

        {/* Exact Hacknovate Emerald Tint Overlays */}
        <div className="absolute inset-0 bg-[#0b8f58] opacity-[0.8] mix-blend-color" />
        <div className="absolute inset-0 bg-[#010805]/40" />

        {/* Tactical Metallic Grid Parallax Layer */}
        <div
          className="absolute -inset-6 tactical-grid opacity-55 transition-transform duration-500 ease-out"
          style={{
            transform: `translate3d(${bgDrift.x * 0.6}px, ${bgDrift.y * 0.6}px, 0)`,
          }}
        />

        {/* Exact Hacknovate 3 Floating Ambient Emerald Orbs */}
        <motion.div
          animate={{ x: [0, -70, 50, 0], y: [0, 60, -40, 0], scale: [1, 1.18, 0.9, 1] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
          className="orb absolute -right-[8vw] -top-[18vh] h-[70vh] w-[70vh] rounded-full bg-[#00df81]/25 blur-[110px] mix-blend-screen will-change-transform"
        />
        <motion.div
          animate={{ x: [0, 80, -45, 0], y: [0, -55, 45, 0], scale: [1, 0.9, 1.2, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          className="orb absolute -bottom-[22vh] -left-[10vw] h-[65vh] w-[65vh] rounded-full bg-[#0a7a4f]/30 blur-[120px] mix-blend-screen will-change-transform"
        />
        <motion.div
          animate={{ x: [0, -45, 60, 0], y: [0, 35, -50, 0], scale: [1, 1.22, 0.92, 1] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
          className="orb absolute left-[38vw] top-[30vh] h-[34vh] w-[34vh] rounded-full bg-[#00df81]/10 blur-[90px] mix-blend-screen will-change-transform"
        />

        {/* Exact Hacknovate Rotating Conic Beams */}
        <motion.div
          animate={{ rotate: [0, 7, 0], opacity: [0.8, 0.45, 0.8] }}
          transition={{
            rotate: { duration: 14, repeat: Infinity, ease: "easeInOut" },
            opacity: { duration: 5, repeat: Infinity, ease: "easeInOut" },
          }}
          style={{
            transformOrigin: "70% 0%",
            backgroundImage:
              "conic-gradient(from 150deg at 70% 0%, transparent 0deg, rgba(0,223,129,0.15) 10deg, transparent 22deg, transparent 34deg, rgba(0,223,129,0.09) 46deg, transparent 58deg, transparent 70deg, rgba(0,223,129,0.06) 80deg, transparent 95deg)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent 80%)",
            maskImage: "linear-gradient(to bottom, black, transparent 80%)",
          }}
          className="beams absolute -right-[10%] -top-[40%] h-[150%] w-[90%] mix-blend-screen blur-[6px]"
        />

        {/* Extracted Bottom Rocks Horizon Silhouette */}
        <img
          src="./assets/bottomRocks.webp"
          alt=""
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
          className="absolute inset-x-0 bottom-0 w-full h-40 sm:h-56 object-cover object-bottom opacity-[0.28] grayscale brightness-75 pointer-events-none"
        />

        {/* HTML5 Canvas Particle Sprite & Arc Engine */}
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />

        {/* Exact Hacknovate .cursor-glow Spotlight */}
        <div
          className="cursor-glow absolute left-0 top-0 h-[480px] w-[480px] rounded-full mix-blend-screen transition-transform duration-300 ease-out"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(0,223,129,0.14), transparent 65%)",
            transform: `translate3d(${cursorGlow.x - 240}px, ${cursorGlow.y - 240}px, 0)`,
          }}
        />

        {/* Fractal Noise Overlay & Radial Dark Vignette */}
        <div
          className="absolute inset-0 opacity-[0.07] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`,
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(1,4,3,0.88)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#020504] to-transparent" />
      </motion.div>

      {/* Exact Outer Desktop HUD Viewport Frame */}
      <div
        aria-hidden="true"
        className="hidden xl:block fixed top-5 left-5 right-5 bottom-5 border border-white/[0.16] rounded-xl pointer-events-none z-20"
      >
        <div className="absolute top-0 bottom-0 left-[44px] w-px bg-white/[0.16]" />
        <div className="absolute top-[46px] left-0 right-0 h-px bg-white/[0.16]" />
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[44px] flex items-center justify-center text-white/45">
          <HudCrosshairIcon className="w-5 h-auto" />
        </div>
        <div className="absolute bottom-4 left-0 w-[44px] flex justify-center">
          <span className="w-2 h-2 rounded-full bg-[#00ff66] shadow-[0_0_10px_#00ff66] animate-pulse" />
        </div>
      </div>
    </>
  );
};
