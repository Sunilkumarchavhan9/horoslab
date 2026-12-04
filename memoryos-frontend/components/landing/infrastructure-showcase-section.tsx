"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Box,
  Cpu,
  Database,
  GitBranch,
  Layers,
  ShieldCheck,
  Terminal,
} from "lucide-react";

type InfraTabId = "train" | "verify" | "evolve";

const INFRA_RAIL_ITEMS: { id: InfraTabId; label: string }[] = [
  { id: "train", label: "DATA & TRAIN" },
  { id: "verify", label: "VERIFY & SERVE" },
  { id: "evolve", label: "EVOLVE & COMPUTE" },
];

const REWARD_POINTS = [
  18, 22, 20, 26, 29, 27, 34, 38, 36, 44, 49, 47, 54, 58, 56, 63, 68, 66, 73,
  76, 79, 82, 84,
];

const WORKLOAD_ROWS = [
  {
    tag: "TRAINING",
    name: "manifold-3d-recon-v4",
    cluster: "us-west · Scannet++-128xH200 · 12m ago",
  },
  {
    tag: "SIMULATION",
    name: "impulse-isaac-rollout-09",
    cluster: "us-east · IsaacLab-64xH100 · 24m ago",
  },
  {
    tag: "EVALUATION",
    name: "probe1-contact-holdout",
    cluster: "eu-central · MuJoCo-Verifier · 41m ago",
  },
  {
    tag: "SWEEP",
    name: "aeroprobe-fno-reynolds-02",
    cluster: "us-west · OpenFOAM-SU2 · 1h ago",
  },
];

