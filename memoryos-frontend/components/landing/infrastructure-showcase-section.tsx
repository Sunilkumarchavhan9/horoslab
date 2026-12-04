"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Cpu,
  Database,
  Eye,
  GitBranch,
  Layers,
  Network,
  Server,
  ShieldCheck,
  Terminal,
} from "lucide-react";

type InfraStageId = "train" | "deploy" | "improve";
type RunTabId = "overview" | "data" | "sim" | "checkpoints";

const INFRA_RAIL_ITEMS: { id: InfraStageId; label: string }[] = [
  { id: "train", label: "TRAIN" },
  { id: "deploy", label: "DEPLOY" },
  { id: "improve", label: "IMPROVE" },
];

const RUN_TABS: { id: RunTabId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "data", label: "Data" },
  { id: "sim", label: "Sim" },
  { id: "checkpoints", label: "Checkpoints" },
];

const GPU_SPECS = [
  { id: "H200", vramGb: 141, memType: "HBM3e", interconnect: "900 GB/s NVLink" },
  { id: "B200", vramGb: 192, memType: "HBM3e", interconnect: "1.8 TB/s NVLink" },
  { id: "H100", vramGb: 80, memType: "HBM3", interconnect: "900 GB/s NVLink" },
] as const;

const PROMOTION_GATES = ["EVALUATE", "INTEGRITY", "SHADOW", "CANARY", "PROMOTE"];

const GRAPH_PILLARS = [
  {
    id: "reality",
    label: "REALITY",
    accent: "#3b82f6",
    items: ["World State", "Physical State", "Sensors", "Telemetry"],
  },
  {
    id: "intelligence",
    label: "INTELLIGENCE",
    accent: "#10b981",
    items: ["Models", "Data Versions", "Training", "Runtime"],
  },
  {
    id: "history",
    label: "HISTORY",
    accent: "#f59e0b",
    items: ["Evidence", "Evaluations", "Lessons", "Lineage"],
  },
];

interface InfrastructureShowcaseSectionProps {
  onOpenSignIn?: () => void;
}

