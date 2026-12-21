"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { Volume2, VolumeX, X } from "lucide-react";
import { HorosIcon } from "@/components/horos/primitives/horos-logo";

interface HorosLaunchSequenceProps {
  isOpen: boolean;
  onClose: () => void;
  /** Set true when triggered from inside a nested header/stacking context (like LandingNavbar). Leave false on app/page.tsx for zero-flash SSR paint. */
  usePortal?: boolean;
}

const TOTAL_DURATION_S = 3.0;

/** Synthesize real-time Fighter Jet afterburner + F1 screamer Doppler pass-by via Web Audio API */
function createLaunchAudio() {
  if (typeof window === "undefined") return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;

  let ctx: AudioContext | null = null;
  try {
    ctx = new AudioCtx();
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, now);
    master.gain.exponentialRampToValueAtTime(0.32, now + 0.35);
    master.gain.setValueAtTime(0.36, now + 1.35);
    master.gain.exponentialRampToValueAtTime(0.55, now + 1.85);
    master.gain.exponentialRampToValueAtTime(0.001, now + TOTAL_DURATION_S);
    master.connect(ctx.destination);

    // 1) FIGHTER JET: pink-weighted turbine roar + swept whine
    const bufferSize = ctx.sampleRate * 3;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2 + white * 0.18) * 1.6;
    }

    const jetNoise = ctx.createBufferSource();
    jetNoise.buffer = noiseBuffer;
    jetNoise.loop = true;

    const jetFilter = ctx.createBiquadFilter();
    jetFilter.type = "bandpass";
    jetFilter.Q.setValueAtTime(0.9, now);
    jetFilter.frequency.setValueAtTime(220, now);
    jetFilter.frequency.exponentialRampToValueAtTime(620, now + 1.15);
    jetFilter.frequency.exponentialRampToValueAtTime(1450, now + 1.75);
    jetFilter.frequency.exponentialRampToValueAtTime(280, now + TOTAL_DURATION_S);

    const jetGain = ctx.createGain();
    jetGain.gain.setValueAtTime(0.38, now);
    jetGain.gain.exponentialRampToValueAtTime(0.92, now + 1.7);
    jetGain.gain.exponentialRampToValueAtTime(0.08, now + TOTAL_DURATION_S);

    jetNoise.connect(jetFilter);
    jetFilter.connect(jetGain);
    jetGain.connect(master);
    jetNoise.start(now);

    const whine = ctx.createOscillator();
    whine.type = "sine";
    whine.frequency.setValueAtTime(680, now);
    whine.frequency.exponentialRampToValueAtTime(1180, now + 1.45);
    whine.frequency.exponentialRampToValueAtTime(460, now + TOTAL_DURATION_S);

    const whineGain = ctx.createGain();
    whineGain.gain.setValueAtTime(0.02, now);
    whineGain.gain.exponentialRampToValueAtTime(0.075, now + 1.55);
    whineGain.gain.exponentialRampToValueAtTime(0.001, now + TOTAL_DURATION_S);

    whine.connect(whineGain);
    whineGain.connect(master);
    whine.start(now);

    // 2) F1 CAR: dual detuned harmonic screamer with upshift Doppler pass
    const f1Osc1 = ctx.createOscillator();
    const f1Osc2 = ctx.createOscillator();
    f1Osc1.type = "sawtooth";
    f1Osc2.type = "triangle";

    f1Osc1.frequency.setValueAtTime(165, now);
    f1Osc1.frequency.exponentialRampToValueAtTime(360, now + 0.72);
    f1Osc1.frequency.exponentialRampToValueAtTime(590, now + 1.55);
    f1Osc1.frequency.exponentialRampToValueAtTime(270, now + TOTAL_DURATION_S);

    f1Osc2.frequency.setValueAtTime(330, now);
    f1Osc2.frequency.exponentialRampToValueAtTime(720, now + 0.72);
    f1Osc2.frequency.exponentialRampToValueAtTime(1180, now + 1.55);
    f1Osc2.frequency.exponentialRampToValueAtTime(540, now + TOTAL_DURATION_S);

    const f1Filter = ctx.createBiquadFilter();
    f1Filter.type = "bandpass";
    f1Filter.Q.setValueAtTime(2.6, now);
    f1Filter.frequency.setValueAtTime(480, now);
    f1Filter.frequency.exponentialRampToValueAtTime(1850, now + 1.6);
    f1Filter.frequency.exponentialRampToValueAtTime(520, now + TOTAL_DURATION_S);

    const f1Gain = ctx.createGain();
    f1Gain.gain.setValueAtTime(0.08, now);
    f1Gain.gain.exponentialRampToValueAtTime(0.24, now + 1.55);
    f1Gain.gain.exponentialRampToValueAtTime(0.01, now + TOTAL_DURATION_S);

    f1Osc1.connect(f1Filter);
    f1Osc2.connect(f1Filter);
    f1Filter.connect(f1Gain);
    f1Gain.connect(master);
    f1Osc1.start(now);
    f1Osc2.start(now);

    const stop = () => {
      try {
        if (ctx && ctx.state !== "closed") {
          ctx.close().catch(() => {});
        }
      } catch {
        // ignore
      }
    };

    const setMuted = (muted: boolean) => {
      if (!ctx || ctx.state === "closed") return;
      master.gain.setTargetAtTime(muted ? 0.0001 : 0.35, ctx.currentTime, 0.04);
    };

    return { stop, setMuted, ctx };
  } catch {
    if (ctx) {
      try {
        ctx.close();
      } catch {
        // ignore
      }
    }
    return null;
  }
}

