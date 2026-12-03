"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

interface LandingHeroProps {
  onLaunchPrompt?: (params: unknown) => void;
  dark?: boolean;
}

type LoopStageId = "observe" | "model" | "verify" | "evolve";

interface ModelNode {
  id: string;
  index: string;
  name: string;
  experiment: string;
  label: string;
  desc: string;
  href: string;
  stage: LoopStageId;
  mediaType: "video" | "image";
  mediaSrc: string;
  positionClass: string;
  lineEnd: { x: number; y: number };
}

const LOOP_STAGES: Record<
  LoopStageId,
  { label: string; statement: string; angleDeg: number }
> = {
  observe: {
    label: "OBSERVE",
    statement: "Acquire synchronized reality, sensor, and simulation data.",
    angleDeg: -90,
  },
  model: {
    label: "MODEL",
    statement: "Build specialized world models for space, action, and physics.",
    angleDeg: 0,
  },
  verify: {
    label: "VERIFY",
    statement: "Evaluate held-out generalization, uncertainty, and safety limits.",
    angleDeg: 90,
  },
  evolve: {
    label: "EVOLVE",
    statement: "Turn verified outcomes and failure lessons into the next version.",
    angleDeg: 180,
  },
};

const MODEL_NODES: ModelNode[] = [
  {
    id: "manifold",
    index: "01",
    name: "MANIFOLD",
    experiment: "MANIFOLD-001",
    label: "Spatial Intelligence",
    desc: "Persistent 3D world representations, geometry, and spatial reasoning.",
    href: "/research#manifold",
    stage: "observe",
    mediaType: "image",
    mediaSrc: "/images/horos-models-card-bg.jpg",
    positionClass: "lg:top-[4%] lg:left-[2%] lg:w-[210px]",
    lineEnd: { x: 18, y: 18 },
  },
  {
    id: "impulse",
    index: "02",
    name: "IMPULSE",
    experiment: "IMPULSE-001",
    label: "Embodied Robotics",
    desc: "General-purpose robot skills, task planning, and cross-embodiment control.",
    href: "/research#impulse",
    stage: "model",
    mediaType: "video",
    mediaSrc: "/video/humanoidrobo.mp4",
    positionClass: "lg:top-[10%] lg:left-[35%] lg:w-[190px]",
    lineEnd: { x: 46, y: 20 },
  },
  {
    id: "probe1",
    index: "03",
    name: "PROBE-1",
    experiment: "PROBE-1-001",
    label: "Humanoid Physics",
    desc: "Action-conditioned physical prediction, contact, forces, and failure risk.",
    href: "/research#probe-1",
    stage: "verify",
    mediaType: "video",
    mediaSrc: "/herosection.video.mp4",
    positionClass: "lg:top-[44%] lg:left-[18%] lg:w-[205px]",
    lineEnd: { x: 34, y: 54 },
  },
  {
    id: "aeroprobe1",
    index: "04",
    name: "AEROPROBE-1",
    experiment: "AEROPROBE-1-001",
    label: "Aircraft Aerodynamics",
    desc: "Aerodynamic field prediction, pressure, velocity, lift/drag, and uncertainty.",
    href: "/research#aeroprobe-1",
    stage: "evolve",
    mediaType: "image",
    mediaSrc: "/images/horos-research-card-bg.jpg",
    positionClass: "lg:bottom-[6%] lg:left-[38%] lg:w-[215px]",
    lineEnd: { x: 48, y: 80 },
  },
];

