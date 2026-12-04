"use client";

import React, { useEffect, useRef } from "react";
import { ProtectedVideo } from "@/components/landing/protected-video";

interface LandingHeroProps {
  onLaunchPrompt?: (params: unknown) => void;
  dark?: boolean;
}

const SAMPLE_W = 160;
const SAMPLE_H = 90;
const BOX_SIZE_PX = 230;

// Scientific CFD colormap matching thermal air-speed / pressure visualization:
// deep cobalt blue -> steel blue -> muted violet -> coral red -> amber -> warm yellow
function cfdColormap(t: number): [number, number, number] {
  const c = Math.max(0, Math.min(1, t));
  if (c < 0.28) {
    const k = c / 0.28;
    return [
      Math.round(24 + 28 * k),
      Math.round(44 + 46 * k),
      Math.round(108 + 68 * k),
    ];
  }
  if (c < 0.52) {
    const k = (c - 0.28) / 0.24;
    return [
      Math.round(52 + 86 * k),
      Math.round(90 + 18 * k),
      Math.round(176 - 16 * k),
    ];
  }
  if (c < 0.74) {
    const k = (c - 0.52) / 0.22;
    return [
      Math.round(138 + 94 * k),
      Math.round(108 - 18 * k),
      Math.round(160 - 102 * k),
    ];
  }
  const k = (c - 0.74) / 0.26;
  return [
    Math.round(232 + 20 * k),
    Math.round(90 + 132 * k),
    Math.round(58 + 44 * k),
  ];
}

