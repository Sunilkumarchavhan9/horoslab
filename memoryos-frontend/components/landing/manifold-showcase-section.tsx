"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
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

const RAIL_ITEMS: { id: ProgramId; label: string }[] = [
  { id: "manifold", label: "MANIFOLD" },
  { id: "impulse", label: "IMPULSE" },
  { id: "probe1", label: "PROBE-1" },
  { id: "aeroprobe1", label: "AEROPROBE-1" },
];

interface ModelFrameProps {
  experimentId: string;
  experimentLabel: string;
  videoSrc: string;
  videoClassName?: string;
  viewportClassName?: string;
  trimEndSeconds?: number;
  headerControls?: React.ReactNode;
}

function ModelFrame({
  experimentId,
  experimentLabel,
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
    <div className="relative border border-white/10 bg-[#0b0b0b]">
      {/* Precision Corner Calibration Brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -left-px w-2.5 h-2.5 border-t border-l border-white/40 z-20"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -right-px w-2.5 h-2.5 border-t border-r border-white/40 z-20"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -left-px w-2.5 h-2.5 border-b border-l border-white/40 z-20"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -right-px w-2.5 h-2.5 border-b border-r border-white/40 z-20"
      />

      {/* Flush Instrument Header Bar Connected to Video */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 min-h-[36px] border-b border-white/10 bg-[#121212]">
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#8e8e86]">
          <span className="w-1.5 h-1.5 rounded-full horos-heatmap-line shrink-0" />
          <span className="text-[#FFFFFF]">{experimentId}</span>
          <span className="text-[#4a4a44]">·</span>
          <span className="hidden sm:inline text-[#7e7e76]">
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
        <video
          key={videoSrc}
          autoPlay
          loop={!trimEndSeconds}
          muted
          playsInline
          preload="metadata"
          onTimeUpdate={handleTimeUpdate}
          className={videoClassName}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      </div>

      {/* Subtle 2px Animated Heatmap Hairline */}
      <div className="h-[2px] w-full horos-heatmap-line opacity-75" />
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
                  className={`text-left pl-3 py-0.5 border-l transition-colors cursor-pointer ${
                    isActive
                      ? "border-[#FFFFFF] text-[#FFFFFF]"
                      : "border-transparent text-[#5f5f58] hover:text-[#a8a79c]"
                  }`}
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
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#9e9e94] mb-3">
                    <span className="inline-flex items-center justify-center w-4 h-4 bg-[#FFFFFF] text-[#151515] font-semibold text-[9px]">
                      1
                    </span>
                    <span>MANIFOLD</span>
                  </div>
                  <p className="group font-sans text-[17px] sm:text-[19px] leading-[1.42] font-normal text-[#888]">
                    <span className="text-[#FFFFFF] horos-heatmap-hover-text transition-colors duration-300 cursor-default">
                      Spatial intelligence for persistent 3D worlds.
                    </span>{" "}
                    Reconstruct, represent, and reason about 3D environments
                    from calibrated multi-view images, video, depth, and camera
                    poses.
                  </p>
                </div>

                <Link
                  href="/research#manifold"
                  className="inline-flex items-center justify-center gap-1.5 bg-[#FFFFFF] hover:bg-[#e5e5e5] text-[#151515] font-mono text-[10px] tracking-[0.06em] uppercase px-4 h-8 transition-colors shrink-0"
                >
                  <span>Explore MANIFOLD</span>
                  <ArrowRight size={11} strokeWidth={2.2} />
                </Link>
              </div>

              <ModelFrame
                experimentId="MANIFOLD-001"
                experimentLabel="Spatial Reconstruction"
                videoSrc={manifoldVideo}
                videoClassName="w-full h-full object-cover object-center scale-[1.15] origin-top-left"
                headerControls={
                  <div className="flex items-center border-l border-white/10">
                    <button
                      type="button"
                      onClick={() => setManifoldVideo("/video/spatial.mp4")}
                      className={`px-3 h-[36px] font-mono text-[10px] tracking-[0.06em] uppercase transition-colors cursor-pointer border-r border-white/10 ${
                        manifoldVideo === "/video/spatial.mp4"
                          ? "bg-[#222222] text-[#FFFFFF]"
                          : "text-[#7e7e76] hover:text-[#FFFFFF]"
                      }`}
                    >
                      01 Reconstruct
                    </button>
                    <button
                      type="button"
                      onClick={() => setManifoldVideo("/video/spatial2.mp4")}
                      className={`px-3 h-[36px] font-mono text-[10px] tracking-[0.06em] uppercase transition-colors cursor-pointer ${
                        manifoldVideo === "/video/spatial2.mp4"
                          ? "bg-[#222222] text-[#FFFFFF]"
                          : "text-[#7e7e76] hover:text-[#FFFFFF]"
                      }`}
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
                  className={`text-left border-t pt-4 flex flex-col gap-2 transition-colors cursor-pointer ${
                    manifoldVideo === "/video/spatial.mp4"
                      ? "border-white/60"
                      : "border-white/15 hover:border-white/45"
                  }`}
                >
                  <span className="font-mono text-[10px] text-[#6f6f68]">01</span>
                  <div className="flex items-center gap-2 text-[#FFFFFF]">
                    <Box size={14} className="text-[#8e8e86]" />
                    <span className="font-sans text-[13px] font-normal">
                      3D Scene Reconstruction
                    </span>
                  </div>
                  <p className="font-sans text-[12px] text-[#7e7e76] leading-relaxed">
                    Estimate scene geometry, depth, camera pose, and object
                    locations across held-out environments.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setManifoldVideo("/video/spatial2.mp4")}
                  className={`text-left border-t pt-4 flex flex-col gap-2 transition-colors cursor-pointer ${
                    manifoldVideo === "/video/spatial2.mp4"
                      ? "border-white/60"
                      : "border-white/15 hover:border-white/45"
                  }`}
                >
                  <span className="font-mono text-[10px] text-[#6f6f68]">02</span>
                  <div className="flex items-center gap-2 text-[#FFFFFF]">
                    <Compass size={14} className="text-[#8e8e86]" />
                    <span className="font-sans text-[13px] font-normal">
                      Persistent Scene Memory
                    </span>
                  </div>
                  <p className="font-sans text-[12px] text-[#7e7e76] leading-relaxed">
                    Preserve object identity, spatial relationships, and
                    consistency across viewpoints and controlled edits.
                  </p>
                </button>

                <div className="border-t border-white/15 hover:border-white/45 pt-4 flex flex-col gap-2 transition-colors">
                  <span className="font-mono text-[10px] text-[#6f6f68]">03</span>
                  <div className="flex items-center gap-2 text-[#FFFFFF]">
                    <Layers size={14} className="text-[#8e8e86]" />
                    <span className="font-sans text-[13px] font-normal">
                      Hybrid Representation
                    </span>
                  </div>
                  <p className="font-sans text-[12px] text-[#7e7e76] leading-relaxed">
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
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#9e9e94] mb-3">
                    <span className="inline-flex items-center justify-center w-4 h-4 bg-[#FFFFFF] text-[#151515] font-semibold text-[9px]">
                      2
                    </span>
                    <span>IMPULSE</span>
                  </div>
                  <p className="group font-sans text-[17px] sm:text-[19px] leading-[1.42] font-normal text-[#888]">
                    <span className="text-[#FFFFFF] horos-heatmap-hover-text transition-colors duration-300 cursor-default">
                      General-purpose robotic intelligence across embodiments.
                    </span>{" "}
                    Understand task instructions and multimodal observations,
                    select and sequence skills, and produce executable robot
                    actions.
                  </p>
                </div>

                <Link
                  href="/research#impulse"
                  className="inline-flex items-center justify-center gap-1.5 bg-[#FFFFFF] hover:bg-[#e5e5e5] text-[#151515] font-mono text-[10px] tracking-[0.06em] uppercase px-4 h-8 transition-colors shrink-0"
                >
                  <span>Explore IMPULSE</span>
                  <ArrowRight size={11} strokeWidth={2.2} />
                </Link>
              </div>

              <ModelFrame
                experimentId="IMPULSE-001"
                experimentLabel="Embodied Control"
                videoSrc="/video/impulse-001.mp4"
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
                <div className="border-t border-white/15 hover:border-white/45 pt-4 flex flex-col gap-2 transition-colors">
                  <span className="font-mono text-[10px] text-[#6f6f68]">01</span>
                  <div className="flex items-center gap-2 text-[#FFFFFF]">
                    <Bot size={14} className="text-[#8e8e86]" />
                    <span className="font-sans text-[13px] font-normal">
                      Hierarchical Skill Planning
                    </span>
                  </div>
                  <p className="font-sans text-[12px] text-[#7e7e76] leading-relaxed">
                    Decompose natural-language tasks into reaching, grasping,
                    navigation, and balance-aware skills.
                  </p>
                </div>

                <div className="border-t border-white/15 hover:border-white/45 pt-4 flex flex-col gap-2 transition-colors">
                  <span className="font-mono text-[10px] text-[#6f6f68]">02</span>
                  <div className="flex items-center gap-2 text-[#FFFFFF]">
                    <Cpu size={14} className="text-[#8e8e86]" />
                    <span className="font-sans text-[13px] font-normal">
                      Embodiment-Aware Interface
                    </span>
                  </div>
                  <p className="font-sans text-[12px] text-[#7e7e76] leading-relaxed">
                    Respect robot morphology, kinematics, action conventions,
                    and actuator safety constraints.
                  </p>
                </div>

                <div className="border-t border-white/15 hover:border-white/45 pt-4 flex flex-col gap-2 transition-colors">
                  <span className="font-mono text-[10px] text-[#6f6f68]">03</span>
                  <div className="flex items-center gap-2 text-[#FFFFFF]">
                    <ShieldCheck size={14} className="text-[#8e8e86]" />
                    <span className="font-sans text-[13px] font-normal">
                      Closed-Loop Recovery
                    </span>
                  </div>
                  <p className="font-sans text-[12px] text-[#7e7e76] leading-relaxed">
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
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#9e9e94] mb-3">
                    <span className="inline-flex items-center justify-center w-4 h-4 bg-[#FFFFFF] text-[#151515] font-semibold text-[9px]">
                      3
                    </span>
                    <span>PROBE-1</span>
                  </div>
                  <p className="group font-sans text-[17px] sm:text-[19px] leading-[1.42] font-normal text-[#888]">
                    <span className="text-[#FFFFFF] horos-heatmap-hover-text transition-colors duration-300 cursor-default">
                      Action-conditioned physical prediction for humanoids.
                    </span>{" "}
                    Estimate future pose, joint states, contact transitions,
                    forces, and failure risk before an action is executed.
                  </p>
                </div>

                <Link
                  href="/research#probe-1"
                  className="inline-flex items-center justify-center gap-1.5 bg-[#FFFFFF] hover:bg-[#e5e5e5] text-[#151515] font-mono text-[10px] tracking-[0.06em] uppercase px-4 h-8 transition-colors shrink-0"
                >
                  <span>Explore PROBE-1</span>
                  <ArrowRight size={11} strokeWidth={2.2} />
                </Link>
              </div>

              <ModelFrame
                experimentId="PROBE-1-001"
                experimentLabel="Physical Prediction"
                videoSrc="/video/probe-1.mp4"
                videoClassName="w-full h-full object-contain object-center"
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
                <div className="border-t border-white/15 hover:border-white/45 pt-4 flex flex-col gap-2 transition-colors">
                  <span className="font-mono text-[10px] text-[#6f6f68]">01</span>
                  <div className="flex items-center gap-2 text-[#FFFFFF]">
                    <Activity size={14} className="text-[#8e8e86]" />
                    <span className="font-sans text-[13px] font-normal">
                      Contact &amp; Force Forecasting
                    </span>
                  </div>
                  <p className="font-sans text-[12px] text-[#7e7e76] leading-relaxed">
                    Predict foot, hand, and object contact transitions,
                    force/torque behavior, and slip risk over horizon H.
                  </p>
                </div>

                <div className="border-t border-white/15 hover:border-white/45 pt-4 flex flex-col gap-2 transition-colors">
                  <span className="font-mono text-[10px] text-[#6f6f68]">02</span>
                  <div className="flex items-center gap-2 text-[#FFFFFF]">
                    <Gauge size={14} className="text-[#8e8e86]" />
                    <span className="font-sans text-[13px] font-normal">
                      Calibrated Uncertainty
                    </span>
                  </div>
                  <p className="font-sans text-[12px] text-[#7e7e76] leading-relaxed">
                    Estimate uncertainty over future trajectories so unfamiliar
                    contacts and disturbances are flagged early.
                  </p>
                </div>

                <div className="border-t border-white/15 hover:border-white/45 pt-4 flex flex-col gap-2 transition-colors">
                  <span className="font-mono text-[10px] text-[#6f6f68]">03</span>
                  <div className="flex items-center gap-2 text-[#FFFFFF]">
                    <ShieldCheck size={14} className="text-[#8e8e86]" />
                    <span className="font-sans text-[13px] font-normal">
                      Pre-Execution Safety
                    </span>
                  </div>
                  <p className="font-sans text-[12px] text-[#7e7e76] leading-relaxed">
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
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#9e9e94] mb-3">
                    <span className="inline-flex items-center justify-center w-4 h-4 bg-[#FFFFFF] text-[#151515] font-semibold text-[9px]">
                      4
                    </span>
                    <span>AEROPROBE-1</span>
                  </div>
                  <p className="group font-sans text-[17px] sm:text-[19px] leading-[1.42] font-normal text-[#888]">
                    <span className="text-[#FFFFFF] horos-heatmap-hover-text transition-colors duration-300 cursor-default">
                      Scientific ML for aircraft aerodynamic fields.
                    </span>{" "}
                    Predict pressure, velocity, lift, and drag from geometry and
                    operating conditions, validated against trusted CFD and
                    experimental evidence.
                  </p>
                </div>

                <Link
                  href="/research#aeroprobe-1"
                  className="inline-flex items-center justify-center gap-1.5 bg-[#FFFFFF] hover:bg-[#e5e5e5] text-[#151515] font-mono text-[10px] tracking-[0.06em] uppercase px-4 h-8 transition-colors shrink-0"
                >
                  <span>Explore AEROPROBE-1</span>
                  <ArrowRight size={11} strokeWidth={2.2} />
                </Link>
              </div>

              <ModelFrame
                experimentId="AEROPROBE-1-001"
                experimentLabel="Aerodynamics Flow Field"
                videoSrc="/video/areoprobe0.1.mp4"
                viewportClassName="aspect-[21/9] max-h-[360px]"
                videoClassName="w-full h-full object-contain object-center contrast-[1.04] saturate-[1.04]"
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
                <div className="border-t border-white/15 hover:border-white/45 pt-4 flex flex-col gap-2 transition-colors">
                  <span className="font-mono text-[10px] text-[#6f6f68]">01</span>
                  <div className="flex items-center gap-2 text-[#FFFFFF]">
                    <Wind size={14} className="text-[#8e8e86]" />
                    <span className="font-sans text-[13px] font-normal">
                      Flow-Field Prediction
                    </span>
                  </div>
                  <p className="font-sans text-[12px] text-[#7e7e76] leading-relaxed">
                    Predict pressure and velocity distributions plus integrated
                    lift and drag across held-out airfoil geometries.
                  </p>
                </div>

                <div className="border-t border-white/15 hover:border-white/45 pt-4 flex flex-col gap-2 transition-colors">
                  <span className="font-mono text-[10px] text-[#6f6f68]">02</span>
                  <div className="flex items-center gap-2 text-[#FFFFFF]">
                    <Gauge size={14} className="text-[#8e8e86]" />
                    <span className="font-sans text-[13px] font-normal">
                      Uncertainty &amp; Validity
                    </span>
                  </div>
                  <p className="font-sans text-[12px] text-[#7e7e76] leading-relaxed">
                    Estimate prediction uncertainty, flag out-of-distribution
                    conditions, and define explicit validity domains.
                  </p>
                </div>

                <div className="border-t border-white/15 hover:border-white/45 pt-4 flex flex-col gap-2 transition-colors">
                  <span className="font-mono text-[10px] text-[#6f6f68]">03</span>
                  <div className="flex items-center gap-2 text-[#FFFFFF]">
                    <Globe size={14} className="text-[#8e8e86]" />
                    <span className="font-sans text-[13px] font-normal">
                      Solver Provenance
                    </span>
                  </div>
                  <p className="font-sans text-[12px] text-[#7e7e76] leading-relaxed">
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