export function InfrastructureShowcaseSection() {
  const [activeId, setActiveId] = useState<InfraTabId>("train");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    const ids: InfraTabId[] = ["train", "verify", "evolve"];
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
          const id = visible[0].target.id.replace("infra-", "") as InfraTabId;
          setActiveId(id);
        }
      },
      { rootMargin: "-25% 0px -50% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: InfraTabId) => {
    const el = document.getElementById(`infra-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleCopy = (key: string, text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    }
  };

  const quickstartCmd = [
    "horos run manifest  --model probe-1     --env isaac-sim-v2",
    "horos run posttrain --recipe grpo       --split held-out-03",
    "horos verify gate   --candidate ckpt-684 --policy strict",
  ].join("\n");

  const contractSnippet = `from horos.contracts import TaskContract, EnvironmentContract

env = EnvironmentContract(
    simulator="isaac-lab-2.1",
    task=TaskContract(
        id="probe1-contact-recovery",
        verifier="physics-consistency-v3",
    ),
)`;

  return (
    <section
      id="research-infrastructure"
      className="relative w-full bg-[#151515] text-[#FFFFFF] font-sans border-t border-white/10"
    >
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Sticky Index Rail */}
          <aside className="hidden lg:block lg:col-span-2 border-r border-white/10 pr-6">
            <div className="sticky top-28 py-16 flex flex-col gap-3">
              {INFRA_RAIL_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`group flex items-center gap-2.5 text-left font-mono text-[10px] tracking-[0.08em] uppercase transition-colors cursor-pointer py-1 ${
                      isActive
                        ? "text-[#FFFFFF]"
                        : "text-[#6f6f68] hover:text-[#b5b5ac]"
                    }`}
                  >
                    <span
                      className={`h-3.5 w-[2px] transition-colors ${
                        isActive
                          ? "bg-[#FFFFFF]"
                          : "bg-transparent group-hover:bg-white/30"
                      }`}
                    />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Main Infrastructure Column */}
          <div className="lg:col-span-10 divide-y divide-white/10">
            {/* ============================================================
                1. DATA & TRAIN
               ============================================================ */}
            <div
              id="infra-train"
              className="scroll-mt-24 lg:px-10 py-14 lg:py-20 flex flex-col gap-12"
            >
              <div className="max-w-[660px]">
                <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#9e9e94] mb-3">
                  <span className="inline-flex items-center justify-center w-4 h-4 bg-[#FFFFFF] text-[#151515] font-semibold text-[9px]">
                    1
                  </span>
                  <span>DATA &amp; TRAINING</span>
                </div>
                <h3 className="font-sans text-[22px] sm:text-[26px] leading-[1.3] font-normal text-[#888]">
                  <span className="text-[#FFFFFF]">
                    Grounded data, post-training, and simulation.
                  </span>{" "}
                  Curate versioned datasets, train across SFT, DPO, GRPO, and
                  RL, and evaluate inside reproducible world environments.
                </h3>
              </div>

              {/* Left capabilities + Right orchestrator telemetry card */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 flex flex-col divide-y divide-white/10">
                  <div className="pb-6 flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-[#FFFFFF]">
                      <Database size={14} className="text-[#8e8e86]" />
                      <span className="font-sans text-[14px] font-medium">
                        Data Engine &amp; Ground Truth
                      </span>
                    </div>
                    <p className="font-sans text-[12px] text-[#888] leading-relaxed">
                      Versioned dataset manifests, failure mining, physical
                      telemetry provenance, and leakage-isolated evaluation
                      splits.
                    </p>
                    <Link
                      href="/research#data"
                      className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.05em] uppercase text-[#FFFFFF]/80 hover:text-[#FFFFFF] mt-1"
                    >
                      <span>Explore Data Engine</span>
                      <ArrowRight size={10} />
                    </Link>
                  </div>

                  <div className="py-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2 text-[#FFFFFF]">
                        <GitBranch size={13} className="text-[#8e8e86]" />
                        <span className="font-sans text-[13px] font-medium">
                          Model Lineage
                        </span>
                      </div>
                      <p className="font-sans text-[12px] text-[#888] leading-relaxed">
                        Track base weights, adapters, code commits, and
                        artifact digests per checkpoint.
                      </p>
                      <Link
                        href="/horos#training"
                        className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.05em] uppercase text-[#FFFFFF]/80 hover:text-[#FFFFFF] mt-1"
                      >
                        <span>Training Lineage</span>
                        <ArrowRight size={10} />
                      </Link>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2 text-[#FFFFFF]">
                        <Layers size={13} className="text-[#8e8e86]" />
                        <span className="font-sans text-[13px] font-medium">
                          Post-Training &amp; RL
                        </span>
                      </div>
                      <p className="font-sans text-[12px] text-[#888] leading-relaxed">
                        SFT, LoRA, DPO, GRPO, and reward verification with
                        reward-gaming checks.
                      </p>
                      <Link
                        href="/horos#orchestration"
                        className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.05em] uppercase text-[#FFFFFF]/80 hover:text-[#FFFFFF] mt-1"
                      >
                        <span>Orchestrator</span>
                        <ArrowRight size={10} />
                      </Link>
                    </div>
                  </div>

                  <div className="pt-6 flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-[#FFFFFF]">
                      <Box size={14} className="text-[#8e8e86]" />
                      <span className="font-sans text-[14px] font-medium">
                        Simulation &amp; Environment Factory
                      </span>
                    </div>
                    <p className="font-sans text-[12px] text-[#888] leading-relaxed">
                      Versioned Task, Environment, and Evaluator contracts for
                      Isaac Lab, MuJoCo, and Sim2Real transfer.
                    </p>
                    <Link
                      href="/research#simulation"
                      className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.05em] uppercase text-[#FFFFFF]/80 hover:text-[#FFFFFF] mt-1"
                    >
                      <span>Explore Environments</span>
                      <ArrowRight size={10} />
                    </Link>
                  </div>
                </div>

                {/* Right: Orchestrator Run Telemetry Card */}
                <div className="lg:col-span-7 relative border border-white/10 bg-[#0b0b0b]">
                  <div className="flex items-center justify-between px-4 h-9 border-b border-white/10 bg-[#121212] font-mono text-[10px] tracking-[0.06em] uppercase text-[#8e8e86]">
                    <div className="flex items-center gap-4">
                      <span className="text-[#FFFFFF] border-b border-white pb-2 -mb-2.5">
                        Overview
                      </span>
                      <span>Data</span>
                      <span>Lineage</span>
                      <span>Checkpoints</span>
                    </div>
                    <span className="text-[#6f6f68]">ORCHESTRATOR RUN</span>
                  </div>

                  <div className="p-5 flex flex-col gap-5">
                    <div>
                      <div className="flex items-baseline justify-between mb-2">
                        <span className="font-sans text-[22px] text-[#FFFFFF] font-normal">
                          68.40%
                        </span>
                        <span className="font-mono text-[10px] text-[#6f6f68] uppercase">
                          684 / 1000 STEPS · PROBE-1-001
                        </span>
                      </div>
                      <div className="grid grid-cols-24 gap-1 h-3">
                        {Array.from({ length: 24 }).map((_, idx) => (
                          <div
                            key={idx}
                            className={
                              idx < 17 ? "bg-white/75" : "bg-white/10"
                            }
                          />
                        ))}
                      </div>
                    </div>

                    {/* Reward / Convergence SVG */}
                    <div className="border border-white/10 bg-[#101010] p-4">
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase text-[#8e8e86] mb-3">
                        <span>Validation Accuracy &amp; Calibration</span>
                        <span className="text-[#FFFFFF]">+0.842</span>
                      </div>
                      <svg
                        viewBox="0 0 440 120"
                        className="w-full h-28 overflow-visible"
                      >
                        <line
                          x1="0"
                          y1="30"
                          x2="440"
                          y2="30"
                          stroke="rgba(255,255,255,0.06)"
                        />
                        <line
                          x1="0"
                          y1="60"
                          x2="440"
                          y2="60"
                          stroke="rgba(255,255,255,0.06)"
                        />
                        <line
                          x1="0"
                          y1="90"
                          x2="440"
                          y2="90"
                          stroke="rgba(255,255,255,0.06)"
                        />
                        <polyline
                          fill="none"
                          stroke="rgba(255,255,255,0.85)"
                          strokeWidth="1.5"
                          points={REWARD_POINTS.map(
                            (v, i) =>
                              `${(i * 440) / (REWARD_POINTS.length - 1)},${110 - v}`,
                          ).join(" ")}
                        />
                      </svg>
                    </div>

                    {/* Floating Corner-Bracketed Manifest Metadata */}
                    <div className="relative border border-white/15 bg-[#121212] p-4 grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-[10px]">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-px -left-px w-2 h-2 border-t border-l border-white/50"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-px -right-px w-2 h-2 border-b border-r border-white/50"
                      />
                      <div>
                        <div className="text-[#6f6f68] uppercase mb-1">
                          Status
                        </div>
                        <div className="text-[#FFFFFF] uppercase">VERIFIED</div>
                      </div>
                      <div>
                        <div className="text-[#6f6f68] uppercase mb-1">
                          Track
                        </div>
                        <div className="text-[#FFFFFF]">PROBE-1-001</div>
                      </div>
                      <div>
                        <div className="text-[#6f6f68] uppercase mb-1">
                          Split
                        </div>
                        <div className="text-[#FFFFFF]">held-out-env-03</div>
                      </div>
                      <div>
                        <div className="text-[#6f6f68] uppercase mb-1">
                          Artifact
                        </div>
                        <div className="text-[#FFFFFF]">sha256:9f4c..e1</div>
                      </div>
                    </div>
                  </div>
                  <div className="h-[2px] w-full horos-heatmap-line opacity-70" />
                </div>
              </div>

              {/* Two Contract / Manifest Code Cards */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="border border-white/10 bg-[#0b0b0b] flex flex-col justify-between">
                  <div className="p-5 flex flex-col gap-3">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.06em] text-[#8e8e86]">
                      <span>Experiment Manifest CLI</span>
                      <button
                        type="button"
                        onClick={() => handleCopy("cli", quickstartCmd)}
                        className="text-[#FFFFFF]/70 hover:text-[#FFFFFF] cursor-pointer"
                      >
                        {copiedKey === "cli" ? "COPIED" : "COPY"}
                      </button>
                    </div>
                    <pre className="font-mono text-[11px] leading-[1.7] text-[#d6d6ce] overflow-x-auto">
                      {quickstartCmd}
                    </pre>
                  </div>
                  <div className="px-5 py-3 border-t border-white/10 flex items-center gap-2 font-mono text-[10px] uppercase">
                    <Link
                      href="/horos#orchestration"
                      className="px-2.5 py-1 border border-white/15 hover:border-white/40 text-[#FFFFFF]"
                    >
                      MANIFEST SPEC
                    </Link>
                    <Link
                      href="/research#data"
                      className="px-2.5 py-1 border border-white/15 hover:border-white/40 text-[#888] hover:text-[#FFFFFF]"
                    >
                      DATA CONTRACTS
                    </Link>
                  </div>
                </div>

                <div className="border border-white/10 bg-[#0b0b0b] flex flex-col justify-between">
                  <div className="p-5 flex flex-col gap-3">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.06em] text-[#8e8e86]">
                      <span>Versioned Environment Contract</span>
                      <button
                        type="button"
                        onClick={() => handleCopy("contract", contractSnippet)}
                        className="text-[#FFFFFF]/70 hover:text-[#FFFFFF] cursor-pointer"
                      >
                        {copiedKey === "contract" ? "COPIED" : "COPY"}
                      </button>
                    </div>
                    <pre className="font-mono text-[11px] leading-[1.7] text-[#d6d6ce] overflow-x-auto">
                      {contractSnippet}
                    </pre>
                  </div>
                  <div className="px-5 py-3 border-t border-white/10 flex items-center gap-2 font-mono text-[10px] uppercase">
                    <Link
                      href="/research#simulation"
                      className="px-2.5 py-1 border border-white/15 hover:border-white/40 text-[#FFFFFF]"
                    >
                      ENVIRONMENTS
                    </Link>
                    <Link
                      href="/research#evaluation"
                      className="px-2.5 py-1 border border-white/15 hover:border-white/40 text-[#888] hover:text-[#FFFFFF]"
                    >
                      VERIFIER FABRIC
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* ============================================================
                2. VERIFY & SERVE
               ============================================================ */}
            <div
              id="infra-verify"
              className="scroll-mt-24 lg:px-10 py-14 lg:py-20 flex flex-col gap-12"
            >
              <div className="max-w-[660px]">
                <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#9e9e94] mb-3">
                  <span className="inline-flex items-center justify-center w-4 h-4 bg-[#FFFFFF] text-[#151515] font-semibold text-[9px]">
                    2
                  </span>
                  <span>VERIFICATION &amp; RUNTIME</span>
                </div>
                <h3 className="font-sans text-[22px] sm:text-[26px] leading-[1.3] font-normal text-[#888]">
                  <span className="text-[#FFFFFF]">
                    Independent evaluation and controlled inference.
                  </span>{" "}
                  Every candidate is checked for contamination, leakage, and
                  hardware-level latency before promotion.
                </h3>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 flex flex-col divide-y divide-white/10">
                  <div className="pb-6 flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-[#FFFFFF]">
                      <Terminal size={14} className="text-[#8e8e86]" />
                      <span className="font-sans text-[14px] font-medium">
                        HOROS Inference Harness
                      </span>
                    </div>
                    <p className="font-sans text-[12px] text-[#888] leading-relaxed">
                      Normalized execution across vLLM, SGLang, TensorRT-LLM,
                      and custom kernels, reporting TTFT, tail latency, and
                      task parity together.
                    </p>
                    <Link
                      href="/economics"
                      className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.05em] uppercase text-[#FFFFFF]/80 hover:text-[#FFFFFF] mt-1"
                    >
                      <span>Compute &amp; Harness</span>
                      <ArrowRight size={10} />
                    </Link>
                  </div>

                  <div className="py-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-1.5">
                      <span className="font-sans text-[13px] font-medium text-[#FFFFFF]">
                        Integrity Checks
                      </span>
                      <p className="font-sans text-[12px] text-[#888] leading-relaxed">
                        Benchmark contamination, holdout leakage, and reward
                        gaming detection.
                      </p>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <span className="font-sans text-[13px] font-medium text-[#FFFFFF]">
                        Promotion Gate
                      </span>
                      <p className="font-sans text-[12px] text-[#888] leading-relaxed">
                        Explicit REJECT, REVISE, SHADOW, CANARY, or PROMOTE
                        decisions.
                      </p>
                    </div>
                  </div>

                  <div className="pt-6 flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-[#FFFFFF]">
                      <ShieldCheck size={14} className="text-[#8e8e86]" />
                      <span className="font-sans text-[14px] font-medium">
                        Physical Execution Boundary
                      </span>
                    </div>
                    <p className="font-sans text-[12px] text-[#888] leading-relaxed">
                      Strict isolation between simulation and real hardware,
                      with explicit safety envelopes, actuator limits, and
                      human authorization.
                    </p>
                    <Link
                      href="/horos#deployment"
                      className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.05em] uppercase text-[#FFFFFF]/80 hover:text-[#FFFFFF] mt-1"
                    >
                      <span>Deployment Controls</span>
                      <ArrowRight size={10} />
                    </Link>
                  </div>
                </div>

                {/* Right: Harness Metrics + Model Registry Gate */}
                <div className="lg:col-span-7 border border-white/10 bg-[#0b0b0b]">
                  <div className="flex items-center justify-between px-4 h-9 border-b border-white/10 bg-[#121212] font-mono text-[10px] uppercase tracking-[0.06em] text-[#8e8e86]">
                    <span>Inference &amp; Gate Telemetry</span>
                    <span className="text-[#FFFFFF]">HOLD-OUT VERIFIED</span>
                  </div>

                  <div className="p-5 flex flex-col gap-5">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="border border-white/10 bg-[#101010] p-3.5">
                        <div className="font-mono text-[10px] text-[#6f6f68] uppercase mb-1">
                          Evaluated Trajectories
                        </div>
                        <div className="font-sans text-[22px] text-[#FFFFFF]">
                          1,482,910
                        </div>
                      </div>
                      <div className="border border-white/10 bg-[#101010] p-3.5">
                        <div className="font-mono text-[10px] text-[#6f6f68] uppercase mb-1">
                          Verifier Integrity
                        </div>
                        <div className="font-sans text-[22px] text-[#FFFFFF]">
                          99.94%
                        </div>
                      </div>
                      <div className="border border-white/10 bg-[#101010] p-3.5">
                        <div className="font-mono text-[10px] text-[#6f6f68] uppercase mb-1">
                          Control Loop Latency
                        </div>
                        <div className="font-sans text-[22px] text-[#FFFFFF]">
                          38ms
                        </div>
                      </div>
                      <div className="border border-white/10 bg-[#101010] p-3.5">
                        <div className="font-mono text-[10px] text-[#6f6f68] uppercase mb-1">
                          Leakage Violations
                        </div>
                        <div className="font-sans text-[22px] text-[#FFFFFF]">
                          0
                        </div>
                      </div>
                    </div>

                    <div className="border border-white/15 bg-[#121212] p-4 flex flex-col gap-3">
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase text-[#8e8e86]">
                        <span>Model Track Registry</span>
                        <span>4 Active Programs</span>
                      </div>
                      <div className="divide-y divide-white/10 font-mono text-[11px]">
                        {[
                          {
                            name: "MANIFOLD-001",
                            domain: "3D Spatial Reconstruction",
                            gate: "PHASE 1 BASELINE",
                          },
                          {
                            name: "IMPULSE-001",
                            domain: "Embodied Skill Control",
                            gate: "PHASE 1 BASELINE",
                          },
                          {
                            name: "PROBE-1-001",
                            domain: "Humanoid Contact Prediction",
                            gate: "SHADOW VERIFY",
                          },
                          {
                            name: "AEROPROBE-1-001",
                            domain: "2D Airfoil Flow Surrogate",
                            gate: "SOLVER VALIDATE",
                          },
                        ].map((row) => (
                          <div
                            key={row.name}
                            className="py-2 flex items-center justify-between gap-4"
                          >
                            <div>
                              <span className="text-[#FFFFFF]">{row.name}</span>
                              <span className="text-[#6f6f68] ml-2 hidden sm:inline">
                                {row.domain}
                              </span>
                            </div>
                            <span className="text-[10px] text-[#8e8e86]">
                              {row.gate}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ============================================================
                3. EVOLVE & COMPUTE
               ============================================================ */}
            <div
              id="infra-evolve"
              className="scroll-mt-24 lg:px-10 py-14 lg:py-20 flex flex-col gap-12"
            >
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
                <div className="max-w-[620px]">
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#9e9e94] mb-3">
                    <span className="inline-flex items-center justify-center w-4 h-4 bg-[#FFFFFF] text-[#151515] font-semibold text-[9px]">
                      3
                    </span>
                    <span>REALITY LEARNING LOOP</span>
                  </div>
                  <h3 className="font-sans text-[22px] sm:text-[26px] leading-[1.3] font-normal text-[#888]">
                    <span className="text-[#FFFFFF]">
                      Turn physical outcomes into better world models.
                    </span>{" "}
                    Every observation, failure, and verified consequence feeds
                    back into the next research cycle.
                  </h3>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <Link
                    href="/horos"
                    className="inline-flex items-center justify-center gap-1.5 bg-[#FFFFFF] hover:bg-[#e5e5e5] text-[#151515] font-mono text-[10px] tracking-[0.06em] uppercase px-4 h-8 transition-colors"
                  >
                    <span>Explore Architecture</span>
                    <ArrowRight size={11} strokeWidth={2.2} />
                  </Link>
                  <Link
                    href="/research"
                    className="inline-flex items-center justify-center gap-1.5 border border-white/20 hover:border-white/45 text-[#FFFFFF] font-mono text-[10px] tracking-[0.06em] uppercase px-4 h-8 transition-colors"
                  >
                    <span>Research Specs</span>
                  </Link>
                </div>
              </div>

              {/* HOROS Intelligence Graph & Closed-Loop Architecture */}
              <div className="relative border border-white/10 bg-[#0b0b0b]">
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

                <div className="flex flex-wrap items-center justify-between gap-2 px-4 min-h-[36px] border-b border-white/10 bg-[#121212] font-mono text-[10px] tracking-[0.08em] uppercase">
                  <div className="flex items-center gap-2 text-[#8e8e86]">
                    <span className="w-1.5 h-1.5 rounded-full horos-heatmap-line shrink-0" />
                    <span className="text-[#FFFFFF]">
                      HOROS INTELLIGENCE GRAPH
                    </span>
                    <span className="text-[#4a4a44]">·</span>
                    <span className="hidden sm:inline text-[#7e7e76]">
                      REALITY LEARNING LOOP
                    </span>
                  </div>
                  <span className="text-[#6f6f68]">
                    PROVENANCE &amp; ADMISSION VERIFIED
                  </span>
                </div>

                {/* 4-Stage Closed-Loop Pipeline */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10 border-b border-white/10">
                  {[
                    {
                      step: "01",
                      title: "Observe Reality",
                      detail: "Sensors, physical state, trajectories & telemetry",
                    },
                    {
                      step: "02",
                      title: "Knowledge Gap",
                      detail: "Unknowns, uncertainty & failure mining",
                    },
                    {
                      step: "03",
                      title: "Verify & Admit",
                      detail: "Ground truth, rights & leakage isolation",
                    },
                    {
                      step: "04",
                      title: "Teach & Evolve",
                      detail: "Candidate training, promotion & next mission",
                    },
                  ].map((stage, idx) => (
                    <div
                      key={stage.step}
                      className="p-5 flex flex-col justify-between gap-3 bg-[#0e0e0e]"
                    >
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase">
                        <span className="text-[#6f6f68]">STAGE {stage.step}</span>
                        {idx < 3 ? (
                          <ArrowRight size={11} className="text-[#6f6f68]" />
                        ) : (
                          <span className="text-[#8e8e86]">LOOP → 01</span>
                        )}
                      </div>
                      <div>
                        <div className="font-sans text-[14px] font-medium text-[#FFFFFF] mb-1">
                          {stage.title}
                        </div>
                        <p className="font-sans text-[12px] text-[#888] leading-relaxed">
                          {stage.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* 3-Pillar Intelligence Graph Matrix */}
                <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 bg-[#0b0b0b]">
                  {[
                    {
                      pillar: "REALITY",
                      items: [
                        "World State",
                        "Physical State",
                        "Sensors & Telemetry",
                        "Reality Knowledge",
                      ],
                    },
                    {
                      pillar: "INTELLIGENCE",
                      items: [
                        "Models & Versions",
                        "Data & Context",
                        "Training & Capabilities",
                        "Runtime & Compute",
                      ],
                    },
                    {
                      pillar: "HISTORY",
                      items: [
                        "Experience & Lessons",
                        "Verified Evidence",
                        "Evaluations & Outcomes",
                        "Lineage & Provenance",
                      ],
                    },
                  ].map((col) => (
                    <div key={col.pillar} className="p-5 flex flex-col gap-3">
                      <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#FFFFFF]">
                        {col.pillar}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {col.items.map((item) => (
                          <span
                            key={item}
                            className="font-mono text-[10px] px-2 py-1 border border-white/10 bg-[#121212] text-[#9e9e94]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="h-[2px] w-full horos-heatmap-line opacity-70" />
              </div>

              {/* 01 / 02 / 03 Loop Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="border-t border-white/15 pt-4 flex flex-col gap-2">
                  <span className="font-mono text-[10px] text-[#6f6f68]">01</span>
                  <span className="font-sans text-[14px] font-medium text-[#FFFFFF]">
                    Observe &amp; Mine Failures
                  </span>
                  <p className="font-sans text-[12px] text-[#888] leading-relaxed">
                    Capture sensor telemetry, model uncertainty, and physical
                    consequences with full artifact digest provenance.
                  </p>
                </div>

                <div className="border-t border-white/15 pt-4 flex flex-col gap-2">
                  <span className="font-mono text-[10px] text-[#6f6f68]">02</span>
                  <span className="font-sans text-[14px] font-medium text-[#FFFFFF]">
                    Admission &amp; Ground Truth
                  </span>
                  <p className="font-sans text-[12px] text-[#888] leading-relaxed">
                    Verify rights, privacy, deduplication, and leakage isolation
                    before admitting lessons into eligible training splits.
                  </p>
                </div>

                <div className="border-t border-white/15 pt-4 flex flex-col gap-2">
                  <span className="font-mono text-[10px] text-[#6f6f68]">03</span>
                  <span className="font-sans text-[14px] font-medium text-[#FFFFFF]">
                    Teach &amp; Evolve
                  </span>
                  <p className="font-sans text-[12px] text-[#888] leading-relaxed">
                    Launch candidate experiments against frozen baselines and
                    promote only when held-out evidence confirms improvement.
                  </p>
                </div>
              </div>

              {/* Dedicated Research Compute Strip */}
              <div className="border-t border-white/10 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 flex flex-col gap-6">
                  <div>
                    <h4 className="font-sans text-[20px] leading-[1.3] font-normal text-[#888]">
                      <span className="text-[#FFFFFF]">
                        Research compute built for physical AI.
                      </span>{" "}
                      Orchestrated multi-node clusters for training, simulation,
                      and verified evaluation.
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-[12px]">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-[#FFFFFF] font-medium">
                        <Cpu size={13} className="text-[#8e8e86]" />
                        <span>Multi-Node Clusters</span>
                      </div>
                      <p className="text-[#888] leading-relaxed">
                        H100, H200, and B200 allocation tuned for 3D world
                        models and neural operators.
                      </p>
                    </div>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-[#FFFFFF] font-medium">
                        <Activity size={13} className="text-[#8e8e86]" />
                        <span>Slurm + Kubernetes</span>
                      </div>
                      <p className="text-[#888] leading-relaxed">
                        Isolated training, rollout, and evaluation workers with
                        automatic checkpoint recovery.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 border border-white/10 bg-[#0b0b0b] p-5 flex flex-col gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="border border-white/10 bg-[#101010] p-3">
                      <div className="font-mono text-[10px] text-[#6f6f68] uppercase mb-1">
                        Cluster Utilization
                      </div>
                      <div className="font-sans text-[18px] text-[#FFFFFF] mb-2">
                        1,610 / 1,731{" "}
                        <span className="text-[11px] font-mono text-[#888]">
                          GPUs
                        </span>
                      </div>
                      <div className="h-1 w-full bg-white/10">
                        <div className="h-full w-[93%] bg-white/80" />
                      </div>
                    </div>
                    <div className="border border-white/10 bg-[#101010] p-3">
                      <div className="font-mono text-[10px] text-[#6f6f68] uppercase mb-1">
                        Node Health
                      </div>
                      <div className="font-sans text-[18px] text-[#FFFFFF] mb-2">
                        217 / 240{" "}
                        <span className="text-[11px] font-mono text-[#888]">
                          ACTIVE
                        </span>
                      </div>
                      <div className="h-1 w-full bg-white/10">
                        <div className="h-full w-[90%] bg-white/80" />
                      </div>
                    </div>
                  </div>

                  <div className="divide-y divide-white/10 border border-white/10 bg-[#101010]">
                    {WORKLOAD_ROWS.map((job) => (
                      <div
                        key={job.name}
                        className="px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 font-mono text-[10px]"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="text-[#6f6f68] uppercase w-20 shrink-0">
                            {job.tag}
                          </span>
                          <span className="text-[#FFFFFF]">{job.name}</span>
                        </div>
                        <span className="text-[#6f6f68]">{job.cluster}</span>
                      </div>
                    ))}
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