export function InfrastructureShowcaseSection({
  onOpenSignIn,
}: InfrastructureShowcaseSectionProps) {
  const [activeStage, setActiveStage] = useState<InfraStageId>("train");
  const [activeRunTab, setActiveRunTab] = useState<RunTabId>("overview");
  const [activeImproveStep, setActiveImproveStep] = useState<number>(0);
  const [activeGateIndex, setActiveGateIndex] = useState<number>(3);
  const [gpuCount, setGpuCount] = useState<number>(64);
  const [selectedGpu, setSelectedGpu] =
    useState<(typeof GPU_SPECS)[number]["id"]>("H200");

  useEffect(() => {
    const ids: InfraStageId[] = ["train", "deploy", "improve"];
    const elements = ids
      .map((id) => document.getElementById(`infra-${id}`))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const matchedId = visible[0].target.id.replace(
            "infra-",
            "",
          ) as InfraStageId;
          setActiveStage(matchedId);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToStage = (id: InfraStageId) => {
    setActiveStage(id);
    const el = document.getElementById(`infra-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const activeGpuSpec =
    GPU_SPECS.find((g) => g.id === selectedGpu) ?? GPU_SPECS[0];
  const totalVramTb = ((gpuCount * activeGpuSpec.vramGb) / 1024).toFixed(1);

  return (
    <section
      id="research-infrastructure"
      className="relative w-full bg-[#151515] text-[#FFFFFF] font-sans border-t border-white/10"
    >
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Sticky Rail */}
          <aside className="hidden lg:block lg:col-span-2 border-r border-white/10">
            <div className="sticky top-28 py-16 pr-6">
              <div className="font-mono text-[9px] tracking-[0.12em] uppercase text-[#6f6f68] mb-5">
                RESEARCH LOOP
              </div>
              <nav aria-label="Infrastructure stages" className="flex flex-col gap-3">
                {INFRA_RAIL_ITEMS.map((item) => {
                  const isActive = activeStage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToStage(item.id)}
                      className={`text-left font-mono text-[10px] tracking-[0.12em] uppercase transition-colors cursor-pointer flex items-center gap-2.5 py-0.5 ${
                        isActive
                          ? "text-[#FFFFFF] font-semibold"
                          : "text-[#6f6f68] hover:text-[#b8b8ae]"
                      }`}
                    >
                      <span
                        className={`w-[2px] h-3.5 transition-colors ${
                          isActive ? "horos-heatmap-line" : "bg-transparent"
                        }`}
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Right Main Content */}
          <div className="lg:col-span-10 divide-y divide-white/10">
            {/* ============================================================
                1. TRAIN — Experiment Orchestration, RL & Evaluators
               ============================================================ */}
            <div
              id="infra-train"
              className="scroll-mt-24 lg:px-10 py-14 lg:py-20 flex flex-col gap-12"
            >
              <div className="max-w-[660px]">
                <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#9e9e94] mb-4">
                  <span className="inline-flex items-center justify-center w-4 h-4 bg-[#FFFFFF] text-[#151515] font-semibold text-[9px]">
                    1
                  </span>
                  <span>TRAIN &amp; EXPERIMENT</span>
                </div>
                <h3 className="font-sans text-[22px] sm:text-[26px] leading-[1.3] font-normal text-[#888]">
                  <span className="text-[#FFFFFF]">
                    Train and post-train world models at frontier scale.
                  </span>{" "}
                  Orchestrate pretraining, SFT, RL, and physics-grounded
                  experiments from versioned manifests and isolated environments.
                </h3>
              </div>

              {/* Left Feature List + Right Interactive Experiment Telemetry */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-5 flex flex-col divide-y divide-white/10">
                  <div className="pb-6 flex flex-col gap-2.5">
                    <div className="flex items-center gap-2 text-[#FFFFFF]">
                      <GitBranch size={14} className="text-[#3b82f6]" />
                      <span className="font-sans text-[14px] font-medium">
                        Model Improvement Orchestrator
                      </span>
                    </div>
                    <p className="font-sans text-[13px] text-[#888] leading-relaxed">
                      Coordinate Data Engine, Model Build, RL rollouts, and
                      checkpoints under reproducible experiment manifests.
                    </p>
                    <Link
                      href="/horos#orchestration"
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.06em] uppercase text-[#FFFFFF] hover:text-white/80 mt-1"
                    >
                      <span>Explore Orchestration</span>
                      <ArrowRight size={11} />
                    </Link>
                  </div>

                  <div className="py-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-[#FFFFFF]">
                        <ShieldCheck size={14} className="text-[#10b981]" />
                        <span className="font-sans text-[13px] font-medium">
                          Evaluator &amp; Verifier Fabric
                        </span>
                      </div>
                      <p className="font-sans text-[12px] text-[#888] leading-relaxed">
                        Held-out benchmarks with leakage, contamination, and
                        reward-gaming detection.
                      </p>
                      <Link
                        href="/research#evaluation"
                        className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.06em] uppercase text-[#FFFFFF] hover:text-white/80 mt-1"
                      >
                        <span>Explore Evaluation</span>
                        <ArrowRight size={11} />
                      </Link>
                    </div>

                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-[#FFFFFF]">
                        <Eye size={14} className="text-[#f59e0b]" />
                        <span className="font-sans text-[13px] font-medium">
                          HOROS Intelligence Graph
                        </span>
                      </div>
                      <p className="font-sans text-[12px] text-[#888] leading-relaxed">
                        Trace every checkpoint back to dataset digests, code
                        commits, and physical evidence.
                      </p>
                      <Link
                        href="/horos"
                        className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.06em] uppercase text-[#FFFFFF] hover:text-white/80 mt-1"
                      >
                        <span>Explore Lineage</span>
                        <ArrowRight size={11} />
                      </Link>
                    </div>
                  </div>

                  <div className="pt-6 flex flex-col gap-2.5">
                    <div className="flex items-center gap-2 text-[#FFFFFF]">
                      <Layers size={14} className="text-[#8b5cf6]" />
                      <span className="font-sans text-[14px] font-medium">
                        Simulation &amp; Sandboxed Environments
                      </span>
                    </div>
                    <p className="font-sans text-[13px] text-[#888] leading-relaxed">
                      Scale isolated Isaac Lab, MuJoCo, and CFD environments
                      with versioned Task, Environment, and Evaluator contracts.
                    </p>
                    <Link
                      href="/research#simulation"
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.06em] uppercase text-[#FFFFFF] hover:text-white/80 mt-1"
                    >
                      <span>Explore Environments</span>
                      <ArrowRight size={11} />
                    </Link>
                  </div>
                </div>

                {/* Right: Live Experiment Telemetry Panel */}
                <div className="lg:col-span-7 relative">
                  <div className="relative border border-white/10 bg-[#0b0b0b]">
                    <div className="flex items-center justify-between px-4 h-9 border-b border-white/10 bg-[#111111]">
                      <div className="flex items-center gap-4 font-mono text-[10px] tracking-[0.06em] uppercase">
                        {RUN_TABS.map((tab) => {
                          const isActive = activeRunTab === tab.id;
                          return (
                            <button
                              key={tab.id}
                              type="button"
                              onClick={() => setActiveRunTab(tab.id)}
                              className={`py-2 cursor-pointer transition-colors border-b ${
                                isActive
                                  ? "text-[#FFFFFF] border-white"
                                  : "text-[#6f6f68] hover:text-[#b8b8ae] border-transparent"
                              }`}
                            >
                              {tab.label}
                            </button>
                          );
                        })}
                      </div>
                      <div className="flex items-center gap-2 font-mono text-[9px] text-[#8e8e86] uppercase">
                        <span className="w-1.5 h-1.5 rounded-full horos-heatmap-line" />
                        <span>RUN · PROBE-1-001</span>
                      </div>
                    </div>

                    <div className="p-5 flex flex-col gap-5">
                      {activeRunTab === "overview" && (
                        <>
                          <div className="flex items-baseline justify-between">
                            <div>
                              <div className="font-sans text-2xl font-normal text-[#FFFFFF]">
                                61.60%
                              </div>
                              <div className="font-mono text-[9px] tracking-[0.08em] uppercase text-[#6f6f68] mt-0.5">
                                62 / 100 EPOCHS · MANIFEST LOCKED
                              </div>
                            </div>
                            <span className="font-mono text-[9px] tracking-[0.08em] uppercase px-2 py-1 border border-white/15 text-[#10b981]">
                              VERIFIER ACTIVE
                            </span>
                          </div>

                          {/* Spectrum Segmented Progress Bar */}
                          <div className="flex gap-[2px] h-2.5">
                            {Array.from({ length: 24 }).map((_, idx) => {
                              const palette = [
                                "bg-[#3b82f6]",
                                "bg-[#06b6d4]",
                                "bg-[#10b981]",
                                "bg-[#eab308]",
                                "bg-[#f97316]",
                                "bg-[#8b5cf6]",
                              ];
                              const colorClass =
                                idx < 15
                                  ? palette[Math.floor((idx / 15) * palette.length)]
                                  : idx < 17
                                    ? "bg-white/30"
                                    : "bg-white/10";
                              return (
                                <span
                                  key={idx}
                                  className={`flex-1 ${colorClass}`}
                                />
                              );
                            })}
                          </div>

                          {/* Spectrum Reward Curve SVG */}
                          <div className="border border-white/10 bg-[#101010] p-4">
                            <div className="flex items-center justify-between font-mono text-[10px] text-[#8e8e86] mb-3">
                              <span>Verifier Calibration &amp; Reward</span>
                              <span className="text-[#FFFFFF] font-semibold">
                                0.842
                              </span>
                            </div>
                            <svg
                              viewBox="0 0 420 110"
                              className="w-full h-28 overflow-visible"
                              aria-hidden="true"
                            >
                              <defs>
                                <linearGradient
                                  id="horosCurveGrad"
                                  x1="0%"
                                  y1="0%"
                                  x2="100%"
                                  y2="0%"
                                >
                                  <stop offset="0%" stopColor="#3b82f6" />
                                  <stop offset="35%" stopColor="#10b981" />
                                  <stop offset="70%" stopColor="#f59e0b" />
                                  <stop offset="100%" stopColor="#ec4899" />
                                </linearGradient>
                                <linearGradient
                                  id="horosCurveFill"
                                  x1="0%"
                                  y1="0%"
                                  x2="0%"
                                  y2="100%"
                                >
                                  <stop
                                    offset="0%"
                                    stopColor="rgba(16,185,129,0.22)"
                                  />
                                  <stop
                                    offset="100%"
                                    stopColor="rgba(16,185,129,0)"
                                  />
                                </linearGradient>
                              </defs>
                              <line
                                x1="0"
                                y1="25"
                                x2="420"
                                y2="25"
                                stroke="rgba(255,255,255,0.06)"
                              />
                              <line
                                x1="0"
                                y1="55"
                                x2="420"
                                y2="55"
                                stroke="rgba(255,255,255,0.06)"
                              />
                              <line
                                x1="0"
                                y1="85"
                                x2="420"
                                y2="85"
                                stroke="rgba(255,255,255,0.06)"
                              />
                              <polygon
                                fill="url(#horosCurveFill)"
                                points="0,110 0,95 28,88 56,90 84,78 112,74 140,66 168,69 196,54 224,49 252,42 280,45 308,34 336,28 364,25 392,20 420,17 420,110"
                              />
                              <polyline
                                fill="none"
                                stroke="url(#horosCurveGrad)"
                                strokeWidth="2"
                                points="0,95 28,88 56,90 84,78 112,74 140,66 168,69 196,54 224,49 252,42 280,45 308,34 336,28 364,25 392,20 420,17"
                              />
                            </svg>
                          </div>
                        </>
                      )}

                      {activeRunTab === "data" && (
                        <div className="flex flex-col gap-3 font-mono text-[10px]">
                          {[
                            {
                              split: "TRAIN SPLIT",
                              source: "isaac-contact-trajectories-v3",
                              meta: "184,200 episodes · sha256:8a1c",
                              color: "bg-[#3b82f6]",
                            },
                            {
                              split: "VAL SPLIT",
                              source: "mujoco-friction-sweep-v2",
                              meta: "24,000 episodes · isolated",
                              color: "bg-[#10b981]",
                            },
                            {
                              split: "HOLDOUT",
                              source: "physical-force-plate-sealed",
                              meta: "6,400 episodes · sealed",
                              color: "bg-[#f59e0b]",
                            },
                          ].map((row) => (
                            <div
                              key={row.split}
                              className="border border-white/10 bg-[#101010] p-3 flex items-center justify-between gap-4"
                            >
                              <div className="flex items-center gap-2.5">
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${row.color}`}
                                />
                                <div>
                                  <div className="text-[#FFFFFF]">
                                    {row.split}
                                  </div>
                                  <div className="text-[#6f6f68] text-[9px]">
                                    {row.source}
                                  </div>
                                </div>
                              </div>
                              <span className="text-[#b8b8ae] text-[9px]">
                                {row.meta}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                      {activeRunTab === "sim" && (
                        <div className="grid grid-cols-2 gap-3 font-mono text-[10px]">
                          {[
                            {
                              k: "Isaac Lab",
                              v: "1,024 parallel envs · 240Hz",
                            },
                            {
                              k: "MuJoCo",
                              v: "512 contact-rich workers",
                            },
                            {
                              k: "Sim2Real Gap",
                              v: "0.031 rad joint RMSE",
                            },
                            {
                              k: "Failure Injection",
                              v: "Slip · Perturb · Load",
                            },
                          ].map((s) => (
                            <div
                              key={s.k}
                              className="border border-white/10 bg-[#101010] p-3"
                            >
                              <div className="text-[#FFFFFF]">{s.k}</div>
                              <div className="text-[#888] text-[9px] mt-1">
                                {s.v}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {activeRunTab === "checkpoints" && (
                        <div className="flex flex-col gap-2.5 font-mono text-[10px]">
                          {[
                            {
                              id: "ckpt-epoch-062",
                              score: "0.842",
                              gate: "CANARY",
                            },
                            {
                              id: "ckpt-epoch-050",
                              score: "0.819",
                              gate: "SHADOW",
                            },
                            {
                              id: "ckpt-epoch-030",
                              score: "0.764",
                              gate: "ARCHIVED",
                            },
                          ].map((c) => (
                            <div
                              key={c.id}
                              className="border border-white/10 bg-[#101010] px-3 py-2.5 flex items-center justify-between"
                            >
                              <span className="text-[#FFFFFF]">{c.id}</span>
                              <span className="text-[#8e8e86]">
                                VERIFIER {c.score}
                              </span>
                              <span className="px-1.5 py-0.5 border border-white/15 text-[9px] text-[#10b981]">
                                {c.gate}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="h-[2px] w-full horos-heatmap-line opacity-75" />
                  </div>

                  {/* Overlapping Precision Card */}
                  <div className="mt-4 lg:mt-0 lg:w-[320px] lg:-mt-14 lg:-ml-6 relative z-10 border border-white/20 bg-[#121212] p-4">
                    <span
                      aria-hidden="true"
                      className="absolute -top-px -left-px w-2 h-2 border-t border-l border-white/50"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -top-px -right-px w-2 h-2 border-t border-r border-white/50"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-px -left-px w-2 h-2 border-b border-l border-white/50"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-px -right-px w-2 h-2 border-b border-r border-white/50"
                    />

                    <div className="grid grid-cols-2 gap-3 font-mono text-[10px]">
                      <div>
                        <div className="text-[#6f6f68] uppercase text-[9px]">
                          Status
                        </div>
                        <div className="text-[#10b981] mt-0.5">VERIFIED</div>
                      </div>
                      <div>
                        <div className="text-[#6f6f68] uppercase text-[9px]">
                          Duration
                        </div>
                        <div className="text-[#FFFFFF] mt-0.5">15H 13M 03S</div>
                      </div>
                      <div>
                        <div className="text-[#6f6f68] uppercase text-[9px]">
                          Candidate
                        </div>
                        <div className="text-[#FFFFFF] mt-0.5 truncate">
                          horos/probe-1-v0.4
                        </div>
                      </div>
                      <div>
                        <div className="text-[#6f6f68] uppercase text-[9px]">
                          Environments
                        </div>
                        <div className="text-[#b8b8ae] mt-0.5 truncate">
                          isaac-lab · mujoco
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-4">
                      <Link
                        href="/horos#orchestration"
                        className="text-center font-mono text-[9px] tracking-[0.06em] uppercase py-1.5 border border-white/15 text-[#FFFFFF] hover:bg-white/5 transition-colors"
                      >
                        Run Manifest
                      </Link>
                      <Link
                        href="/research#evaluation"
                        className="text-center font-mono text-[9px] tracking-[0.06em] uppercase py-1.5 border border-white/15 text-[#FFFFFF] hover:bg-white/5 transition-colors"
                      >
                        View Evidence
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Open Contracts & Quickstart Row */}
              <div className="border-t border-white/10 pt-10">
                <div className="font-mono text-[9px] tracking-[0.12em] uppercase text-[#6f6f68] mb-6">
                  REPRODUCIBLE RESEARCH CONTRACTS
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Left: Experiment Manifest CLI */}
                  <div className="flex flex-col gap-3">
                    <div>
                      <div className="font-sans text-[14px] text-[#FFFFFF] font-medium">
                        Experiment Orchestrator
                      </div>
                      <p className="font-sans text-[12px] text-[#888] mt-1">
                        Versioned manifests for training, RL rollouts, and
                        held-out benchmark suites.
                      </p>
                    </div>
                    <div className="border border-white/10 bg-[#0b0b0b] p-4 font-mono text-[11px] leading-relaxed text-[#b8b8ae]">
                      <div className="text-[9px] tracking-[0.1em] uppercase text-[#6f6f68] mb-3">
                        MANIFEST RUNNER
                      </div>
                      <div>
                        <span className="text-[#3b82f6] mr-4">RL</span>
                        <span className="text-[#FFFFFF]">horos run</span>{" "}
                        impulse @ manifests/impulse_001.toml
                      </div>
                      <div>
                        <span className="text-[#10b981] mr-4">EVAL</span>
                        <span className="text-[#FFFFFF]">horos eval</span>{" "}
                        probe1 @ benchmarks/contact_holdout.toml
                      </div>
                      <div>
                        <span className="text-[#f59e0b] mr-4">CFD</span>
                        <span className="text-[#FFFFFF]">horos sim</span>{" "}
                        aeroprobe @ envs/airfoil_2d_su2.toml
                      </div>
                    </div>
                  </div>

                  {/* Right: Environment Contract */}
                  <div className="flex flex-col gap-3">
                    <div>
                      <div className="font-sans text-[14px] text-[#FFFFFF] font-medium">
                        Versioned Environment &amp; Verifier Contracts
                      </div>
                      <p className="font-sans text-[12px] text-[#888] mt-1">
                        Shared Task, Environment, and Evaluator interfaces with
                        isolated holdouts.
                      </p>
                    </div>
                    <div className="border border-white/10 bg-[#0b0b0b] p-4 font-mono text-[11px] leading-relaxed text-[#b8b8ae]">
                      <div className="text-[9px] tracking-[0.1em] uppercase text-[#6f6f68] mb-3">
                        CONTRACT SPECIFICATION
                      </div>
                      <pre className="overflow-x-auto text-[11px] leading-[1.6]">
{`from horos.contracts import EnvironmentPackage

env = EnvironmentPackage(
  task="probe1_contact_failure_v1",
  simulator="isaac_lab@1.2",
  verifier="contact_force_calibration",
)`}
                      </pre>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ============================================================
                2. DEPLOY — Inference Harness, Registry & Physical Systems
               ============================================================ */}
            <div
              id="infra-deploy"
              className="scroll-mt-24 lg:px-10 py-14 lg:py-20 flex flex-col gap-12"
            >
              <div className="max-w-[660px]">
                <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#9e9e94] mb-4">
                  <span className="inline-flex items-center justify-center w-4 h-4 bg-[#FFFFFF] text-[#151515] font-semibold text-[9px]">
                    2
                  </span>
                  <span>DEPLOY &amp; VERIFY</span>
                </div>
                <h3 className="font-sans text-[22px] sm:text-[26px] leading-[1.3] font-normal text-[#888]">
                  <span className="text-[#FFFFFF]">
                    Profile and deploy within validated domains.
                  </span>{" "}
                  Promote candidate checkpoints through shadow, canary, and
                  hardware-in-the-loop gates.
                </h3>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-5 flex flex-col divide-y divide-white/10">
                  <div className="pb-6 flex flex-col gap-2.5">
                    <div className="flex items-center gap-2 text-[#FFFFFF]">
                      <Terminal size={14} className="text-[#06b6d4]" />
                      <span className="font-sans text-[14px] font-medium">
                        HOROS Inference Harness
                      </span>
                    </div>
                    <p className="font-sans text-[13px] text-[#888] leading-relaxed">
                      Benchmark vLLM, SGLang, and TensorRT-LLM runtimes under
                      controlled workloads, measuring TTFT, ITL, throughput, and
                      task parity together.
                    </p>
                    <Link
                      href="/economics"
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.06em] uppercase text-[#FFFFFF] hover:text-white/80 mt-1"
                    >
                      <span>Explore Harness</span>
                      <ArrowRight size={11} />
                    </Link>
                  </div>

                  <div className="py-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-1.5">
                      <span className="font-sans text-[13px] font-medium text-[#FFFFFF]">
                        Promotion Gates
                      </span>
                      <p className="font-sans text-[12px] text-[#888] leading-relaxed">
                        REJECT, REVISE, SHADOW, CANARY, and PROMOTE backed by
                        held-out evidence.
                      </p>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <span className="font-sans text-[13px] font-medium text-[#FFFFFF]">
                        Model Lineage Registry
                      </span>
                      <p className="font-sans text-[12px] text-[#888] leading-relaxed">
                        Immutable digests, data rights, licenses, and
                        parent-child ancestry.
                      </p>
                    </div>
                  </div>

                  <div className="pt-6 flex flex-col gap-2.5">
                    <div className="flex items-center gap-2 text-[#FFFFFF]">
                      <Cpu size={14} className="text-[#ec4899]" />
                      <span className="font-sans text-[14px] font-medium">
                        Physical Execution &amp; Edge Runtimes
                      </span>
                    </div>
                    <p className="font-sans text-[13px] text-[#888] leading-relaxed">
                      Separate trust boundaries for humanoid control, sensors,
                      and hardware-in-the-loop safety envelopes.
                    </p>
                    <Link
                      href="/horos#deployment"
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.06em] uppercase text-[#FFFFFF] hover:text-white/80 mt-1"
                    >
                      <span>Explore Physical Systems</span>
                      <ArrowRight size={11} />
                    </Link>
                  </div>
                </div>

                {/* Right: Inference Harness & Promotion Pipeline */}
                <div className="lg:col-span-7 relative">
                  <div className="border border-white/10 bg-[#0b0b0b]">
                    <div className="p-5 flex flex-col gap-5">
                      <div className="flex items-center justify-between border-b border-white/10 pb-3">
                        <div>
                          <div className="font-sans text-[14px] text-[#FFFFFF]">
                            Inference Harness &amp; Promotion Gate
                          </div>
                          <div className="font-sans text-[11px] text-[#6f6f68]">
                            Controlled runtime, latency, and validity telemetry
                          </div>
                        </div>
                        <span className="font-mono text-[9px] tracking-[0.08em] uppercase px-2 py-1 border border-white/15 text-[#10b981]">
                          PARETO VERIFIED
                        </span>
                      </div>

                      {/* Interactive Promotion Gate Stepper */}
                      <div className="grid grid-cols-5 gap-1.5">
                        {PROMOTION_GATES.map((gate, idx) => {
                          const passed = idx <= activeGateIndex;
                          return (
                            <button
                              key={gate}
                              type="button"
                              onClick={() => setActiveGateIndex(idx)}
                              className={`py-2 px-1 text-center font-mono text-[9px] tracking-[0.06em] border transition-colors cursor-pointer ${
                                passed
                                  ? "border-white/30 bg-white/5 text-[#FFFFFF]"
                                  : "border-white/10 text-[#6f6f68] hover:border-white/25"
                              }`}
                            >
                              {gate}
                            </button>
                          );
                        })}
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="border border-white/10 bg-[#101010] p-3.5">
                          <div className="font-mono text-[9px] uppercase text-[#6f6f68]">
                            Evaluated Rollouts
                          </div>
                          <div className="font-sans text-xl text-[#FFFFFF] mt-1">
                            1,482,910
                          </div>
                        </div>
                        <div className="border border-white/10 bg-[#101010] p-3.5">
                          <div className="font-mono text-[9px] uppercase text-[#6f6f68]">
                            Verifier Parity
                          </div>
                          <div className="font-sans text-xl text-[#10b981] mt-1">
                            99.4%
                          </div>
                        </div>
                        <div className="border border-white/10 bg-[#101010] p-3.5">
                          <div className="font-mono text-[9px] uppercase text-[#6f6f68]">
                            p95 Control Latency
                          </div>
                          <div className="font-sans text-xl text-[#FFFFFF] mt-1">
                            18.4ms
                          </div>
                        </div>
                        <div className="border border-white/10 bg-[#101010] p-3.5">
                          <div className="font-mono text-[9px] uppercase text-[#6f6f68]">
                            OOD Validity Flags
                          </div>
                          <div className="font-sans text-xl text-[#f59e0b] mt-1">
                            12
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="h-[2px] w-full horos-heatmap-line opacity-75" />
                  </div>

                  {/* Overlapping Model Registry Card */}
                  <div className="mt-4 lg:mt-0 lg:w-[340px] lg:-mt-10 lg:-ml-6 relative z-10 border border-white/20 bg-[#121212] p-4">
                    <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.08em] uppercase text-[#8e8e86] mb-3">
                      <span>MODEL LINEAGE REGISTRY</span>
                      <span>4 TRACKS</span>
                    </div>
                    <div className="flex flex-col gap-2.5 font-mono text-[10px]">
                      {[
                        {
                          name: "MANIFOLD-001",
                          sub: "spatial-3d · sha256:9f2a",
                          dot: "bg-[#3b82f6]",
                        },
                        {
                          name: "IMPULSE-001",
                          sub: "embodied-ctrl · sha256:4c18",
                          dot: "bg-[#10b981]",
                        },
                        {
                          name: "PROBE-1-001",
                          sub: "humanoid-dyn · sha256:7d03",
                          dot: "bg-[#f59e0b]",
                        },
                        {
                          name: "AEROPROBE-1-001",
                          sub: "aero-operator · sha256:2e91",
                          dot: "bg-[#ec4899]",
                        },
                      ].map((m) => (
                        <div
                          key={m.name}
                          className="flex items-center justify-between border-b border-white/10 pb-2 last:border-b-0 last:pb-0"
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${m.dot}`}
                            />
                            <span className="text-[#FFFFFF]">{m.name}</span>
                          </div>
                          <span className="text-[#6f6f68] text-[9px]">
                            {m.sub}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ============================================================
                3. IMPROVE — HOROS Intelligence Graph & Reality Loop
               ============================================================ */}
            <div
              id="infra-improve"
              className="scroll-mt-24 lg:px-10 py-14 lg:py-20 flex flex-col gap-12"
            >
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
                <div className="max-w-[560px]">
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#9e9e94] mb-4">
                    <span className="inline-flex items-center justify-center w-4 h-4 bg-[#FFFFFF] text-[#151515] font-semibold text-[9px]">
                      3
                    </span>
                    <span>IMPROVE</span>
                  </div>
                  <h3 className="font-sans text-[22px] sm:text-[26px] leading-[1.3] font-normal text-[#888]">
                    <span className="text-[#FFFFFF]">
                      Turn physical evidence into{" "}
                      <span className="horos-heatmap-text font-normal">
                        stronger world models.
                      </span>
                    </span>{" "}
                    Every rollout, failure, and observation feeds the next
                    research cycle.
                  </h3>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <Link
                    href="/research"
                    className="inline-flex items-center justify-center gap-1.5 bg-[#FFFFFF] hover:bg-[#e5e5e5] text-[#151515] font-mono text-[10px] tracking-[0.06em] uppercase px-4 h-8 transition-colors"
                  >
                    <span>Explore Research</span>
                    <ArrowRight size={11} />
                  </Link>
                  {onOpenSignIn && (
                    <button
                      type="button"
                      onClick={onOpenSignIn}
                      className="inline-flex items-center justify-center border border-white/20 hover:bg-white/5 text-[#FFFFFF] font-mono text-[10px] tracking-[0.06em] uppercase px-4 h-8 transition-colors cursor-pointer"
                    >
                      Early Access
                    </button>
                  )}
                </div>
              </div>

              {/* HOROS Original: 3-Pillar Intelligence Graph + Spectrum Loop */}
              <div className="border border-white/10 bg-[#0b0b0b]">
                <div className="px-5 py-3.5 border-b border-white/10 bg-[#111111] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#FFFFFF]">
                    <span className="w-2 h-2 rounded-full horos-heatmap-line" />
                    <span>HOROS INTELLIGENCE GRAPH · REALITY LEARNING LOOP</span>
                  </div>
                  <span className="font-mono text-[9px] tracking-[0.08em] uppercase text-[#8e8e86]">
                    OBSERVE → GAP → GROUND TRUTH → TEACH → EVOLVE
                  </span>
                </div>

                <div className="p-6 lg:p-8 flex flex-col gap-6">
                  {/* 3 Connected Graph Pillars */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {GRAPH_PILLARS.map((pillar) => (
                      <div
                        key={pillar.id}
                        className="border border-white/10 bg-[#111111] p-4 flex flex-col gap-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#FFFFFF]">
                            {pillar.label}
                          </span>
                          <span
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: pillar.accent }}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-1.5">
                          {pillar.items.map((item) => (
                            <span
                              key={item}
                              className="px-2 py-1 border border-white/10 bg-[#0b0b0b] font-mono text-[9px] text-[#b8b8ae] truncate"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Continuous Spectrum Loop Bar */}
                  <div className="flex flex-col gap-2">
                    <div className="h-[3px] w-full horos-heatmap-line" />
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] tracking-[0.08em] uppercase text-[#8e8e86]">
                      <span>BUILD · ADAPT · EVALUATE</span>
                      <span className="text-[#FFFFFF]">
                        ADMISSION GATE: PROVENANCE + LEAKAGE + VERIFIER REVIEW
                      </span>
                      <span>VERIFIER SCORE 0.842</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 01 / 02 / 03 Loop Steps */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    num: "01",
                    title: "Observe & collect traces",
                    desc: "Record observations, sensor telemetry, trajectories, and model uncertainty with full lineage.",
                    href: "/horos",
                    cta: "Explore Lineage",
                  },
                  {
                    num: "02",
                    title: "Mine failures & ground truth",
                    desc: "Identify knowledge gaps and Sim2Real discrepancies, then admit verified data through governance gates.",
                    href: "/research#evaluation",
                    cta: "Explore Ground Truth",
                  },
                  {
                    num: "03",
                    title: "Teach & promote models",
                    desc: "Retrain or post-train candidates, verify against held-out splits, and promote only when evidence holds.",
                    href: "/horos#orchestration",
                    cta: "Explore Orchestrator",
                  },
                ].map((step, idx) => {
                  const active = activeImproveStep === idx;
                  return (
                    <div
                      key={step.num}
                      onMouseEnter={() => setActiveImproveStep(idx)}
                      className="pt-4 relative flex flex-col gap-2"
                    >
                      <div
                        className={`absolute top-0 left-0 right-0 h-[2px] transition-opacity ${
                          active
                            ? "horos-heatmap-line opacity-100"
                            : "bg-white/15 opacity-100"
                        }`}
                      />
                      <span className="font-mono text-[10px] text-[#6f6f68]">
                        {step.num}
                      </span>
                      <div className="font-sans text-[14px] text-[#FFFFFF] font-normal">
                        {step.title}
                      </div>
                      <p className="font-sans text-[12px] text-[#888] leading-relaxed">
                        {step.desc}
                      </p>
                      <Link
                        href={step.href}
                        className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.06em] uppercase text-[#8e8e86] hover:text-[#FFFFFF] mt-1 transition-colors"
                      >
                        <span>{step.cta}</span>
                        <ArrowRight size={10} />
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ============================================================
                4. RESEARCH COMPUTE & HARDWARE CO-DESIGN
               ============================================================ */}
            <div className="lg:px-10 py-14 lg:py-20 flex flex-col gap-12">
              <div className="max-w-[640px]">
                <h3 className="font-sans text-[22px] sm:text-[26px] leading-[1.3] font-normal text-[#888]">
                  <span className="text-[#FFFFFF]">
                    Dedicated research compute, tuned for physical AI.
                  </span>{" "}
                  Schedule training, simulation, and evaluation across GPU
                  clusters.
                </h3>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8">
                  {[
                    {
                      icon: <Server size={14} className="text-[#3b82f6]" />,
                      title: "H100 / H200 / B200 Clusters",
                      desc: "Select GPU topology for pretraining, physics simulation, and CFD surrogates.",
                    },
                    {
                      icon: <Network size={14} className="text-[#10b981]" />,
                      title: "Slurm + Kubernetes",
                      desc: "Unified job scheduling with strict run isolation and checkpoint recovery.",
                    },
                    {
                      icon: <Activity size={14} className="text-[#06b6d4]" />,
                      title: "InfiniBand & NVLink",
                      desc: "High-bandwidth interconnects for multi-node distributed training.",
                    },
                    {
                      icon: <Cpu size={14} className="text-[#f59e0b]" />,
                      title: "Kernel Autotuning",
                      desc: "Profile operators, memory bandwidth, and runtime bottlenecks.",
                    },
                    {
                      icon: <Database size={14} className="text-[#8b5cf6]" />,
                      title: "Immutable Data Paths",
                      desc: "Versioned Zarr, HDF5, and Parquet datasets pinned to manifests.",
                    },
                    {
                      icon: (
                        <ShieldCheck size={14} className="text-[#ec4899]" />
                      ),
                      title: "Boundary Governance",
                      desc: "Enforced permissions, audit logs, and isolated evaluation splits.",
                    },
                  ].map((item) => (
                    <div key={item.title} className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2 text-[#FFFFFF]">
                        {item.icon}
                        <span className="font-sans text-[13px] font-medium">
                          {item.title}
                        </span>
                      </div>
                      <p className="font-sans text-[12px] text-[#888] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Right: Cluster Monitor */}
                <div className="lg:col-span-7 border border-white/10 bg-[#0b0b0b]">
                  <div className="p-5 flex flex-col gap-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="border border-white/10 bg-[#101010] p-3.5">
                        <div className="font-mono text-[9px] uppercase text-[#6f6f68]">
                          GPU Utilization
                        </div>
                        <div className="font-sans text-lg text-[#FFFFFF] mt-1">
                          1610<span className="text-[#6f6f68]">/1731</span>
                        </div>
                        <div className="w-full h-1.5 bg-white/10 mt-2.5 overflow-hidden">
                          <div className="h-full horos-heatmap-line w-[93%]" />
                        </div>
                      </div>
                      <div className="border border-white/10 bg-[#101010] p-3.5">
                        <div className="font-mono text-[9px] uppercase text-[#6f6f68]">
                          Node Health
                        </div>
                        <div className="font-sans text-lg text-[#FFFFFF] mt-1">
                          217<span className="text-[#6f6f68]">/240</span>
                        </div>
                        <div className="w-full h-1.5 bg-white/10 mt-2.5 overflow-hidden">
                          <div className="h-full horos-heatmap-line w-[90%]" />
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col divide-y divide-white/10 border border-white/10 bg-[#101010]">
                      {[
                        {
                          tag: "TRAIN",
                          tagColor: "text-[#3b82f6] border-[#3b82f6]/40",
                          name: "manifold-3d-recon-v4",
                          meta: "64× H200 · Step 48,200",
                        },
                        {
                          tag: "RL",
                          tagColor: "text-[#10b981] border-[#10b981]/40",
                          name: "impulse-grpo-humanoid",
                          meta: "128× H100 · Isaac Lab Rollouts",
                        },
                        {
                          tag: "EVAL",
                          tagColor: "text-[#f59e0b] border-[#f59e0b]/40",
                          name: "probe1-contact-holdout",
                          meta: "16× H100 · Sealed Split",
                        },
                        {
                          tag: "CFD",
                          tagColor: "text-[#ec4899] border-[#ec4899]/40",
                          name: "aeroprobe1-fno-su2-airfoil",
                          meta: "32× H200 · RANS + LES",
                        },
                      ].map((job) => (
                        <div
                          key={job.name}
                          className="px-3.5 py-2.5 flex items-center justify-between gap-4 font-mono text-[10px]"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`px-1.5 py-0.5 border text-[8px] shrink-0 ${job.tagColor}`}
                            >
                              {job.tag}
                            </span>
                            <span className="text-[#FFFFFF] truncate">
                              {job.name}
                            </span>
                          </div>
                          <span className="text-[#6f6f68] text-[9px] shrink-0 hidden sm:inline">
                            {job.meta}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="h-[2px] w-full horos-heatmap-line opacity-75" />
                </div>
              </div>

              {/* Bottom 2-Column Compute Allocation Cards */}
              <div className="grid grid-cols-1 lg:grid-cols-2 border border-white/10 divide-y lg:divide-y-0 lg:divide-x divide-white/10 bg-[#0d0d0d]">
                <div className="p-6 flex flex-col justify-between gap-6">
                  <div>
                    <div className="font-sans text-[15px] text-[#FFFFFF] font-medium">
                      Shared Research Pool
                    </div>
                    <p className="font-sans text-[12px] text-[#888] mt-1.5 leading-relaxed">
                      Allocate idle cluster capacity dynamically across training,
                      RL rollouts, and held-out benchmark suites.
                    </p>
                  </div>

                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between font-mono text-[10px] text-[#8e8e86]">
                      <span>GPUS ACTIVE</span>
                      <span className="text-[#FFFFFF]">119 / 128</span>
                    </div>
                    <div className="flex gap-1 h-8">
                      {Array.from({ length: 16 }).map((_, i) => {
                        const spectrum = [
                          "bg-[#3b82f6]",
                          "bg-[#06b6d4]",
                          "bg-[#10b981]",
                          "bg-[#eab308]",
                          "bg-[#f97316]",
                          "bg-[#ec4899]",
                        ];
                        const cls =
                          i < 12
                            ? spectrum[Math.floor((i / 12) * spectrum.length)]
                            : i < 15
                              ? "bg-white/35"
                              : "bg-white/10";
                        return <span key={i} className={`flex-1 ${cls}`} />;
                      })}
                    </div>
                    <div className="flex items-center justify-between font-mono text-[9px] text-[#6f6f68] pt-1 border-t border-white/10">
                      <span>DEDICATED RESEARCH CLUSTER</span>
                      <span className="text-[#10b981]">93.0% UTILIZED</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 flex flex-col justify-between gap-6">
                  <div>
                    <div className="font-sans text-[15px] text-[#FFFFFF] font-medium">
                      Experiment Compute Sizing
                    </div>
                    <p className="font-sans text-[12px] text-[#888] mt-1.5 leading-relaxed">
                      Configure target GPU count and accelerator architecture
                      for manifests and simulation sweeps.
                    </p>
                  </div>

                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between font-mono text-[10px]">
                      <span className="text-[#6f6f68]">GPU COUNT</span>
                      <span className="text-[#FFFFFF]">{gpuCount} GPUS</span>
                    </div>
                    <input
                      type="range"
                      min={8}
                      max={256}
                      step={8}
                      value={gpuCount}
                      onChange={(e) => setGpuCount(Number(e.target.value))}
                      aria-label="GPU Count"
                      className="w-full accent-white cursor-pointer"
                    />
                    <div className="grid grid-cols-3 gap-2">
                      {GPU_SPECS.map((gpu) => {
                        const isSelected = gpu.id === selectedGpu;
                        return (
                          <button
                            key={gpu.id}
                            type="button"
                            onClick={() => setSelectedGpu(gpu.id)}
                            className={`relative p-2.5 text-left border font-mono transition-colors cursor-pointer ${
                              isSelected
                                ? "border-white/50 bg-white/5 text-[#FFFFFF]"
                                : "border-white/15 text-[#8e8e86] hover:border-white/35"
                            }`}
                          >
                            <div className="text-[11px] font-semibold">
                              {gpu.id}
                            </div>
                            <div className="text-[9px] text-[#6f6f68] mt-0.5">
                              {gpu.vramGb} GB {gpu.memType}
                            </div>
                            {isSelected && (
                              <span className="absolute bottom-0 left-0 right-0 h-[2px] horos-heatmap-line" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex items-center justify-between font-mono text-[9px] text-[#6f6f68] pt-1 border-t border-white/10">
                      <span>INTERCONNECT: {activeGpuSpec.interconnect}</span>
                      <span className="text-[#FFFFFF]">
                        TOTAL VRAM: {totalVramTb} TB
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
