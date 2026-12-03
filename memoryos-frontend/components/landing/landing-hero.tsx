"use client";

import React, { useEffect, useRef } from "react";

interface LandingHeroProps {
  onLaunchPrompt?: (params: unknown) => void;
  dark?: boolean;
}

interface CfdFlowCanvasProps {
  variant: "intake" | "wake";
}

function CfdFlowCanvas({ variant }: CfdFlowCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frameId = 0;
    let time = variant === "intake" ? 0 : 2.4;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w <= 0 || h <= 0) {
        frameId = requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, w, h);

      // Base deep aerodynamic pressure field gradient
      const bgGrad =
        variant === "intake"
          ? ctx.createLinearGradient(0, 0, w, h)
          : ctx.createLinearGradient(w, 0, 0, h);

      if (variant === "intake") {
        bgGrad.addColorStop(0, "rgba(10, 26, 92, 0.25)");
        bgGrad.addColorStop(0.52, "rgba(18, 52, 165, 0.58)");
        bgGrad.addColorStop(0.78, "rgba(217, 102, 31, 0.52)");
        bgGrad.addColorStop(1, "rgba(240, 178, 74, 0.35)");
      } else {
        bgGrad.addColorStop(0, "rgba(14, 34, 118, 0.28)");
        bgGrad.addColorStop(0.45, "rgba(22, 64, 178, 0.52)");
        bgGrad.addColorStop(0.76, "rgba(212, 86, 36, 0.5)");
        bgGrad.addColorStop(1, "rgba(232, 168, 68, 0.34)");
      }

      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Animated high-pressure / shockwave contour ribbons
      const ribbonCount = 5;
      for (let i = 0; i < ribbonCount; i++) {
        const phase = time * 0.9 + i * 0.7;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 8) {
          const normX = x / w;
          const wave =
            Math.sin(normX * 4.5 - phase) * (h * 0.045) +
            Math.cos(normX * 2.2 + phase * 0.6) * (h * 0.025);
          const baseY =
            variant === "intake"
              ? h * (0.48 + i * 0.095) - normX * h * 0.14
              : h * (0.36 + i * 0.11) + normX * h * 0.16;
          const y = baseY + wave;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle =
          i === 2
            ? "rgba(255, 142, 60, 0.55)"
            : i === 3
              ? "rgba(255, 196, 92, 0.42)"
              : "rgba(120, 185, 255, 0.28)";
        ctx.lineWidth = i === 2 ? 2 : 1.1;
        ctx.stroke();
      }

      // Flowing velocity streamlines / particles
      const particleCount = 26;
      for (let p = 0; p < particleCount; p++) {
        const speed = 0.22 + (p % 5) * 0.06;
        const progress = ((time * speed + p * 0.17) % 1 + 1) % 1;
        const px = progress * w;
        const lane = ((p * 37) % 100) / 100;
        const py =
          lane * h +
          Math.sin(progress * Math.PI * 2 + p) * (h * 0.035);

        const tailLen = 18 + (p % 4) * 6;
        const grad = ctx.createLinearGradient(px - tailLen, py, px, py);
        grad.addColorStop(0, "rgba(255, 255, 255, 0)");
        grad.addColorStop(
          1,
          lane > 0.62 ? "rgba(255, 188, 102, 0.75)" : "rgba(150, 210, 255, 0.7)"
        );

        ctx.beginPath();
        ctx.moveTo(px - tailLen, py);
        ctx.lineTo(px, py);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      time += 0.016;
      frameId = requestAnimationFrame(draw);
    };

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      draw();
      cancelAnimationFrame(frameId);
    } else {
      frameId = requestAnimationFrame(draw);
    }

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frameId);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="w-full h-full block"
    />
  );
}

export function LandingHero({}: LandingHeroProps) {
  return (
    <section className="relative w-full min-h-[calc(100vh-84px)] mt-[84px] flex items-center overflow-hidden bg-[#151515] text-[#F0EFE2] font-sans">
      {/* Full-Width Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
      >
        <source src="/video/areo-probe001.mp4" type="video/mp4" />
      </video>

      {/* Subtle Scrim Keeping Center Subject Clear */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/15 to-black/65 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/55 via-transparent to-black/50 pointer-events-none"
      />

      {/* CFD Pressure-Flow Inspection Overlay Boxes (Desktop) */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-0 z-[5] pointer-events-none max-w-[1440px] mx-auto"
      >
        {/* Box 1: Left-Center Pressure Field */}
        <div className="absolute left-[20%] top-[24%] w-[260px] xl:w-[310px]">
          <div className="h-[220px] xl:h-[250px] border border-white/25 bg-black/10 backdrop-blur-[1px] overflow-hidden">
            <CfdFlowCanvas variant="intake" />
          </div>
          <div className="mt-2.5 font-mono text-[9px] xl:text-[10px] leading-[1.55] tracking-[0.08em] uppercase text-[#d8d7cd]/85">
            <div>PRESSURE COEFF &nbsp;Cp -0.84 / 1.18</div>
            <div>PRESSURE RECOVERY &nbsp;0.97</div>
            <div>MASS FLOW RATIO &nbsp;0.72</div>
          </div>
        </div>

        {/* Box 2: Right-Lower Wake & Aerodynamic Coefficients */}
        <div className="absolute left-[54%] bottom-[6%] w-[220px] xl:w-[250px]">
          <div className="h-[190px] xl:h-[220px] border border-white/20 bg-black/10 backdrop-blur-[1px] overflow-hidden">
            <CfdFlowCanvas variant="wake" />
          </div>
          <div className="mt-2 font-mono text-[9px] xl:text-[10px] leading-[1.55] tracking-[0.08em] uppercase text-[#d8d7cd]/85">
            <div>LIFT / DRAG &nbsp;Cl 1.14 / Cd 0.042</div>
            <div>AEROPROBE-1 &nbsp;M 0.78 · Re 6.4e6</div>
          </div>
        </div>
      </div>

      {/* Left Heading + Right Subheading Split */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Short 2-Line Editorial Headline */}
          <div className="lg:col-span-6">
            <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl xl:text-[68px] font-normal tracking-[-0.03em] leading-[1.02] text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)]">
              World Models.
              <br />
              Physical Reality.
            </h1>
          </div>

          {/* Right: Clean 2-Paragraph Lab Thesis */}
          <div className="lg:col-span-5 lg:col-start-8 space-y-4">
            <p className="font-sans text-[14px] sm:text-[15px] leading-[1.6] text-[#F0EFE2]/95 font-normal drop-shadow-[0_1px_10px_rgba(0,0,0,0.5)]">
              HOROS is a frontier AI research lab building spatial intelligence
              (MANIFOLD), embodied robotics (IMPULSE), humanoid physical
              prediction (PROBE-1), and aircraft aerodynamics (AEROPROBE-1).
            </p>
            <p className="font-sans text-[14px] sm:text-[15px] leading-[1.6] text-[#F0EFE2]/85 font-normal drop-shadow-[0_1px_10px_rgba(0,0,0,0.5)]">
              Understand space. Act in reality. Predict physics—powered by
              shared, reproducible research infrastructure.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