/**
 * Draw a physically convincing supersonic afterburner plume anchored INSIDE the circular nozzle collar.
 * Zero flat cut edge, soft feathered outer shear layer, racing flame striations, and smooth Mach shock diamonds.
 */
function drawNozzleAfterburner(
  ctx: CanvasRenderingContext2D,
  nx: number,
  ny: number,
  nozzleWidth: number,
  length: number,
  thrust: number,
  t: number,
  seed: number
) {
  const flicker =
    0.94 +
    Math.sin(t * 62 + seed) * 0.045 +
    Math.cos(t * 107 + seed * 1.9) * 0.03;
  const L = length * flicker;
  const W = nozzleWidth * (0.96 + thrust * 0.12);

  ctx.save();
  ctx.translate(nx, ny);

  // Soft wide ambient heat halo tucked around the nozzle exit (no hard outline!)
  const halo = ctx.createRadialGradient(0, -L * 0.12, 2, 0, -L * 0.18, W * 1.9);
  halo.addColorStop(0, `rgba(255, 165, 55, ${0.28 + thrust * 0.1})`);
  halo.addColorStop(0.5, `rgba(255, 95, 25, ${0.12 + thrust * 0.05})`);
  halo.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.ellipse(0, -L * 0.14, W * 1.6, L * 0.45, 0, 0, Math.PI * 2);
  ctx.fill();

  // Layer 1: Soft feathered outer flame sheath (rounded elliptical base tucked INSIDE nozzle!)
  ctx.save();
  ctx.filter = "blur(4px)";
  const outerGrad = ctx.createLinearGradient(0, 8, 0, -L);
  outerGrad.addColorStop(0.0, "rgba(255, 220, 120, 0.96)");
  outerGrad.addColorStop(0.18, "rgba(255, 138, 30, 0.88)");
  outerGrad.addColorStop(0.52, "rgba(235, 72, 18, 0.56)");
  outerGrad.addColorStop(0.84, "rgba(210, 48, 12, 0.18)");
  outerGrad.addColorStop(1.0, "rgba(200, 40, 10, 0)");

  ctx.fillStyle = outerGrad;
  ctx.beginPath();
  ctx.moveTo(0, 10);
  ctx.bezierCurveTo(-W * 0.62, 10, -W * 0.72, -L * 0.18, 0, -L);
  ctx.bezierCurveTo(W * 0.72, -L * 0.18, W * 0.62, 10, 0, 10);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Layer 2: Racing high-speed longitudinal plasma striations
  const strandCount = 7;
  for (let i = 0; i < strandCount; i++) {
    const frac = (i / (strandCount - 1)) * 2 - 1;
    const phase = (t * (9 + i * 1.3) + seed + i * 0.7) % 1;
    const strandLen = L * (0.45 + Math.sin(t * 45 + i * 2.3 + seed) * 0.14);
    const sx = frac * W * 0.34;
    const sway = Math.sin(t * 32 + i + seed) * 2.2;
    const yStart = 6 - phase * L * 0.18;
    const yEnd = yStart - strandLen * (1 - Math.abs(frac) * 0.32);

    const sg = ctx.createLinearGradient(sx, yStart, sx + sway, yEnd);
    sg.addColorStop(0, "rgba(255, 250, 220, 0.85)");
    sg.addColorStop(0.35, "rgba(255, 175, 55, 0.55)");
    sg.addColorStop(1, "rgba(255, 90, 20, 0)");

    ctx.strokeStyle = sg;
    ctx.lineWidth = Math.max(1.2, W * 0.08 * (1 - Math.abs(frac) * 0.45));
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(sx, yStart);
    ctx.quadraticCurveTo(sx + sway * 0.8, (yStart + yEnd) * 0.5, sx * 0.35 + sway, yEnd);
    ctx.stroke();
  }

  // Layer 3: Blistering white-gold incandescent inner core
  const coreL = L * 0.68;
  const coreGrad = ctx.createLinearGradient(0, 8, 0, -coreL);
  coreGrad.addColorStop(0.0, "rgba(255, 255, 255, 0.99)");
  coreGrad.addColorStop(0.25, "rgba(255, 245, 195, 0.96)");
  coreGrad.addColorStop(0.65, "rgba(255, 178, 65, 0.58)");
  coreGrad.addColorStop(1.0, "rgba(255, 120, 30, 0)");

  ctx.save();
  ctx.filter = "blur(1.5px)";
  ctx.fillStyle = coreGrad;
  ctx.beginPath();
  ctx.moveTo(0, 8);
  ctx.bezierCurveTo(-W * 0.38, 8, -W * 0.42, -coreL * 0.24, 0, -coreL);
  ctx.bezierCurveTo(W * 0.42, -coreL * 0.24, W * 0.38, 8, 0, 8);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Layer 4: Smooth glowing Mach shock diamonds
  const diamondCount = Math.min(5, Math.max(3, Math.floor(3 + thrust * 1.6)));
  const step = (L * 0.62) / (diamondCount + 0.6);
  for (let i = 0; i < diamondCount; i++) {
    const dy = -(i + 0.55) * step + Math.sin(t * 78 + i + seed) * 1.4;
    const scale = 1 - i / (diamondCount + 1.2);
    const rx = W * 0.24 * scale;
    const ry = step * 0.44;
    const dg = ctx.createRadialGradient(0, dy, 0, 0, dy, Math.max(rx, ry));
    dg.addColorStop(
      0,
      i === 0
        ? `rgba(230, 245, 255, ${0.9 * scale})`
        : `rgba(255, 250, 220, ${0.85 * scale})`
    );
    dg.addColorStop(0.55, `rgba(255, 210, 120, ${0.42 * scale})`);
    dg.addColorStop(1, "rgba(255, 140, 40, 0)");
    ctx.fillStyle = dg;
    ctx.beginPath();
    ctx.ellipse(0, dy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Layer 5: White-hot combustion ellipse seated right inside the metallic nozzle opening
  const rimGrad = ctx.createRadialGradient(0, 2, 1, 0, 0, W * 0.55);
  rimGrad.addColorStop(0, "rgba(255, 255, 255, 1)");
  rimGrad.addColorStop(0.5, "rgba(255, 225, 130, 0.85)");
  rimGrad.addColorStop(1, "rgba(255, 130, 30, 0)");
  ctx.fillStyle = rimGrad;
  ctx.beginPath();
  ctx.ellipse(0, 2, W * 0.5, W * 0.26, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function HorosLaunchSequence({
  isOpen,
  onClose,
  usePortal = false,
}: HorosLaunchSequenceProps) {
  const [mounted, setMounted] = useState(false);
  const [muted, setMuted] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const f1WrapRef = useRef<HTMLDivElement | null>(null);
  const jetWrapRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);
  const f1BlurRef = useRef<SVGFEGaussianBlurElement | null>(null);
  const jetBlurRef = useRef<SVGFEGaussianBlurElement | null>(null);
  const bgCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const jetFlameCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioRef = useRef<ReturnType<typeof createLaunchAudio>>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.setMuted(muted);
    }
  }, [muted]);

  // Lock body scroll & Escape key skip
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // Master 3.0-second real-time GSAP timeline + attached nozzle afterburner + Web Audio
  useEffect(() => {
    if (!isOpen) return;
    const root = rootRef.current;
    const f1 = f1WrapRef.current;
    const jet = jetWrapRef.current;
    const logo = logoRef.current;
    const bgCanvas = bgCanvasRef.current;
    const flameCanvas = jetFlameCanvasRef.current;
    if (!root || !f1 || !jet || !logo || !bgCanvas || !flameCanvas) return;

    audioRef.current = createLaunchAudio();
    if (audioRef.current && muted) {
      audioRef.current.setMuted(true);
    }

    const bgCtx = bgCanvas.getContext("2d");
    const flameCtx = flameCanvas.getContext("2d");

    let width = (bgCanvas.width = window.innerWidth);
    let height = (bgCanvas.height = window.innerHeight);

    const handleResize = () => {
      if (!bgCanvas) return;
      width = bgCanvas.width = window.innerWidth;
      height = bgCanvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // High-res local coordinate space for attached jet flame canvas
    flameCanvas.width = 480;
    flameCanvas.height = 420;

    const physics = { thrust: 0.45 };
    const blurState = { f1: 0, jet: 0 };

    const applyFilters = () => {
      if (f1BlurRef.current) {
        f1BlurRef.current.setAttribute(
          "stdDeviation",
          `0 ${blurState.f1.toFixed(2)}`
        );
      }
      if (jetBlurRef.current) {
        jetBlurRef.current.setAttribute(
          "stdDeviation",
          `0 ${blurState.jet.toFixed(2)}`
        );
      }
    };

    const airStreaks = Array.from({ length: 44 }, (_, i) => {
      const side = i < 22 ? "left" : "right";
      return {
        side,
        x: side === "left" ? 0.04 + Math.random() * 0.34 : 0.62 + Math.random() * 0.34,
        y: Math.random(),
        len: 0.05 + Math.random() * 0.12,
        speed: 0.012 + Math.random() * 0.018,
        alpha: 0.04 + Math.random() * 0.075,
        w: 0.6 + Math.random() * 0.85,
      };
    });

    const t0 = performance.now();
    let rafId = 0;

    const renderLoop = (now: number) => {
      const t = (now - t0) / 1000;

      // 1) Opposing background laminar airflow lines
      if (bgCtx) {
        bgCtx.clearRect(0, 0, width, height);
        const airSpeedMult = 1 + physics.thrust * 3.8;
        for (const s of airStreaks) {
          const dir = s.side === "left" ? 1 : -1;
          s.y += s.speed * airSpeedMult * dir;
          if (dir === 1 && s.y > 1.15) {
            s.y = -0.15;
            s.x = 0.04 + Math.random() * 0.34;
          } else if (dir === -1 && s.y < -0.15) {
            s.y = 1.15;
            s.x = 0.62 + Math.random() * 0.34;
          }

          const px = s.x * width;
          const py = s.y * height;
          const lenPx = s.len * height * (0.9 + physics.thrust * 1.4);
          const grad = bgCtx.createLinearGradient(px, py, px, py - lenPx * dir);
          grad.addColorStop(
            0,
            `rgba(18, 18, 22, ${s.alpha * (0.55 + physics.thrust * 0.85)})`
          );
          grad.addColorStop(1, "rgba(18, 18, 22, 0)");

          bgCtx.strokeStyle = grad;
          bgCtx.lineWidth = s.w;
          bgCtx.beginPath();
          bgCtx.moveTo(px, py);
          bgCtx.lineTo(px, py - lenPx * dir);
          bgCtx.stroke();
        }
      }

      // 2) Twin Mach-diamond afterburners mathematically locked inside jetWrapRef
      // Because jetWrapRef has exact aspectRatio: "953 / 1345" (ZERO letterboxing on ANY screen!),
      // top: -40%, height: 62%, width: 100% aligns nozzle lip (12.5%) at EXACTLY y = 0.848 * ch!
      if (flameCtx) {
        const cw = flameCanvas.width;
        const ch = flameCanvas.height;
        flameCtx.clearRect(0, 0, cw, ch);

        const nozzleY = ch * 0.848;
        const leftX = cw * 0.436;
        const rightX = cw * 0.564;
        const nozzleW = cw * 0.088;
        const flameL = ch * (0.48 + physics.thrust * 0.30);

        drawNozzleAfterburner(
          flameCtx,
          leftX,
          nozzleY,
          nozzleW,
          flameL,
          physics.thrust,
          t,
          0.0
        );
        drawNozzleAfterburner(
          flameCtx,
          rightX,
          nozzleY,
          nozzleW,
          flameL,
          physics.thrust,
          t,
          1.9
        );
      }

      rafId = requestAnimationFrame(renderLoop);
    };
    rafId = requestAnimationFrame(renderLoop);

    gsap.set(root, { opacity: 1 });
    gsap.set(logo, { opacity: 1, scale: 0.94 });
    gsap.set(f1, {
      y: "58vh",
      x: -10,
      scale: 0.92,
      rotationX: 12,
      rotationY: 6,
      rotationZ: -1.6,
      opacity: 0,
      transformPerspective: 1200,
    });
    gsap.set(jet, {
      y: "-58vh",
      x: 10,
      scale: 0.92,
      rotationX: -12,
      rotationY: -6,
      rotationZ: 1.6,
      opacity: 0,
      transformPerspective: 1200,
    });
    applyFilters();

    const tl = gsap.timeline({
      onComplete: () => {
        if (audioRef.current) {
          audioRef.current.stop();
          audioRef.current = null;
        }
        onCloseRef.current();
      },
    });

    // 0.00s -> 0.72s: Continuous entry directly into formation
    tl.to(logo, { scale: 1, duration: 0.45, ease: "power3.out" }, 0)
      .to(
        f1,
        {
          y: "1.5vh",
          x: 0,
          scale: 1,
          rotationX: 2,
          rotationY: -3,
          rotationZ: 0.6,
          opacity: 1,
          duration: 0.78,
          ease: "power2.out",
        },
        0
      )
      .to(
        jet,
        {
          y: "-1.5vh",
          x: 0,
          scale: 1,
          rotationX: -2,
          rotationY: 3,
          rotationZ: -0.6,
          opacity: 1,
          duration: 0.78,
          ease: "power2.out",
        },
        0
      )
      // 0.74s -> 1.25s: Continuous live aerodynamic cruise / bank
      .to(
        f1,
        {
          y: "-3.5vh",
          x: 6,
          rotationY: 4,
          rotationZ: -1.1,
          rotationX: -3,
          duration: 0.52,
          ease: "sine.inOut",
        },
        0.74
      )
      .to(
        jet,
        {
          y: "3.5vh",
          x: -6,
          rotationY: -4,
          rotationZ: 1.1,
          rotationX: 3,
          duration: 0.52,
          ease: "sine.inOut",
        },
        0.74
      )
      // 1.18s -> 2.52s: Supersonic opposite-direction launch
      .to(physics, { thrust: 1.35, duration: 0.72, ease: "power2.in" }, 1.12)
      .to(
        f1,
        {
          y: "-135vh",
          x: -16,
          scale: 1.09,
          rotationX: -14,
          rotationY: -5,
          rotationZ: -1.4,
          duration: 1.32,
          ease: "power3.in",
        },
        1.18
      )
      .to(
        jet,
        {
          y: "135vh",
          x: 16,
          scale: 1.09,
          rotationX: 14,
          rotationY: 5,
          rotationZ: 1.4,
          duration: 1.32,
          ease: "power3.in",
        },
        1.18
      )
      .to(
        blurState,
        {
          f1: 15,
          jet: 14,
          duration: 1.0,
          ease: "power3.in",
          onUpdate: applyFilters,
        },
        1.28
      )
      .to(logo, { scale: 0.96, duration: 0.24, ease: "power2.out" }, 1.56)
      .to(logo, { scale: 1.0, duration: 0.36, ease: "power2.out" }, 1.80)
      // 2.52s -> 3.00s: Clean fade into live homepage
      .to(
        root,
        {
          opacity: 0,
          duration: 0.48,
          ease: "power2.inOut",
        },
        TOTAL_DURATION_S - 0.48
      );

    return () => {
      tl.kill();
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      if (audioRef.current) {
        audioRef.current.stop();
        audioRef.current = null;
      }
    };
  }, [isOpen, mounted]);

  if (!isOpen) return null;

  const content = (
    <div
      ref={rootRef}
      aria-label="HOROS launch intro"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        overflow: "hidden",
        backgroundColor: "#ffffff",
        color: "#111111",
        userSelect: "none",
      }}
    >
      {/* Hidden SVG directional vertical shutter motion blur filters */}
      <svg
        width="0"
        height="0"
        style={{ position: "absolute", pointerEvents: "none" }}
        aria-hidden
      >
        <defs>
          <filter
            id="horos-f1-motion-blur"
            x="-12%"
            y="-40%"
            width="124%"
            height="180%"
          >
            <feGaussianBlur
              ref={f1BlurRef}
              in="SourceGraphic"
              stdDeviation="0 0"
            />
          </filter>
          <filter
            id="horos-jet-motion-blur"
            x="-12%"
            y="-50%"
            width="124%"
            height="200%"
          >
            <feGaussianBlur
              ref={jetBlurRef}
              in="SourceGraphic"
              stdDeviation="0 0"
            />
          </filter>
        </defs>
      </svg>

      {/* Subtle opposing airflow background canvas */}
      <canvas
        ref={bgCanvasRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          zIndex: 2,
        }}
      />

      {/* Minimal top-right Sound + Skip controls */}
      <div
        style={{
          position: "absolute",
          top: "clamp(12px, 2.4vh, 20px)",
          right: "clamp(12px, 2.8vw, 24px)",
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <button
          type="button"
          onClick={() => {
            if (audioRef.current?.ctx?.state === "suspended") {
              audioRef.current.ctx.resume().catch(() => {});
            }
            setMuted((m) => !m);
          }}
          aria-label={muted ? "Unmute sound" : "Mute sound"}
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 30,
            height: 30,
            border: "1px solid rgba(17,17,17,0.14)",
            backgroundColor: "#ffffff",
            color: "#111111",
            cursor: "pointer",
          }}
        >
          {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
        </button>

        <button
          type="button"
          onClick={onClose}
          aria-label="Skip intro"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            height: 30,
            padding: "0 12px",
            border: "1px solid rgba(17,17,17,0.14)",
            backgroundColor: "#ffffff",
            color: "#111111",
            fontSize: 10,
            fontFamily: "var(--font-mono), monospace",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            cursor: "pointer",
          }}
        >
          <span>Skip</span>
          <X size={12} />
        </button>
      </div>

      {/* Fully Responsive 3-Column Stage: Works seamlessly on Phone, Tablet, Laptop & 4K */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          display: "grid",
          gridTemplateColumns: "1fr auto 1fr",
          alignItems: "center",
          width: "100%",
          height: "100%",
          maxWidth: 1440,
          margin: "0 auto",
          padding: "0 clamp(10px, 3.2vw, 64px)",
          gap: "clamp(8px, 3vw, 68px)",
          perspective: "1400px",
        }}
      >
        {/* LEFT: F1 Car (exact 887/1774 aspect box, zero distortion on any screen) */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minWidth: 0,
          }}
        >
          <div
            ref={f1WrapRef}
            style={{
              position: "relative",
              width: "min(27vw, 31vh, 330px)",
              aspectRatio: "887 / 1774",
              willChange: "transform, opacity",
              transformStyle: "preserve-3d",
              filter: "url(#horos-f1-motion-blur)",
            }}
          >
            <img
              src="/images/horos-f1-car-studio.webp"
              alt="HOROS F1 Car"
              draggable={false}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                mixBlendMode: "multiply",
                filter: "brightness(1.03) contrast(1.04)",
                display: "block",
              }}
            />
          </div>
        </div>

        {/* CENTER: ONLY clean HOROS icon + brand name */}
        <div
          ref={logoRef}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            color: "#111111",
            willChange: "transform, opacity",
          }}
        >
          <HorosIcon
            style={{
              color: "#111111",
              width: "clamp(32px, 8.5vw, 96px)",
              height: "clamp(32px, 8.5vw, 96px)",
            }}
          />
          <span
            style={{
              marginTop: "clamp(6px, 1.2vh, 12px)",
              fontSize: "clamp(0.82rem, 2.4vw, 2.25rem)",
              fontWeight: 600,
              letterSpacing: "0.22em",
              color: "#111111",
              textTransform: "uppercase",
              lineHeight: 1,
              whiteSpace: "nowrap",
            }}
          >
            HOROS
          </span>
        </div>

        {/* RIGHT: Fighter Jet (EXACT 953/1345 aspect box -> ZERO letterboxing, flames NEVER detach!) */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minWidth: 0,
          }}
        >
          <div
            ref={jetWrapRef}
            style={{
              position: "relative",
              width: "min(30vw, 42vh, 430px)",
              aspectRatio: "953 / 1345",
              willChange: "transform, opacity",
              transformStyle: "preserve-3d",
              filter: "url(#horos-jet-motion-blur)",
            }}
          >
            {/* Attached twin afterburner canvas: locked pixel-perfectly to exact nozzle lips on ALL screens */}
            <canvas
              ref={jetFlameCanvasRef}
              style={{
                position: "absolute",
                left: 0,
                top: "-40%",
                width: "100%",
                height: "62%",
                pointerEvents: "none",
                zIndex: 0,
              }}
            />

            <img
              src="/images/horos-jet-clean.png"
              alt="HOROS Fighter Jet"
              draggable={false}
              style={{
                position: "relative",
                zIndex: 1,
                width: "100%",
                height: "100%",
                objectFit: "contain",
                transform: "rotate(180deg)",
                mixBlendMode: "multiply",
                display: "block",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );

  if (usePortal) {
    if (!mounted) return null;
    return createPortal(content, document.body);
  }

  return content;
}
