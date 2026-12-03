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

const RAIL_ITEMS: { id: ProgramId; label: string; anchor: string }[] = [
  { id: "manifold", label: "MANIFOLD", anchor: "#showcase-manifold" },
  { id: "impulse", label: "IMPULSE", anchor: "#showcase-impulse" },
  { id: "probe1", label: "PROBE-1", anchor: "#showcase-probe1" },
  { id: "aeroprobe1", label: "AEROPROBE-1", anchor: "#showcase-aeroprobe1" },
];

export function ManifoldShowcaseSection() {
  const [activeProgram, setActiveProgram] = useState<ProgramId>("manifold");
  const [manifoldVideo, setManifoldVideo] = useState<"/video/spatial.mp4" | "/video/spatial2.mp4">(
    "/video/spatial.mp4"
  );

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
    <section className="relative w-full bg-[#151515] text-[#F0EFE2] font-sans">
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
                      ? "border-[#F0EFE2] text-[#F0EFE2]"
                      : "border-transparent text-[#5f5f58] hover:text-[#a8a79c]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Framed Main Content Column (aligned under MODELS tab) */}
          <div className="lg:border-x lg:border-white/10 divide-y divide-white/10">
            {/* ============================================================
                1. MANIFOLD — Spatial World Model
               ============================================================ */}
            <div
              id="showcase-manifold"
              className="scroll-mt-24 lg:pl-10 py-14 lg:py-20 flex flex-col gap-12"
            >
              <div className="max-w-[540px] lg:pr-10">
                <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#9e9e94] mb-4">
                  <span className="inline-flex items-center justify-center w-4 h-4 bg-[#F0EFE2] text-[#151515] font-semibold text-[9px]">
                    1
                  </span>
                  <span>MANIFOLD</span>
                </div>
                <p className="font-sans text-[17px] sm:text-[19px] leading-[1.42] font-normal text-[#888]">
                  <span className="text-[#F0EFE2]">
                    Spatial intelligence for persistent 3D worlds.
                  </span>{" "}
                  Reconstruct, represent, and reason about 3D environments from
                  calibrated multi-view images, video, depth, and camera poses.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                <div className="lg:col-span-5 flex flex-col gap-7 pt-2">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2 text-[#F0EFE2]">
                      <Box size={14} className="text-[#8e8e86]" />
                      <span className="font-sans text-[13px] font-normal">
                        3D Scene Reconstruction
                      </span>
                    </div>
                    <p className="font-sans text-[12px] leading-relaxed text-[#7e7e76] max-w-xs">
                      Estimate scene geometry, depth, camera pose, and object
                      locations from multi-view images and video.
                    </p>
                    <Link
                      href="/research#manifold"
                      className="group inline-flex items-center gap-1.5 font-sans text-[11px] text-[#9e9e94] hover:text-[#F0EFE2] mt-1 w-fit transition-colors"
                    >
                      <span>Explore MANIFOLD</span>
                      <ArrowRight
                        size={11}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>

                  <div className="pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2 text-[#F0EFE2]">
                        <Compass size={14} className="text-[#8e8e86]" />
                        <span className="font-sans text-[13px] font-normal">
                          Scene Memory
                        </span>
                      </div>
                      <p className="font-sans text-[12px] leading-relaxed text-[#7e7e76]">
                        Preserve object identity, spatial relations, and
                        controlled scene edits.
                      </p>
                      <button
                        type="button"
                        onClick={() => setManifoldVideo("/video/spatial2.mp4")}
                        className="group inline-flex items-center gap-1.5 font-sans text-[11px] text-[#9e9e94] hover:text-[#F0EFE2] mt-1 w-fit cursor-pointer transition-colors"
                      >
                        <span>View Scene Memory</span>
                        <ArrowRight
                          size={11}
                          className="transition-transform group-hover:translate-x-0.5"
                        />
                      </button>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2 text-[#F0EFE2]">
                        <Layers size={14} className="text-[#8e8e86]" />
                        <span className="font-sans text-[13px] font-normal">
                          Hybrid Geometry
                        </span>
                      </div>
                      <p className="font-sans text-[12px] leading-relaxed text-[#7e7e76]">
                        Gaussian splats, meshes or SDFs, scene graphs, and
                        learned tokens.
                      </p>
                      <button
                        type="button"
                        onClick={() => setManifoldVideo("/video/spatial.mp4")}
                        className="group inline-flex items-center gap-1.5 font-sans text-[11px] text-[#9e9e94] hover:text-[#F0EFE2] mt-1 w-fit cursor-pointer transition-colors"
                      >
                        <span>View Reconstruction</span>
                        <ArrowRight
                          size={11}
                          className="transition-transform group-hover:translate-x-0.5"
                        />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Video Viewport */}
                <div className="lg:col-span-7 relative">
                  <div className="relative aspect-[16/10] w-full bg-[#0b0b0b] border-y border-l border-white/10 overflow-hidden">
                    <video
                      key={manifoldVideo}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="auto"
                      className="w-full h-full object-cover object-center"
                    >
                      <source src={manifoldVideo} type="video/mp4" />
                    </video>
                  </div>

                  {/* Inset Status Card */}
                  <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 bg-[#111111]/95 backdrop-blur-md border border-white/15 px-4 py-3.5 min-w-[230px] shadow-2xl">
                    <div className="grid grid-cols-2 gap-5 font-mono text-[10px]">
                      <div>
                        <div className="text-[#6f6f68] uppercase tracking-wider mb-0.5">
                          Experiment
                        </div>
                        <div className="text-[#F0EFE2] uppercase tracking-wider">
                          MANIFOLD-001
                        </div>
                      </div>
                      <div>
                        <div className="text-[#6f6f68] uppercase tracking-wider mb-0.5">
                          Validation
                        </div>
                        <div className="text-[#9e9e94] tracking-wider">
                          Held-out scenes
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-8 lg:pr-10 border-t border-white/10">
                <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-5">
                  Candidate Spatial Data &amp; Environments
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <div className="font-sans text-[13px] font-normal text-[#F0EFE2] mb-1">
                      ScanNet &amp; ScanNet++
                    </div>
                    <p className="font-sans text-[12px] text-[#7e7e76] leading-relaxed">
                      Multi-view RGB-D indoor scenes and high-resolution
                      geometry for held-out reconstruction benchmarks.
                    </p>
                  </div>
                  <div>
                    <div className="font-sans text-[13px] font-normal text-[#F0EFE2] mb-1">
                      Objaverse &amp; Habitat Lab
                    </div>
                    <p className="font-sans text-[12px] text-[#7e7e76] leading-relaxed">
                      3D object assets and embodied simulation environments for
                      persistent scene reasoning.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* ============================================================
                2. IMPULSE — General-Purpose Robotic Intelligence
               ============================================================ */}
            <div
              id="showcase-impulse"
              className="scroll-mt-24 lg:pl-10 py-14 lg:py-20 flex flex-col gap-12"
            >
              <div className="max-w-[540px] lg:pr-10">
                <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#9e9e94] mb-4">
                  <span className="inline-flex items-center justify-center w-4 h-4 bg-[#F0EFE2] text-[#151515] font-semibold text-[9px]">
                    2
                  </span>
                  <span>IMPULSE</span>
                </div>
                <p className="font-sans text-[17px] sm:text-[19px] leading-[1.42] font-normal text-[#888]">
                  <span className="text-[#F0EFE2]">
                    General-purpose robotic intelligence across embodiments.
                  </span>{" "}
                  Understand task instructions and multimodal observations,
                  select and sequence skills, and produce executable robot
                  actions.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                <div className="lg:col-span-5 flex flex-col gap-7 pt-2">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2 text-[#F0EFE2]">
                      <Bot size={14} className="text-[#8e8e86]" />
                      <span className="font-sans text-[13px] font-normal">
                        Hierarchical Skill Planning
                      </span>
                    </div>
                    <p className="font-sans text-[12px] leading-relaxed text-[#7e7e76] max-w-xs">
                      Decompose language instructions into reaching, grasping,
                      navigation, and balance-aware skills.
                    </p>
                    <Link
                      href="/research#impulse"
                      className="group inline-flex items-center gap-1.5 font-sans text-[11px] text-[#9e9e94] hover:text-[#F0EFE2] mt-1 w-fit transition-colors"
                    >
                      <span>Explore IMPULSE</span>
                      <ArrowRight
                        size={11}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>

                  <div className="pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2 text-[#F0EFE2]">
                        <Cpu size={14} className="text-[#8e8e86]" />
                        <span className="font-sans text-[13px] font-normal">
                          Embodiment Interface
                        </span>
                      </div>
                      <p className="font-sans text-[12px] leading-relaxed text-[#7e7e76]">
                        Respect kinematics, actuators, and safety limits per
                        robot.
                      </p>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2 text-[#F0EFE2]">
                        <ShieldCheck size={14} className="text-[#8e8e86]" />
                        <span className="font-sans text-[13px] font-normal">
                          Closed-Loop Recovery
                        </span>
                      </div>
                      <p className="font-sans text-[12px] leading-relaxed text-[#7e7e76]">
                        Monitor execution and replan from changing observations.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Video Viewport */}
                <div className="lg:col-span-7 relative">
                  <div className="relative aspect-[16/10] w-full bg-[#0b0b0b] border-y border-l border-white/10 overflow-hidden">
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover object-center"
                    >
                      <source src="/video/humanoidrobo.mp4" type="video/mp4" />
                    </video>
                  </div>

                  <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 bg-[#111111]/95 backdrop-blur-md border border-white/15 px-4 py-3.5 min-w-[230px] shadow-2xl">
                    <div className="grid grid-cols-2 gap-5 font-mono text-[10px]">
                      <div>
                        <div className="text-[#6f6f68] uppercase tracking-wider mb-0.5">
                          Experiment
                        </div>
                        <div className="text-[#F0EFE2] uppercase tracking-wider">
                          IMPULSE-001
                        </div>
                      </div>
                      <div>
                        <div className="text-[#6f6f68] uppercase tracking-wider mb-0.5">
                          Validation
                        </div>
                        <div className="text-[#9e9e94] tracking-wider">
                          Cross-embodiment
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-8 lg:pr-10 border-t border-white/10">
                <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-5">
                  Candidate Robotics Data &amp; Simulation
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <div className="font-sans text-[13px] font-normal text-[#F0EFE2] mb-1">
                      Open X-Embodiment &amp; BridgeData V2
                    </div>
                    <p className="font-sans text-[12px] text-[#7e7e76] leading-relaxed">
                      Multi-robot demonstration datasets paired with
                      synchronized humanoid platform data.
                    </p>
                  </div>
                  <div>
                    <div className="font-sans text-[13px] font-normal text-[#F0EFE2] mb-1">
                      NVIDIA Isaac Lab &amp; MuJoCo
                    </div>
                    <p className="font-sans text-[12px] text-[#7e7e76] leading-relaxed">
                      Physics-based simulation environments for skill learning
                      and held-out task evaluation.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* ============================================================
                3. PROBE-1 — Humanoid Physical World Model
               ============================================================ */}
            <div
              id="showcase-probe1"
              className="scroll-mt-24 lg:pl-10 py-14 lg:py-20 flex flex-col gap-12"
            >
              <div className="max-w-[540px] lg:pr-10">
                <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#9e9e94] mb-4">
                  <span className="inline-flex items-center justify-center w-4 h-4 bg-[#F0EFE2] text-[#151515] font-semibold text-[9px]">
                    3
                  </span>
                  <span>PROBE-1</span>
                </div>
                <p className="font-sans text-[17px] sm:text-[19px] leading-[1.42] font-normal text-[#888]">
                  <span className="text-[#F0EFE2]">
                    Action-conditioned physical prediction for humanoids.
                  </span>{" "}
                  Estimate future pose, joint states, contact transitions,
                  forces, and failure risk before an action is executed.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                <div className="lg:col-span-5 flex flex-col gap-7 pt-2">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2 text-[#F0EFE2]">
                      <Activity size={14} className="text-[#8e8e86]" />
                      <span className="font-sans text-[13px] font-normal">
                        Contact &amp; Force Forecasting
                      </span>
                    </div>
                    <p className="font-sans text-[12px] leading-relaxed text-[#7e7e76] max-w-xs">
                      Predict foot, hand, and object contact transitions,
                      force/torque behavior, and slip risk over horizon H.
                    </p>
                    <Link
                      href="/research#probe-1"
                      className="group inline-flex items-center gap-1.5 font-sans text-[11px] text-[#9e9e94] hover:text-[#F0EFE2] mt-1 w-fit transition-colors"
                    >
                      <span>Explore PROBE-1</span>
                      <ArrowRight
                        size={11}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>

                  <div className="pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2 text-[#F0EFE2]">
                        <Gauge size={14} className="text-[#8e8e86]" />
                        <span className="font-sans text-[13px] font-normal">
                          Calibrated Uncertainty
                        </span>
                      </div>
                      <p className="font-sans text-[12px] leading-relaxed text-[#7e7e76]">
                        Quantify prediction uncertainty on unfamiliar contacts.
                      </p>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2 text-[#F0EFE2]">
                        <ShieldCheck size={14} className="text-[#8e8e86]" />
                        <span className="font-sans text-[13px] font-normal">
                          Pre-Execution Safety
                        </span>
                      </div>
                      <p className="font-sans text-[12px] leading-relaxed text-[#7e7e76]">
                        Evaluate candidate IMPULSE actions before execution.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Video Viewport */}
                <div className="lg:col-span-7 relative">
                  <div className="relative aspect-[16/10] w-full bg-[#0b0b0b] border-y border-l border-white/10 overflow-hidden">
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover object-center"
                    >
                      <source src="/herosection.video.mp4" type="video/mp4" />
                    </video>
                  </div>

                  <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 bg-[#111111]/95 backdrop-blur-md border border-white/15 px-4 py-3.5 min-w-[230px] shadow-2xl">
                    <div className="grid grid-cols-2 gap-5 font-mono text-[10px]">
                      <div>
                        <div className="text-[#6f6f68] uppercase tracking-wider mb-0.5">
                          Experiment
                        </div>
                        <div className="text-[#F0EFE2] uppercase tracking-wider">
                          PROBE-1-001
                        </div>
                      </div>
                      <div>
                        <div className="text-[#6f6f68] uppercase tracking-wider mb-0.5">
                          Target
                        </div>
                        <div className="text-[#9e9e94] tracking-wider">
                          Contact failure
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ============================================================
                4. AEROPROBE-1 — Aircraft Aerodynamics World Model
               ============================================================ */}
            <div
              id="showcase-aeroprobe1"
              className="scroll-mt-24 lg:pl-10 lg:pr-10 py-14 lg:py-20 flex flex-col gap-12"
            >
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
                <div className="max-w-[540px]">
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#9e9e94] mb-4">
                    <span className="inline-flex items-center justify-center w-4 h-4 bg-[#F0EFE2] text-[#151515] font-semibold text-[9px]">
                      4
                    </span>
                    <span>AEROPROBE-1</span>
                  </div>
                  <p className="font-sans text-[17px] sm:text-[19px] leading-[1.42] font-normal text-[#888]">
                    <span className="text-[#F0EFE2]">
                      Scientific ML for aircraft aerodynamic fields.
                    </span>{" "}
                    Predict pressure, velocity, lift, and drag from geometry and
                    operating conditions—validated against trusted CFD and
                    experimental evidence.
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href="/research#aeroprobe-1"
                    className="inline-flex items-center justify-center gap-1.5 bg-[#F0EFE2] hover:bg-white text-[#151515] font-mono text-[10px] tracking-[0.06em] uppercase px-4 h-8 transition-colors"
                  >
                    <span>Explore AEROPROBE-1</span>
                    <ArrowRight size={11} strokeWidth={2.2} />
                  </Link>
                </div>
              </div>

              {/* Clean Aerodynamics Video Viewport */}
              <div className="relative aspect-[21/9] w-full bg-[#0b0b0b] border border-white/10 overflow-hidden">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover object-center"
                >
                  <source src="/video/areo-probe001.mp4" type="video/mp4" />
                </video>
              </div>

              {/* 3 Numbered Columns (matching screenshot 4 bottom layout) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
                <div className="border-t border-white/15 pt-4 flex flex-col gap-2">
                  <span className="font-mono text-[10px] text-[#6f6f68]">01</span>
                  <div className="flex items-center gap-2 text-[#F0EFE2]">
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

                <div className="border-t border-white/15 pt-4 flex flex-col gap-2">
                  <span className="font-mono text-[10px] text-[#6f6f68]">02</span>
                  <div className="flex items-center gap-2 text-[#F0EFE2]">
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

                <div className="border-t border-white/15 pt-4 flex flex-col gap-2">
                  <span className="font-mono text-[10px] text-[#6f6f68]">03</span>
                  <div className="flex items-center gap-2 text-[#F0EFE2]">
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
