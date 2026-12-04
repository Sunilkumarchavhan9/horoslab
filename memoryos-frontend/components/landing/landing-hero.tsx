"use client";

import React, { useEffect, useRef } from "react";

interface LandingHeroProps {
  onLaunchPrompt?: (params: unknown) => void;
  dark?: boolean;
}

interface TrackedBlob {
  id: number;
  x: number;
  y: number;
  w: number;
  h: number;
  energy: number;
}

const SAMPLE_W = 96;
const SAMPLE_H = 54;
const MAX_BLOBS = 7;

export function LandingHero({}: LandingHeroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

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
    const ctx = canvas.getContext("2d");
    if (!offCtx || !ctx) return;

    let prevLuma: Float32Array | null = null;
    let tracked: TrackedBlob[] = [];
    let nextBlobId = 1;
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

    const detectBlobs = (frame: Uint8ClampedArray): TrackedBlob[] => {
      const total = SAMPLE_W * SAMPLE_H;
      const luma = new Float32Array(total);
      const active = new Uint8Array(total);

      for (let i = 0; i < total; i++) {
        const idx = i * 4;
        const y =
          0.299 * frame[idx] +
          0.587 * frame[idx + 1] +
          0.114 * frame[idx + 2];
        luma[i] = y;
        if (prevLuma) {
          const delta = Math.abs(y - prevLuma[i]);
          if (delta > 11 || (y > 185 && delta > 4)) {
            active[i] = 1;
          }
        }
      }
      prevLuma = luma;

      const visited = new Uint8Array(total);
      const rawBlobs: Omit<TrackedBlob, "id">[] = [];
      const queue = new Int32Array(total);

      for (let i = 0; i < total; i++) {
        if (!active[i] || visited[i]) continue;

        let head = 0;
        let tail = 0;
        queue[tail++] = i;
        visited[i] = 1;

        let minX = SAMPLE_W;
        let maxX = 0;
        let minY = SAMPLE_H;
        let maxY = 0;
        let count = 0;

        while (head < tail) {
          const cur = queue[head++];
          const cx = cur % SAMPLE_W;
          const cy = Math.floor(cur / SAMPLE_W);
          if (cx < minX) minX = cx;
          if (cx > maxX) maxX = cx;
          if (cy < minY) minY = cy;
          if (cy > maxY) maxY = cy;
          count++;

          const neighbors = [
            cx > 0 ? cur - 1 : -1,
            cx + 1 < SAMPLE_W ? cur + 1 : -1,
            cy > 0 ? cur - SAMPLE_W : -1,
            cy + 1 < SAMPLE_H ? cur + SAMPLE_W : -1,
          ];
          for (const nb of neighbors) {
            if (nb >= 0 && active[nb] && !visited[nb]) {
              visited[nb] = 1;
              queue[tail++] = nb;
            }
          }
        }

        if (count >= 4) {
          const bw = (maxX - minX + 2) / SAMPLE_W;
          const bh = (maxY - minY + 2) / SAMPLE_H;
          if (bw < 0.65 && bh < 0.65) {
            rawBlobs.push({
              x: minX / SAMPLE_W,
              y: minY / SAMPLE_H,
              w: Math.max(bw, 0.045),
              h: Math.max(bh, 0.055),
              energy: Math.min(1, count / 45),
            });
          }
        }
      }

      rawBlobs.sort((a, b) => b.w * b.h - a.w * a.h);
      const top = rawBlobs.slice(0, MAX_BLOBS);

      const updated: TrackedBlob[] = top.map((b) => {
        const cx = b.x + b.w / 2;
        const cy = b.y + b.h / 2;
        let match: TrackedBlob | null = null;
        let bestDist = 0.16;

        for (const prev of tracked) {
          const px = prev.x + prev.w / 2;
          const py = prev.y + prev.h / 2;
          const d = Math.hypot(cx - px, cy - py);
          if (d < bestDist) {
            bestDist = d;
            match = prev;
          }
        }

        if (match) {
          const alpha = 0.28;
          return {
            id: match.id,
            x: match.x + (b.x - match.x) * alpha,
            y: match.y + (b.y - match.y) * alpha,
            w: match.w + (b.w - match.w) * alpha,
            h: match.h + (b.h - match.h) * alpha,
            energy: match.energy + (b.energy - match.energy) * alpha,
          };
        }

        return {
          id: nextBlobId++,
          ...b,
        };
      });

      return updated;
    };

    const drawOverlay = () => {
      const cw = canvas.width;
      const ch = canvas.height;
      ctx.clearRect(0, 0, cw, ch);

      const vw = video.videoWidth || SAMPLE_W;
      const vh = video.videoHeight || SAMPLE_H;
      const scale = Math.max(cw / vw, ch / vh);
      const drawW = vw * scale;
      const drawH = vh * scale;
      const offsetX = (cw - drawW) / 2;
      const offsetY = (ch - drawH) / 2;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      // Connect nearby tracked centroids with faint flow-field hairlines
      ctx.lineWidth = 1 * dpr;
      ctx.strokeStyle = "rgba(180, 230, 255, 0.22)";
      for (let i = 0; i < tracked.length; i++) {
        const a = tracked[i];
        const ax = offsetX + (a.x + a.w / 2) * drawW;
        const ay = offsetY + (a.y + a.h / 2) * drawH;
        for (let j = i + 1; j < tracked.length; j++) {
          const b = tracked[j];
          const bx = offsetX + (b.x + b.w / 2) * drawW;
          const by = offsetY + (b.y + b.h / 2) * drawH;
          if (Math.hypot(bx - ax, by - ay) < Math.min(cw, ch) * 0.42) {
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }
      }

      // Draw crisp bounding boxes with corner ticks & ID tags
      ctx.font = `${Math.round(10 * dpr)}px monospace`;
      for (const blob of tracked) {
        const bx = offsetX + blob.x * drawW;
        const by = offsetY + blob.y * drawH;
        const bw = blob.w * drawW;
        const bh = blob.h * drawH;
        const tick = Math.min(8 * dpr, bw * 0.25, bh * 0.25);

        ctx.strokeStyle = "rgba(255, 255, 255, 0.28)";
        ctx.lineWidth = 1 * dpr;
        ctx.strokeRect(bx, by, bw, bh);

        // Corner calibration brackets
        ctx.strokeStyle = "rgba(255, 255, 255, 0.8)";
        ctx.lineWidth = 1.25 * dpr;
        ctx.beginPath();
        // Top-left
        ctx.moveTo(bx, by + tick);
        ctx.lineTo(bx, by);
        ctx.lineTo(bx + tick, by);
        // Top-right
        ctx.moveTo(bx + bw - tick, by);
        ctx.lineTo(bx + bw, by);
        ctx.lineTo(bx + bw, by + tick);
        // Bottom-left
        ctx.moveTo(bx, by + bh - tick);
        ctx.lineTo(bx, by + bh);
        ctx.lineTo(bx + tick, by + bh);
        // Bottom-right
        ctx.moveTo(bx + bw - tick, by + bh);
        ctx.lineTo(bx + bw, by + bh);
        ctx.lineTo(bx + bw, by + bh - tick);
        ctx.stroke();

        const label = `ID-${String(blob.id % 100).padStart(2, "0")} · ${blob.energy.toFixed(2)}`;
        ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
        ctx.fillText(label, bx + 2 * dpr, by - 5 * dpr);
      }
    };

    const loop = (now: number) => {
      rafId = requestAnimationFrame(loop);
      if (video.readyState < 2 || video.paused) return;

      if (now - lastSampleTime >= 75) {
        lastSampleTime = now;
        try {
          offCtx.drawImage(video, 0, 0, SAMPLE_W, SAMPLE_H);
          const img = offCtx.getImageData(0, 0, SAMPLE_W, SAMPLE_H).data;
          tracked = detectBlobs(img);
        } catch {
          // Ignore transient readback issues
        }
      }
      drawOverlay();
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <section className="horos-media-banner group relative w-full min-h-[calc(100vh-84px)] mt-[84px] flex items-center overflow-hidden bg-[#151515] text-[#FFFFFF] font-sans">
      {/* Full-Width Background Video */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
      >
        <source src="/video/areo-probe001.mp4" type="video/mp4" />
      </video>

      {/* Real-Time Blob Tracking Canvas Overlay */}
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
