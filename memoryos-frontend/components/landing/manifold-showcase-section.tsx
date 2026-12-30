"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ProtectedVideo } from "@/components/landing/protected-video";
import {
  HEATMAP_COLORS,
  PixelMatrixBackdrop,
  SplitPixelButton,
} from "@/components/editorial/heatmap-primitives";
import {
  Activity,
  ArrowRight,
  Bot,
  Box,
  Compass,
  Cpu,
  Gauge,
  Globe,
  Layers,
  ShieldCheck,
  Wind,
} from "lucide-react";

type ProgramId = "manifold" | "impulse" | "probe1" | "aeroprobe1";

const RAIL_ITEMS: { id: ProgramId; label: string; color: string }[] = [
  { id: "manifold", label: "MANIFOLD", color: HEATMAP_COLORS[0] },
  { id: "impulse", label: "IMPULSE", color: HEATMAP_COLORS[1] },
  { id: "probe1", label: "PROBE-1", color: HEATMAP_COLORS[2] },
  { id: "aeroprobe1", label: "AEROPROBE-1", color: HEATMAP_COLORS[5] },
];

interface ModelFrameProps {
  experimentId: string;
  experimentLabel: string;
  accentColor: string;
  videoSrc: string;
  videoClassName?: string;
  viewportClassName?: string;
  trimEndSeconds?: number;
  headerControls?: React.ReactNode;
}