export function LandingHero({}: LandingHeroProps) {
  const [activeStage, setActiveStage] = useState<LoopStageId>("model");
  const [hoveredModel, setHoveredModel] = useState<string | null>(null);

  const currentStage = LOOP_STAGES[activeStage];

  return (
    <section
      className="relative w-full min-h-[calc(100vh-28px)] pt-[104px] pb-10 flex flex-col justify-between overflow-hidden bg-[#151515] text-[#F0EFE2]"
      style={{
        backgroundImage:
          "radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      {/* Subtle ambient depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,_rgba(117,191,0,0.06)_0%,_transparent_55%)]"
      />

      {/* Main Split Content */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex items-center py-8 lg:py-12">
        <div className="w-full grid grid-cols-1 lg:grid-cols-[minmax(320px,420px)_1fr] gap-10 lg:gap-8 items-center">
          {/* Left Column: Editorial Lab Thesis */}
          <div className="flex flex-col items-start">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.1em] uppercase text-[#9e9e94] mb-5">
              <span className="w-1.5 h-1.5 rounded-full horos-heatmap-line shrink-0" />
              <span>Observe → Model → Verify → Evolve</span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-[56px] font-medium tracking-tight leading-[1.04] text-[#F0EFE2] mb-5">
              Specialized World Models for the Physical World.
            </h1>

            <p className="text-[15px] sm:text-base text-[#a8a79c] leading-relaxed mb-7 max-w-md">
              HOROS is a frontier AI research lab developing spatial intelligence,
              embodied robotics, humanoid dynamics, and aircraft aerodynamics on
              shared research infrastructure.
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/research"
                className="inline-flex items-center justify-center gap-2 bg-[#F0EFE2] hover:bg-white text-[#151515] font-mono font-semibold px-4 h-9 rounded-none transition-colors text-[11px] tracking-[0.06em] uppercase whitespace-nowrap"
              >
                <span>Explore Research</span>
                <ArrowRight size={12} strokeWidth={2.2} />
              </Link>

              <a
                href="https://cal.com/vegito"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#1f1f1f] hover:bg-[#2a2a2a] text-[#F0EFE2] font-mono font-medium px-4 h-9 rounded-none transition-colors text-[11px] tracking-[0.06em] uppercase whitespace-nowrap"
              >
                <span>Partner With Us</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive HOROS Orbital System */}
          <div className="relative w-full min-h-[440px] lg:h-[490px] flex flex-col lg:block gap-4">
            {/* Hairline Vector Connectors (Desktop) */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
            >
              {MODEL_NODES.map((node) => {
                const isHighlighted =
                  hoveredModel === node.id || activeStage === node.stage;
                return (
                  <line
                    key={node.id}
                    x1={node.lineEnd.x}
                    y1={node.lineEnd.y}
                    x2={79}
                    y2={46}
                    stroke={isHighlighted ? "rgba(117, 191, 0, 0.55)" : "rgba(255, 255, 255, 0.12)"}
                    strokeWidth={isHighlighted ? "0.28" : "0.18"}
                    strokeDasharray={isHighlighted ? undefined : "0.8 0.8"}
                  />
                );
              })}
            </svg>

            {/* 4 Floating Domain Preview Windows */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:contents">
              {MODEL_NODES.map((node) => {
                const isActive =
                  hoveredModel === node.id || activeStage === node.stage;
                return (
                  <Link
                    key={node.id}
                    href={node.href}
                    onMouseEnter={() => {
                      setHoveredModel(node.id);
                      setActiveStage(node.stage);
                    }}
                    onMouseLeave={() => setHoveredModel(null)}
                    className={`group lg:absolute ${node.positionClass} flex flex-col gap-1.5 transition-transform duration-300 hover:-translate-y-0.5 z-10`}
                  >
                    <div className="flex items-center justify-between px-0.5">
                      <span className="font-mono text-[9px] tracking-[0.08em] uppercase text-[#8e8e86] group-hover:text-[#F0EFE2] transition-colors">
                        {node.name} · {node.label}
                      </span>
                      <ArrowUpRight
                        size={11}
                        className={`transition-colors ${
                          isActive ? "text-[#75bf00]" : "text-[#666]"
                        }`}
                      />
                    </div>
                    <div
                      className={`relative h-[108px] lg:h-[112px] w-full overflow-hidden bg-[#0e0e0e] border transition-colors ${
                        isActive ? "border-[#75bf00]/60" : "border-white/15"
                      }`}
                    >
                      {node.mediaType === "video" ? (
                        <video
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="metadata"
                          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        >
                          <source src={node.mediaSrc} type="video/mp4" />
                        </video>
                      ) : (
                        <img
                          src={node.mediaSrc}
                          alt={node.name}
                          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Central Circular HOROS Research Loop (Desktop Right) */}
            <div className="hidden lg:flex absolute right-[4%] top-[22%] w-[240px] h-[240px] items-center justify-center z-10">
              <div className="relative w-full h-full rounded-full border border-white/15 bg-[#151515]/85 backdrop-blur-md flex items-center justify-center p-7 text-center">
                {/* 4 Interactive Loop Nodes around the ring */}
                {(Object.keys(LOOP_STAGES) as LoopStageId[]).map((stageId) => {
                  const stage = LOOP_STAGES[stageId];
                  const isStageActive = activeStage === stageId;
                  const posClass =
                    stageId === "observe"
                      ? "-top-3 left-1/2 -translate-x-1/2"
                      : stageId === "model"
                        ? "right-[-26px] top-1/2 -translate-y-1/2"
                        : stageId === "verify"
                          ? "-bottom-3 left-1/2 -translate-x-1/2"
                          : "left-[-28px] top-1/2 -translate-y-1/2";

                  return (
                    <button
                      key={stageId}
                      type="button"
                      onMouseEnter={() => setActiveStage(stageId)}
                      onClick={() => setActiveStage(stageId)}
                      className={`absolute ${posClass} px-2 py-0.5 bg-[#151515] font-mono text-[9px] tracking-[0.1em] uppercase transition-colors cursor-pointer ${
                        isStageActive
                          ? "text-[#75bf00] font-semibold"
                          : "text-[#7e7e76] hover:text-[#F0EFE2]"
                      }`}
                    >
                      {stage.label}
                    </button>
                  );
                })}

                <div className="flex flex-col items-center gap-2">
                  <span className="font-mono text-[9px] tracking-[0.12em] uppercase text-[#75bf00]">
                    {currentStage.label}
                  </span>
                  <p className="font-mono text-[11px] leading-relaxed text-[#F0EFE2] uppercase tracking-[0.04em]">
                    {currentStage.statement}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 4-Experiment Strip + Shared Infrastructure Caption */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-white/10 bg-[#151515]/80">
          {MODEL_NODES.map((node, i) => (
            <Link
              key={node.id}
              href={node.href}
              onMouseEnter={() => {
                setHoveredModel(node.id);
                setActiveStage(node.stage);
              }}
              onMouseLeave={() => setHoveredModel(null)}
              className={`group px-5 py-4 flex flex-col gap-1.5 hover:bg-[#1c1c1c] transition-colors ${
                i < 3 ? "border-b sm:border-b-0 sm:border-r border-white/10" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#7e7e76]">
                  {node.index} / {node.experiment}
                </span>
                <ArrowUpRight
                  size={13}
                  className="text-[#666] group-hover:text-[#F0EFE2] transition-colors"
                />
              </div>
              <div className="text-[14px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                {node.name}
              </div>
              <p className="text-[12px] text-[#8e8e86] group-hover:text-[#b8b7a9] transition-colors leading-snug">
                {node.desc}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 font-mono text-[10px] tracking-[0.12em] uppercase text-[#6f6f68]">
          <span>Shared Research Infrastructure</span>
          <span>·</span>
          <span>Data &amp; Ground Truth</span>
          <span>·</span>
          <span>Simulation &amp; RL</span>
          <span>·</span>
          <span>Evaluation &amp; Verifiers</span>
          <span>·</span>
          <span>Compute &amp; Inference</span>
        </div>
      </div>
    </section>
  );
}