export function LandingHero({ }: LandingHeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hoverRef = useRef<{ active: boolean; x: number; y: number }>({
    active: false,
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const offscreen = document.createElement("canvas");
    offscreen.width = SAMPLE_W;
    offscreen.height = SAMPLE_H;
    const offCtx = offscreen.getContext("2d", { willReadFrequently: true });

    const heatCanvas = document.createElement("canvas");
    heatCanvas.width = SAMPLE_W;
    heatCanvas.height = SAMPLE_H;
    const heatCtx = heatCanvas.getContext("2d");

    const ctx = canvas.getContext("2d");
    if (!offCtx || !heatCtx || !ctx) return;

    let prevLuma: Float32Array | null = null;
    let smokeTarget = { x: 0.5, y: 0.5, energy: 0.72 };
    let smoothBox = { x: 0, y: 0, initialized: false };
    let smoothEnergy = 0.72;
    let hoverOpacity = 0;
    let rafId = 0;
    let lastSampleTime = 0;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.max(1, Math.round(rect.width * dpr));
      const targetH = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const processFrame = (frame: Uint8ClampedArray) => {
      const total = SAMPLE_W * SAMPLE_H;
      const luma = new Float32Array(total);
      const heatImg = heatCtx.createImageData(SAMPLE_W, SAMPLE_H);
      const heatData = heatImg.data;

      let weightedX = 0;
      let weightedY = 0;
      let weightSum = 0;

      for (let i = 0; i < total; i++) {
        const idx = i * 4;
        const r = frame[idx];
        const g = frame[idx + 1];
        const b = frame[idx + 2];
        const y = 0.299 * r + 0.587 * g + 0.114 * b;
        luma[i] = y;

        const maxC = Math.max(r, g, b);
        const minC = Math.min(r, g, b);
        const chroma = maxC - minC;
        const delta = prevLuma ? Math.abs(y - prevLuma[i]) : 0;

        // Smoke / aerodynamic vapor has high brightness, low color saturation, plus motion
        const smokeBias = y > 110 && chroma < 55 ? (y - 110) / 145 : 0;
        const fieldVal = Math.min(
          1,
          (y / 255) * 0.52 + smokeBias * 0.38 + (delta / 36) * 0.25,
        );

        const [hr, hg, hb] = cfdColormap(fieldVal);
        heatData[idx] = hr;
        heatData[idx + 1] = hg;
        heatData[idx + 2] = hb;
        heatData[idx + 3] = 242;

        // Accumulate single strongest smoke centroid
        const w = smokeBias * 0.8 + (delta > 10 ? delta / 40 : 0);
        if (w > 0.28) {
          const px = (i % SAMPLE_W) / SAMPLE_W;
          const py = Math.floor(i / SAMPLE_W) / SAMPLE_H;
          weightedX += px * w;
          weightedY += py * w;
          weightSum += w;
        }
      }

      prevLuma = luma;
      heatCtx.putImageData(heatImg, 0, 0);

      if (weightSum > 4) {
        smokeTarget = {
          x: weightedX / weightSum,
          y: weightedY / weightSum,
          energy: Math.min(0.98, 0.45 + weightSum / 900),
        };
      }
    };

    const drawSingleHeatmapBox = () => {
      const cw = canvas.width;
      const ch = canvas.height;
      ctx.clearRect(0, 0, cw, ch);

      const targetOpacity = hoverRef.current.active ? 1 : 0;
      hoverOpacity += (targetOpacity - hoverOpacity) * 0.12;
      if (hoverOpacity < 0.01) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const boxSize = BOX_SIZE_PX * dpr;

      const vw = video.videoWidth || SAMPLE_W;
      const vh = video.videoHeight || SAMPLE_H;
      const scale = Math.max(cw / vw, ch / vh);
      const drawW = vw * scale;
      const drawH = vh * scale;
      const offsetX = (cw - drawW) / 2;
      const offsetY = (ch - drawH) / 2;

      // Target position blends cursor hover with the detected smoke centroid
      const cursorX = hoverRef.current.x * dpr;
      const cursorY = hoverRef.current.y * dpr;
      const smokeX = offsetX + smokeTarget.x * drawW;
      const smokeY = offsetY + smokeTarget.y * drawH;

      const targetCenterX = cursorX * 0.72 + smokeX * 0.28;
      const targetCenterY = cursorY * 0.72 + smokeY * 0.28;

      if (!smoothBox.initialized) {
        smoothBox = { x: targetCenterX, y: targetCenterY, initialized: true };
      } else {
        smoothBox.x += (targetCenterX - smoothBox.x) * 0.1;
        smoothBox.y += (targetCenterY - smoothBox.y) * 0.1;
      }
      smoothEnergy += (smokeTarget.energy - smoothEnergy) * 0.08;

      const bx = Math.max(
        16 * dpr,
        Math.min(cw - boxSize - 16 * dpr, smoothBox.x - boxSize / 2),
      );
      const by = Math.max(
        16 * dpr,
        Math.min(ch - boxSize - 44 * dpr, smoothBox.y - boxSize / 2),
      );

      ctx.save();
      ctx.globalAlpha = hoverOpacity;

      // Render smooth CFD heatmap strictly inside the single tracked box
      ctx.save();
      ctx.beginPath();
      ctx.rect(bx, by, boxSize, boxSize);
      ctx.clip();

      ctx.filter = `blur(${Math.round(3 * dpr)}px)`;
      ctx.drawImage(heatCanvas, offsetX, offsetY, drawW, drawH);
      ctx.restore();

      // Crisp 1px white inspection border
      ctx.strokeStyle = "rgba(255, 255, 255, 0.88)";
      ctx.lineWidth = 1.2 * dpr;
      ctx.strokeRect(bx, by, boxSize, boxSize);

      // Telemetry readout directly below the single box
      ctx.font = `500 ${Math.round(10 * dpr)}px monospace`;
      ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
      ctx.fillText("AERODYNAMIC FLOW FIELD", bx, by + boxSize + 16 * dpr);
      ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
      ctx.fillText(
        `SMOKE DENSITY · ${Math.round(smoothEnergy * 100)}%`,
        bx,
        by + boxSize + 30 * dpr,
      );

      ctx.restore();
    };

    const loop = (now: number) => {
      rafId = requestAnimationFrame(loop);
      if (video.readyState < 2 || video.paused) return;

      if (hoverRef.current.active && now - lastSampleTime >= 50) {
        lastSampleTime = now;
        try {
          offCtx.drawImage(video, 0, 0, SAMPLE_W, SAMPLE_H);
          const img = offCtx.getImageData(0, 0, SAMPLE_W, SAMPLE_H).data;
          processFrame(img);
        } catch {
          // Ignore transient readback issues
        }
      }
      drawSingleHeatmapBox();
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    hoverRef.current = {
      active: true,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handleMouseLeave = () => {
    hoverRef.current.active = false;
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="horos-media-banner group relative w-full min-h-[calc(100vh-84px)] mt-[84px] flex items-center overflow-hidden bg-[#151515] text-[#FFFFFF] font-sans"
    >
      {/* Full-Width Background Video */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <ProtectedVideo
          externalRef={videoRef}
          src="/video/areo-probe001.mp4"
          preload="auto"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Single Hover-Activated CFD Smoke Heatmap Blob Tracker */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none z-[2]"
      />

      {/* Subtle Scrim Keeping Center Subject Clear */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/15 to-black/65 pointer-events-none z-[3]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/55 via-transparent to-black/50 pointer-events-none z-[3]"
      />

      {/* Left Heading + Right Subheading Split */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Short 2-Line Editorial Headline */}
          <div className="lg:col-span-6">
            <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl xl:text-[68px] font-normal tracking-[-0.03em] leading-[1.02] text-white">
              World Models.
              <br />
              <span className="horos-heatmap-hover-text transition-colors duration-300">
                Physical Reality.
              </span>
            </h1>
          </div>

          {/* Right: Clean Single-Block Lab Thesis */}
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="font-sans text-[15px] sm:text-[16px] leading-[1.65] text-white/95 font-normal">
              HOROS is a frontier AI research lab building specialized world
              models for spatial intelligence, embodied robotics, humanoid
              dynamics, and aircraft aerodynamics, powered by shared,
              reproducible research infrastructure.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