function ModelFrame({
  experimentId,
  experimentLabel,
  accentColor,
  videoSrc,
  videoClassName = "w-full h-full object-cover object-center",
  viewportClassName = "aspect-[21/9]",
  trimEndSeconds = 0,
  headerControls,
}: ModelFrameProps) {
  const handleTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    if (!trimEndSeconds) return;
    const video = e.currentTarget;
    if (
      Number.isFinite(video.duration) &&
      video.duration > trimEndSeconds &&
      video.currentTime >= video.duration - trimEndSeconds
    ) {
      video.currentTime = 0;
      void video.play();
    }
  };

  return (
    <div
      className="relative border bg-white dark:bg-[#0b0b0b] overflow-hidden"
      style={{ borderColor: `${accentColor}45` }}
    >
      <PixelMatrixBackdrop tone="auto" className="opacity-45" />
      {/* Precision Corner Node Ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-[2px] -left-[2px] w-[5px] h-[5px] z-20"
        style={{ backgroundColor: accentColor }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-[2px] -right-[2px] w-[5px] h-[5px] z-20"
        style={{ backgroundColor: accentColor }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[2px] -left-[2px] w-[5px] h-[5px] z-20"
        style={{ backgroundColor: accentColor }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[2px] -right-[2px] w-[5px] h-[5px] z-20"
        style={{ backgroundColor: accentColor }}
      />

      {/* Flush Instrument Header Bar Connected to Video */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-3.5 min-h-[38px] border-b border-black/10 dark:border-white/10 bg-[#fafafa] dark:bg-[#121212]">
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#71717a] dark:text-[#8e8e86]">
          <span
            className="w-1.5 h-1.5 shrink-0"
            style={{ backgroundColor: accentColor }}
          />
          <span className="text-[#111111] dark:text-[#FFFFFF] font-medium">
            {experimentId}
          </span>
          <span className="text-black/20 dark:text-[#4a4a44]">·</span>
          <span className="hidden sm:inline text-[#71717a] dark:text-[#7e7e76]">
            {experimentLabel}
          </span>
        </div>

        {headerControls && (
          <div className="flex items-center -mr-3.5">{headerControls}</div>
        )}
      </div>

      {/* Unobstructed Video Viewport */}
      <div
        className={`relative ${viewportClassName} w-full bg-[#0b0b0b] overflow-hidden`}
      >
        <ProtectedVideo
          src={videoSrc}
          loop={!trimEndSeconds}
          preload="metadata"
          onTimeUpdate={handleTimeUpdate}
          className={videoClassName}
        />
      </div>

      {/* Subtle 2px Animated Heatmap Hairline */}
      <div className="h-[2px] w-full horos-heatmap-line opacity-80" />
    </div>
  );
}

export function ManifoldShowcaseSection() {
  const [activeProgram, setActiveProgram] = useState<ProgramId>("manifold");
  const [manifoldVideo, setManifoldVideo] = useState<
    "/video/spatial.mp4" | "/video/spatial2.mp4"
  >("/video/spatial.mp4");

  useEffect(() => {
    const ids: ProgramId[] = ["manifold", "impulse", "probe1", "aeroprobe1"];
    const elements = ids
      .map((id) => document.getElementById(`showcase-${id}`))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const raw = entry.target.id.replace("showcase-", "") as ProgramId;
            setActiveProgram(raw);
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToBlock = (id: ProgramId) => {
    setActiveProgram(id);
    const el = document.getElementById(`showcase-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative w-full bg-[#151515] text-[#FFFFFF] font-sans">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[152px_1fr] items-start">
          {/* Left Sticky Gutter Rail */}
          <div className="lg:sticky lg:top-28 pt-12 lg:pt-16 pb-6 flex lg:flex-col gap-3 font-mono text-[10px] tracking-[0.08em] uppercase">
            {RAIL_ITEMS.map((item) => {
              const isActive = activeProgram === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToBlock(item.id)}
                  className={`text-left pl-3 py-0.5 border-l-2 transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#111111] dark:text-[#FFFFFF] font-medium"
                      : "border-transparent text-[#71717a] dark:text-[#5f5f58] hover:text-[#111111] dark:hover:text-[#a8a79c]"
                  }`}
                  style={{
                    borderLeftColor: isActive ? item.color : "transparent",
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Main Content Column */}
          <div className="flex flex-col">
            {/* ============================================================
                1. MANIFOLD — Spatial World Model
               ============================================================ */}
            <div
              id="showcase-manifold"
              className="scroll-mt-24 lg:px-10 py-14 lg:py-20 flex flex-col gap-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
                <div className="max-w-[540px]">
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] uppercase text-[#71717a] dark:text-[#9e9e94] mb-3">
                    <span className="inline-flex items-center justify-center w-4 h-4 horos-heatmap-line text-[#0a0a0a] font-semibold text-[9px]">
                      1
                    </span>
                    <span>MANIFOLD</span>
                  </div>
                  <p className="group font-sans text-[17px] sm:text-[19px] leading-[1.42] font-normal text-[#52525b] dark:text-[#888]">
                    <span className="text-[#111111] dark:text-[#FFFFFF] horos-heatmap-hover-text transition-colors duration-300 cursor-default">
                      Spatial intelligence for persistent 3D worlds.
                    </span>{" "}
                    Reconstruct, represent, and reason about 3D environments
                    from calibrated multi-view images, video, depth, and camera
                    poses.
                  </p>
                </div>

                <SplitPixelButton
                  href="/models/manifold-001"
                  label="Explore MANIFOLD"
                  variant="chevron"
                  className="shrink-0"
                />
              </div>

              <ModelFrame
                experimentId="MANIFOLD-001"
                experimentLabel="Spatial Reconstruction"
                accentColor={HEATMAP_COLORS[0]}
                videoSrc={manifoldVideo}
                videoClassName="w-full h-full object-cover object-center scale-[1.15] origin-top-left"
                headerControls={
                  <div className="flex items-center border-l border-black/10 dark:border-white/10">
                    <button
                      type="button"
                      onClick={() => setManifoldVideo("/video/spatial.mp4")}
                      className={`relative px-3.5 h-[38px] font-mono text-[10px] tracking-[0.06em] uppercase transition-colors cursor-pointer border-r border-black/10 dark:border-white/10 ${
                        manifoldVideo === "/video/spatial.mp4"
                          ? "bg-[#151515] horos-on-dark-text"
                          : "text-[#71717a] dark:text-[#7e7e76] hover:text-[#111111] dark:hover:text-[#FFFFFF]"
                      }`}
                      style={
                        manifoldVideo === "/video/spatial.mp4"
                          ? { color: "#FFFFFF" }
                          : undefined
                      }
                    >
                      01 Reconstruct
                    </button>
                    <button
                      type="button"
                      onClick={() => setManifoldVideo("/video/spatial2.mp4")}
                      className={`relative px-3.5 h-[38px] font-mono text-[10px] tracking-[0.06em] uppercase transition-colors cursor-pointer ${
                        manifoldVideo === "/video/spatial2.mp4"
                          ? "bg-[#151515] horos-on-dark-text"
                          : "text-[#71717a] dark:text-[#7e7e76] hover:text-[#111111] dark:hover:text-[#FFFFFF]"
                      }`}
                      style={
                        manifoldVideo === "/video/spatial2.mp4"
                          ? { color: "#FFFFFF" }
                          : undefined
                      }
                    >
                      02 Scene Memory
                    </button>
                  </div>
                }
              />

              {/* 3 Interactive Columns */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
                <button
                  type="button"
                  onClick={() => setManifoldVideo("/video/spatial.mp4")}
                  className={`text-left border-t-2 pt-4 flex flex-col gap-2 transition-colors cursor-pointer ${
                    manifoldVideo === "/video/spatial.mp4"
                      ? "border-[#2563eb]"
                      : "border-black/10 dark:border-white/15 hover:border-[#2563eb]/60"
                  }`}
                >
                  <span className="font-mono text-[10px]" style={{ color: HEATMAP_COLORS[0] }}>01</span>
                  <div className="flex items-center gap-2 text-[#111111] dark:text-[#FFFFFF]">
                    <Box size={14} style={{ color: HEATMAP_COLORS[0] }} />
                    <span className="font-sans text-[13px] font-medium">
                      3D Scene Reconstruction
                    </span>
                  </div>
                  <p className="font-sans text-[12px] text-[#52525b] dark:text-[#7e7e76] leading-relaxed">
                    Estimate scene geometry, depth, camera pose, and object
                    locations across held-out environments.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setManifoldVideo("/video/spatial2.mp4")}
                  className={`text-left border-t-2 pt-4 flex flex-col gap-2 transition-colors cursor-pointer ${
                    manifoldVideo === "/video/spatial2.mp4"
                      ? "border-[#2563eb]"
                      : "border-black/10 dark:border-white/15 hover:border-[#2563eb]/60"
                  }`}
                >
                  <span className="font-mono text-[10px]" style={{ color: HEATMAP_COLORS[0] }}>02</span>
                  <div className="flex items-center gap-2 text-[#111111] dark:text-[#FFFFFF]">
                    <Compass size={14} style={{ color: HEATMAP_COLORS[0] }} />
                    <span className="font-sans text-[13px] font-medium">
                      Persistent Scene Memory
                    </span>
                  </div>
                  <p className="font-sans text-[12px] text-[#52525b] dark:text-[#7e7e76] leading-relaxed">
                    Preserve object identity, spatial relationships, and
                    consistency across viewpoints and controlled edits.
                  </p>
                </button>

                <div className="border-t border-black/10 dark:border-white/15 hover:border-[#2563eb]/60 pt-4 flex flex-col gap-2 transition-colors">
                  <span className="font-mono text-[10px] text-[#71717a] dark:text-[#6f6f68]">03</span>
                  <div className="flex items-center gap-2 text-[#111111] dark:text-[#FFFFFF]">
                    <Layers size={14} style={{ color: HEATMAP_COLORS[0] }} />
                    <span className="font-sans text-[13px] font-medium">
                      Hybrid Representation
                    </span>
                  </div>
                  <p className="font-sans text-[12px] text-[#52525b] dark:text-[#7e7e76] leading-relaxed">
                    Gaussian splats for rendering, meshes or SDFs for explicit
                    geometry queries, and scene graphs.
                  </p>
                </div>
              </div>
            </div>

            {/* ============================================================
                2. IMPULSE — General-Purpose Robotic Intelligence
               ============================================================ */}
            <div
              id="showcase-impulse"
              className="scroll-mt-24 lg:px-10 py-14 lg:py-20 flex flex-col gap-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
                <div className="max-w-[540px]">
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] uppercase text-[#71717a] dark:text-[#9e9e94] mb-3">
                    <span className="inline-flex items-center justify-center w-4 h-4 horos-heatmap-line text-[#0a0a0a] font-semibold text-[9px]">
                      2
                    </span>
                    <span>IMPULSE</span>
                  </div>
                  <p className="group font-sans text-[17px] sm:text-[19px] leading-[1.42] font-normal text-[#52525b] dark:text-[#888]">
                    <span className="text-[#111111] dark:text-[#FFFFFF] horos-heatmap-hover-text transition-colors duration-300 cursor-default">
                      General-purpose robotic intelligence across embodiments.
                    </span>{" "}
                    Understand task instructions and multimodal observations,
                    select and sequence skills, and produce executable robot
                    actions.
                  </p>
                </div>

                <SplitPixelButton
                  href="/models/impulse-001"
                  label="Explore IMPULSE"
                  variant="edge-bar"
                  className="shrink-0"
                />
              </div>

              <ModelFrame
                experimentId="IMPULSE-001"
                experimentLabel="Embodied Control"
                accentColor={HEATMAP_COLORS[1]}
                videoSrc="/video/impulse-001.mp4"
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
                <div className="border-t border-black/10 dark:border-white/15 hover:border-[#06b6d4]/60 pt-4 flex flex-col gap-2 transition-colors">
                  <span className="font-mono text-[10px]" style={{ color: HEATMAP_COLORS[1] }}>01</span>
                  <div className="flex items-center gap-2 text-[#111111] dark:text-[#FFFFFF]">
                    <Bot size={14} style={{ color: HEATMAP_COLORS[1] }} />
                    <span className="font-sans text-[13px] font-medium">
                      Hierarchical Skill Planning
                    </span>
                  </div>
                  <p className="font-sans text-[12px] text-[#52525b] dark:text-[#7e7e76] leading-relaxed">
                    Decompose natural-language tasks into reaching, grasping,
                    navigation, and balance-aware skills.
                  </p>
                </div>

                <div className="border-t border-black/10 dark:border-white/15 hover:border-[#06b6d4]/60 pt-4 flex flex-col gap-2 transition-colors">
                  <span className="font-mono text-[10px]" style={{ color: HEATMAP_COLORS[1] }}>02</span>
                  <div className="flex items-center gap-2 text-[#111111] dark:text-[#FFFFFF]">
                    <Cpu size={14} style={{ color: HEATMAP_COLORS[1] }} />
                    <span className="font-sans text-[13px] font-medium">
                      Embodiment-Aware Interface
                    </span>
                  </div>
                  <p className="font-sans text-[12px] text-[#52525b] dark:text-[#7e7e76] leading-relaxed">
                    Respect robot morphology, kinematics, action conventions,
                    and actuator safety constraints.
                  </p>
                </div>

                <div className="border-t border-black/10 dark:border-white/15 hover:border-[#06b6d4]/60 pt-4 flex flex-col gap-2 transition-colors">
                  <span className="font-mono text-[10px]" style={{ color: HEATMAP_COLORS[1] }}>03</span>
                  <div className="flex items-center gap-2 text-[#111111] dark:text-[#FFFFFF]">
                    <ShieldCheck size={14} style={{ color: HEATMAP_COLORS[1] }} />
                    <span className="font-sans text-[13px] font-medium">
                      Closed-Loop Recovery
                    </span>
                  </div>
                  <p className="font-sans text-[12px] text-[#52525b] dark:text-[#7e7e76] leading-relaxed">
                    Monitor execution, adapt to changing observations, and
                    recover from controlled failures.
                  </p>
                </div>
              </div>
            </div>

            {/* ============================================================
                3. PROBE-1 — Humanoid Physical World Model
               ============================================================ */}
            <div
              id="showcase-probe1"
              className="scroll-mt-24 lg:px-10 py-14 lg:py-20 flex flex-col gap-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
                <div className="max-w-[540px]">
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] uppercase text-[#71717a] dark:text-[#9e9e94] mb-3">
                    <span className="inline-flex items-center justify-center w-4 h-4 horos-heatmap-line text-[#0a0a0a] font-semibold text-[9px]">
                      3
                    </span>
                    <span>PROBE-1</span>
                  </div>
                  <p className="group font-sans text-[17px] sm:text-[19px] leading-[1.42] font-normal text-[#52525b] dark:text-[#888]">
                    <span className="text-[#111111] dark:text-[#FFFFFF] horos-heatmap-hover-text transition-colors duration-300 cursor-default">
                      Action-conditioned physical prediction for humanoids.
                    </span>{" "}
                    Estimate future pose, joint states, contact transitions,
                    forces, and failure risk before an action is executed.
                  </p>
                </div>

                <SplitPixelButton
                  href="/models/probe-1-001"
                  label="Explore PROBE-1"
                  variant="chevron"
                  className="shrink-0"
                />
              </div>

              <ModelFrame
                experimentId="PROBE-1-001"
                experimentLabel="Physical Prediction"
                accentColor={HEATMAP_COLORS[2]}
                videoSrc="/video/probe-1.mp4"
                videoClassName="w-full h-full object-contain object-center"
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
                <div className="border-t border-black/10 dark:border-white/15 hover:border-[#75bf00]/60 pt-4 flex flex-col gap-2 transition-colors">
                  <span className="font-mono text-[10px]" style={{ color: HEATMAP_COLORS[2] }}>01</span>
                  <div className="flex items-center gap-2 text-[#111111] dark:text-[#FFFFFF]">
                    <Activity size={14} style={{ color: HEATMAP_COLORS[2] }} />
                    <span className="font-sans text-[13px] font-medium">
                      Contact &amp; Force Forecasting
                    </span>
                  </div>
                  <p className="font-sans text-[12px] text-[#52525b] dark:text-[#7e7e76] leading-relaxed">
                    Predict foot, hand, and object contact transitions,
                    force/torque behavior, and slip risk over horizon H.
                  </p>
                </div>

                <div className="border-t border-black/10 dark:border-white/15 hover:border-[#75bf00]/60 pt-4 flex flex-col gap-2 transition-colors">
                  <span className="font-mono text-[10px]" style={{ color: HEATMAP_COLORS[2] }}>02</span>
                  <div className="flex items-center gap-2 text-[#111111] dark:text-[#FFFFFF]">
                    <Gauge size={14} style={{ color: HEATMAP_COLORS[2] }} />
                    <span className="font-sans text-[13px] font-medium">
                      Calibrated Uncertainty
                    </span>
                  </div>
                  <p className="font-sans text-[12px] text-[#52525b] dark:text-[#7e7e76] leading-relaxed">
                    Estimate uncertainty over future trajectories so unfamiliar
                    contacts and disturbances are flagged early.
                  </p>
                </div>

                <div className="border-t border-black/10 dark:border-white/15 hover:border-[#75bf00]/60 pt-4 flex flex-col gap-2 transition-colors">
                  <span className="font-mono text-[10px]" style={{ color: HEATMAP_COLORS[2] }}>03</span>
                  <div className="flex items-center gap-2 text-[#111111] dark:text-[#FFFFFF]">
                    <ShieldCheck size={14} style={{ color: HEATMAP_COLORS[2] }} />
                    <span className="font-sans text-[13px] font-medium">
                      Pre-Execution Safety
                    </span>
                  </div>
                  <p className="font-sans text-[12px] text-[#52525b] dark:text-[#7e7e76] leading-relaxed">
                    Evaluate candidate IMPULSE actions against physical
                    consequences before committing on hardware.
                  </p>
                </div>
              </div>
            </div>

            {/* ============================================================
                4. AEROPROBE-1 — Aircraft Aerodynamics World Model
               ============================================================ */}
            <div
              id="showcase-aeroprobe1"
              className="scroll-mt-24 lg:px-10 py-14 lg:py-20 flex flex-col gap-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
                <div className="max-w-[540px]">
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] uppercase text-[#71717a] dark:text-[#9e9e94] mb-3">
                    <span className="inline-flex items-center justify-center w-4 h-4 horos-heatmap-line text-[#0a0a0a] font-semibold text-[9px]">
                      4
                    </span>
                    <span>AEROPROBE-1</span>
                  </div>
                  <p className="group font-sans text-[17px] sm:text-[19px] leading-[1.42] font-normal text-[#52525b] dark:text-[#888]">
                    <span className="text-[#111111] dark:text-[#FFFFFF] horos-heatmap-hover-text transition-colors duration-300 cursor-default">
                      Scientific ML for aircraft aerodynamic fields.
                    </span>{" "}
                    Predict pressure, velocity, lift, and drag from geometry and
                    operating conditions, validated against trusted CFD and
                    experimental evidence.
                  </p>
                </div>

                <SplitPixelButton
                  href="/models/aeroprobe-1-001"
                  label="Explore AEROPROBE-1"
                  variant="edge-bar"
                  className="shrink-0"
                />
              </div>

              <ModelFrame
                experimentId="AEROPROBE-1-001"
                experimentLabel="Aerodynamics Flow Field"
                accentColor={HEATMAP_COLORS[5]}
                videoSrc="/video/areoprobe0.1.mp4"
                viewportClassName="aspect-[21/9] max-h-[360px]"
                videoClassName="w-full h-full object-contain object-center contrast-[1.04] saturate-[1.04]"
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
                <div className="border-t border-black/10 dark:border-white/15 hover:border-[#ec4899]/60 pt-4 flex flex-col gap-2 transition-colors">
                  <span className="font-mono text-[10px]" style={{ color: HEATMAP_COLORS[5] }}>01</span>
                  <div className="flex items-center gap-2 text-[#111111] dark:text-[#FFFFFF]">
                    <Wind size={14} style={{ color: HEATMAP_COLORS[5] }} />
                    <span className="font-sans text-[13px] font-medium">
                      Flow-Field Prediction
                    </span>
                  </div>
                  <p className="font-sans text-[12px] text-[#52525b] dark:text-[#7e7e76] leading-relaxed">
                    Predict pressure and velocity distributions plus integrated
                    lift and drag across held-out airfoil geometries.
                  </p>
                </div>

                <div className="border-t border-black/10 dark:border-white/15 hover:border-[#ec4899]/60 pt-4 flex flex-col gap-2 transition-colors">
                  <span className="font-mono text-[10px]" style={{ color: HEATMAP_COLORS[5] }}>02</span>
                  <div className="flex items-center gap-2 text-[#111111] dark:text-[#FFFFFF]">
                    <Gauge size={14} style={{ color: HEATMAP_COLORS[5] }} />
                    <span className="font-sans text-[13px] font-medium">
                      Uncertainty &amp; Validity
                    </span>
                  </div>
                  <p className="font-sans text-[12px] text-[#52525b] dark:text-[#7e7e76] leading-relaxed">
                    Estimate prediction uncertainty, flag out-of-distribution
                    conditions, and define explicit validity domains.
                  </p>
                </div>

                <div className="border-t border-black/10 dark:border-white/15 hover:border-[#ec4899]/60 pt-4 flex flex-col gap-2 transition-colors">
                  <span className="font-mono text-[10px]" style={{ color: HEATMAP_COLORS[5] }}>03</span>
                  <div className="flex items-center gap-2 text-[#111111] dark:text-[#FFFFFF]">
                    <Globe size={14} style={{ color: HEATMAP_COLORS[5] }} />
                    <span className="font-sans text-[13px] font-medium">
                      Solver Provenance
                    </span>
                  </div>
                  <p className="font-sans text-[12px] text-[#52525b] dark:text-[#7e7e76] leading-relaxed">
                    Validate against SU2, OpenFOAM, and NASA Turbulence Modeling
                    Resource benchmarks with strict fidelity labels.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
