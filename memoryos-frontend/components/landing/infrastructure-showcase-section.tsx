"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Box,
  Check,
  Cpu,
  Database,
  GitBranch,
  Layers,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import {
  CornerNodeBox,
  HEATMAP_COLORS,
  PixelMatrixBackdrop,
  SplitPixelButton,
} from "@/components/editorial/heatmap-primitives";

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

type OrchestratorTabId = "overview" | "data" | "lineage" | "checkpoints";

/** Interactive 4-tab Orchestrator Run card — every tab renders its own distinct HOROS heatmap chart. */
function OrchestratorRunCard() {
  const [tab, setTab] = useState<OrchestratorTabId>("overview");
  const pts = REWARD_POINTS.map((v, i) => ({
    x: (i * 440) / (REWARD_POINTS.length - 1),
    y: 112 - v,
  }));
  const linePts = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const last = pts[pts.length - 1];

  return (
    <div className="lg:col-span-7">
      <CornerNodeBox accentColor={HEATMAP_COLORS[0]} withMatrix>
        {/* Interactive tab bar */}
        <div className="flex items-center justify-between px-4 h-10 border-b border-black/10 dark:border-white/10 bg-[#fafafa] dark:bg-[#121212] font-mono text-[10px] tracking-[0.08em] uppercase">
          <div className="flex items-center gap-4 h-full">
            {(
              [
                { id: "overview", label: "Overview" },
                { id: "data", label: "Data" },
                { id: "lineage", label: "Lineage" },
                { id: "checkpoints", label: "Checkpoints" },
              ] as const
            ).map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`relative h-full inline-flex items-center transition-colors cursor-pointer ${
                    active
                      ? "text-[#111111] dark:text-[#FFFFFF] font-semibold"
                      : "text-[#71717a] dark:text-[#7e7e76] hover:text-[#111111] dark:hover:text-[#FFFFFF]"
                  }`}
                >
                  {t.label}
                  {active && (
                    <span
                      className="absolute bottom-0 left-0 right-0 h-[2px] horos-heatmap-line"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
          <span className="hidden sm:inline text-[#71717a] dark:text-[#6f6f68]">
            Orchestrator Run
          </span>
        </div>

        <div className="p-5 sm:p-6 flex flex-col gap-5">
          {tab === "overview" && (
            <>
              <div>
                <div className="flex items-baseline justify-between mb-2.5">
                  <span className="font-mono text-[26px] tracking-tight horos-heatmap-text">
                    68.40%
                  </span>
                  <span className="font-mono text-[10px] text-[#71717a] dark:text-[#6f6f68] uppercase">
                    684 / 1000 Steps · PROBE-1-001
                  </span>
                </div>
                <div className="grid grid-cols-24 gap-[3px] h-3.5" style={{ gridTemplateColumns: "repeat(24, minmax(0, 1fr))" }}>
                  {Array.from({ length: 24 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="rounded-none"
                      style={{
                        backgroundColor:
                          idx < 17
                            ? HEATMAP_COLORS[Math.min(6, Math.floor((idx / 17) * 7))]
                            : "rgba(128,128,128,0.16)",
                        opacity: idx < 17 ? 0.92 : 1,
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="border border-black/10 dark:border-white/10 bg-[#fafafa] dark:bg-[#090909] p-4">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase text-[#71717a] dark:text-[#8e8e86] mb-3">
                  <span>Validation Accuracy &amp; Calibration</span>
                  <span className="font-semibold horos-heatmap-text">+0.842</span>
                </div>
                <svg viewBox="0 0 440 124" className="w-full h-32 overflow-visible">
                  <defs>
                    <linearGradient id="orchHeatLine" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#2563eb" />
                      <stop offset="18%" stopColor="#06b6d4" />
                      <stop offset="36%" stopColor="#75bf00" />
                      <stop offset="54%" stopColor="#eab308" />
                      <stop offset="72%" stopColor="#f97316" />
                      <stop offset="88%" stopColor="#ec4899" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                    <linearGradient id="orchHeatArea" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#2563eb" stopOpacity="0.18" />
                      <stop offset="50%" stopColor="#75bf00" stopOpacity="0.16" />
                      <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.2" />
                    </linearGradient>
                  </defs>
                  {[24, 54, 84, 112].map((y) => (
                    <line
                      key={y}
                      x1="0"
                      y1={y}
                      x2="440"
                      y2={y}
                      stroke="rgba(128,128,128,0.16)"
                      strokeDasharray={y === 112 ? undefined : "2 4"}
                    />
                  ))}
                  <polygon
                    fill="url(#orchHeatArea)"
                    points={`0,112 ${linePts} 440,112`}
                  />
                  <polyline
                    fill="none"
                    stroke="url(#orchHeatLine)"
                    strokeWidth="2.6"
                    points={linePts}
                  />
                  <circle cx={last.x} cy={last.y} r="7" fill="#8b5cf6" fillOpacity="0.28" />
                  <circle cx={last.x} cy={last.y} r="3.5" fill="#ec4899" stroke="#ffffff" strokeWidth="1.2" />
                </svg>
              </div>
            </>
          )}

          {tab === "data" && (
            <div className="flex flex-col gap-4">
              <div className="flex items-baseline justify-between">
                <span className="font-serif text-[20px] text-[#111111] dark:text-[#FFFFFF]">
                  Leakage-Isolated Splits
                </span>
                <span className="font-mono text-[10px] uppercase text-[#0891b2] dark:text-[#06b6d4]">
                  400 Episodes Verified
                </span>
              </div>
              <div className="border border-black/10 dark:border-white/10 bg-[#fafafa] dark:bg-[#090909] p-5 grid grid-cols-4 gap-4 items-end h-[188px]">
                {[
                  { label: "Train", pct: 70, blocks: 10, color: HEATMAP_COLORS[0], note: "280 ep" },
                  { label: "Val", pct: 15, blocks: 5, color: HEATMAP_COLORS[1], note: "60 ep" },
                  { label: "Held-Out", pct: 12, blocks: 4, color: HEATMAP_COLORS[2], note: "48 ep" },
                  { label: "Quarantine", pct: 3, blocks: 2, color: HEATMAP_COLORS[5], note: "12 ep" },
                ].map((col) => (
                  <div key={col.label} className="flex flex-col items-center gap-1.5">
                    <span className="font-mono text-[10px] font-semibold" style={{ color: col.color }}>
                      {col.pct}%
                    </span>
                    <div className="w-full flex flex-col-reverse gap-[3px]">
                      {Array.from({ length: col.blocks }).map((_, b) => (
                        <div
                          key={b}
                          className="w-full h-2.5 rounded-none"
                          style={{ backgroundColor: col.color, opacity: 0.45 + (b / col.blocks) * 0.55 }}
                        />
                      ))}
                    </div>
                    <span className="font-mono text-[9.5px] uppercase text-[#111111] dark:text-[#FFFFFF] mt-1">
                      {col.label}
                    </span>
                    <span className="font-mono text-[9px] text-[#71717a] dark:text-[#777]">
                      {col.note}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "lineage" && (
            <div className="flex flex-col gap-4">
              <div className="flex items-baseline justify-between">
                <span className="font-serif text-[20px] text-[#111111] dark:text-[#FFFFFF]">
                  Immutable Provenance Chain
                </span>
                <span className="font-mono text-[10px] uppercase text-[#7c3aed] dark:text-[#a78bfa]">
                  SHA-256 Bound
                </span>
              </div>
              <div className="border border-black/10 dark:border-white/10 bg-[#fafafa] dark:bg-[#090909] p-5 flex flex-col gap-3">
                {[
                  { node: "Base Weights v1", digest: "sha256:4a1e..09b", tag: "FROZEN", color: HEATMAP_COLORS[0] },
                  { node: "LoRA Adapter r16", digest: "sha256:88c2..d41", tag: "MERGED", color: HEATMAP_COLORS[1] },
                  { node: "GRPO Policy Stage", digest: "sha256:1b7f..e2a", tag: "EVALUATED", color: HEATMAP_COLORS[2] },
                  { node: "Candidate ckpt-684", digest: "sha256:9f4c..e10", tag: "VERIFIED", color: HEATMAP_COLORS[6] },
                ].map((step, i) => (
                  <div key={step.node} className="relative flex items-center justify-between gap-3">
                    {i < 3 && (
                      <span
                        className="absolute left-[4.5px] top-5 w-[1px] h-5"
                        style={{ backgroundColor: step.color, opacity: 0.45 }}
                        aria-hidden="true"
                      />
                    )}
                    <div className="flex items-center gap-3">
                      <span className="w-2.5 h-2.5 shrink-0" style={{ backgroundColor: step.color }} />
                      <div>
                        <div className="text-[12.5px] font-medium text-[#111111] dark:text-[#FFFFFF]">
                          {step.node}
                        </div>
                        <div className="font-mono text-[9.5px] text-[#71717a] dark:text-[#777]">
                          {step.digest}
                        </div>
                      </div>
                    </div>
                    <span
                      className="font-mono text-[9px] px-2 py-0.5 border"
                      style={{ color: step.color, borderColor: `${step.color}55` }}
                    >
                      {step.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "checkpoints" && (
            <div className="flex flex-col gap-4">
              <div className="flex items-baseline justify-between">
                <span className="font-serif text-[20px] text-[#111111] dark:text-[#FFFFFF]">
                  Checkpoint Calibration Meters
                </span>
                <span className="font-mono text-[10px] uppercase text-[#65a30d] dark:text-[#a3e635]">
                  Best: ckpt-684
                </span>
              </div>
              <div className="border border-black/10 dark:border-white/10 bg-[#fafafa] dark:bg-[#090909] p-5 flex flex-col gap-3.5">
                {[
                  { id: "ckpt-250", score: 52, val: "0.520", color: HEATMAP_COLORS[0] },
                  { id: "ckpt-400", score: 66, val: "0.664", color: HEATMAP_COLORS[1] },
                  { id: "ckpt-550", score: 77, val: "0.771", color: HEATMAP_COLORS[2] },
                  { id: "ckpt-684", score: 88, val: "0.842", color: HEATMAP_COLORS[4] },
                ].map((c) => {
                  const blocks = Math.round((c.score / 100) * 20);
                  return (
                    <div key={c.id} className="grid grid-cols-[72px_1fr_44px] items-center gap-3 font-mono text-[10px]">
                      <span className="text-[#111111] dark:text-[#FFFFFF]">{c.id}</span>
                      <div className="grid grid-cols-20 gap-[2px] h-3" style={{ gridTemplateColumns: "repeat(20, minmax(0, 1fr))" }}>
                        {Array.from({ length: 20 }).map((_, b) => (
                          <div
                            key={b}
                            className="rounded-none"
                            style={{
                              backgroundColor:
                                b < blocks
                                  ? HEATMAP_COLORS[Math.min(6, Math.floor((b / 20) * 7))]
                                  : "rgba(128,128,128,0.14)",
                            }}
                          />
                        ))}
                      </div>
                      <span className="text-right font-semibold" style={{ color: c.color }}>
                        {c.val}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Manifest metadata footer */}
          <div className="border border-black/10 dark:border-white/15 bg-white dark:bg-[#121212] p-4 grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-[10px]">
            <div>
              <div className="text-[#71717a] dark:text-[#6f6f68] uppercase mb-1">Status</div>
              <div className="text-[#65a30d] dark:text-[#a3e635] font-semibold uppercase">Verified</div>
            </div>
            <div>
              <div className="text-[#71717a] dark:text-[#6f6f68] uppercase mb-1">Track</div>
              <div className="text-[#111111] dark:text-[#FFFFFF]">PROBE-1-001</div>
            </div>
            <div>
              <div className="text-[#71717a] dark:text-[#6f6f68] uppercase mb-1">Split</div>
              <div className="text-[#111111] dark:text-[#FFFFFF]">held-out-env-03</div>
            </div>
            <div>
              <div className="text-[#71717a] dark:text-[#6f6f68] uppercase mb-1">Artifact</div>
              <div className="text-[#0891b2] dark:text-[#06b6d4]">sha256:9f4c..e1</div>
            </div>
          </div>
        </div>
      </CornerNodeBox>
    </div>
  );
}

/** Seamless zero-gap 5×4 sharp square curtain that ripples left/right outward from the exact hover spot. */
function SquareRippleCurtain({ color }: { color: string }) {
  const [origin, setOrigin] = useState<{ row: number; col: number } | null>(null);
  const cols = 5;
  const rows = 4;

  const handleEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(0.999, (e.clientX - rect.left) / Math.max(1, rect.width)));
    const y = Math.max(0, Math.min(0.999, (e.clientY - rect.top) / Math.max(1, rect.height)));
    setOrigin({ col: Math.floor(x * cols), row: Math.floor(y * rows) });
  };

  return (
    <div
      className="absolute inset-0 grid grid-cols-5 grid-rows-4 gap-0 z-[1]"
      onPointerEnter={handleEnter}
      onPointerLeave={() => setOrigin(null)}
      aria-hidden="true"
    >
      {Array.from({ length: cols * rows }).map((_, idx) => {
        const row = Math.floor(idx / cols);
        const col = idx % cols;
        let delay = 0;
        if (origin) {
          const dx = col - origin.col;
          const dy = Math.abs(row - origin.row);
          const ring = Math.abs(dx) + dy;
          // Alternate left-first / right-first outward from the exact hovered square.
          const sideBias = dx === 0 ? 0 : (ring % 2 === 1 ? (dx < 0 ? 18 : 42) : (dx > 0 ? 18 : 42));
          delay = ring * 55 + sideBias;
        }
        return (
          <div
            key={idx}
            className="w-full h-full rounded-none pointer-events-none transition-opacity duration-150"
            style={{
              backgroundColor: color,
              opacity: origin ? 1 : 0,
              transitionDelay: `${origin ? delay : (idx % 5) * 15}ms`,
            }}
          />
        );
      })}
    </div>
  );
}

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
      className="relative w-full bg-[#151515] text-[#FFFFFF] font-sans"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[152px_1fr] items-start">
          {/* Left Sticky Gutter Rail */}
          <div className="lg:sticky lg:top-28 pt-12 lg:pt-16 pb-6 flex lg:flex-col gap-3 font-mono text-[10px] tracking-[0.08em] uppercase">
            {INFRA_RAIL_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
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
                1. DATA & TRAIN
               ============================================================ */}
            <div
              id="infra-train"
              className="scroll-mt-24 lg:px-10 py-14 lg:py-20 flex flex-col gap-12"
            >
              <div className="max-w-[660px]">
                <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] uppercase text-[#71717a] dark:text-[#9e9e94] mb-3">
                  <span className="inline-flex items-center justify-center w-4 h-4 horos-heatmap-line text-[#0a0a0a] font-semibold text-[9px]">
                    1
                  </span>
                  <span>DATA &amp; TRAINING</span>
                </div>
                <h3 className="font-serif text-[30px] sm:text-[36px] leading-[1.15] font-normal tracking-tight text-[#111111] dark:text-[#FFFFFF]">
                  Grounded data, post-training, and simulation.
                </h3>
                <p className="mt-3 font-sans text-[14.5px] leading-[1.68] text-[#52525b] dark:text-[#888]">
                  Curate versioned datasets, train across SFT, DPO, GRPO, and RL, and evaluate inside reproducible world environments.
                </p>
              </div>

              {/* Left capabilities + Right orchestrator telemetry card */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 flex flex-col divide-y divide-black/10 dark:divide-white/10">
                  <div className="pb-6 flex flex-col gap-2.5">
                    <div className="flex items-center gap-2 text-[#111111] dark:text-[#FFFFFF]">
                      <Database size={14} style={{ color: HEATMAP_COLORS[0] }} />
                      <span className="font-serif text-[20px] font-normal">
                        Data Engine &amp; Ground Truth
                      </span>
                    </div>
                    <p className="font-sans text-[13px] text-[#52525b] dark:text-[#888] leading-[1.68]">
                      Versioned dataset manifests, failure mining, physical
                      telemetry provenance, and leakage-isolated evaluation
                      splits.
                    </p>
                    <div className="mt-2">
                      <SplitPixelButton
                        onClick={() => {}}
                        label="Explore Data Engine"
                        variant="chevron"
                      />
                    </div>
                  </div>

                  <div className="py-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2 text-[#111111] dark:text-[#FFFFFF]">
                        <GitBranch size={13} style={{ color: HEATMAP_COLORS[1] }} />
                        <span className="font-serif text-[17px] font-normal">
                          Model Lineage
                        </span>
                      </div>
                      <p className="font-sans text-[12.5px] text-[#52525b] dark:text-[#888] leading-relaxed">
                        Track base weights, adapters, code commits, and
                        artifact digests per checkpoint.
                      </p>
                      <button
                        type="button"
                        onClick={() => {}}
                        className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.05em] uppercase text-[#0891b2] hover:opacity-75 mt-1 cursor-default"
                      >
                        <span>Training Lineage</span>
                        <ArrowRight size={10} />
                      </button>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2 text-[#111111] dark:text-[#FFFFFF]">
                        <Layers size={13} style={{ color: HEATMAP_COLORS[6] }} />
                        <span className="font-serif text-[17px] font-normal">
                          Post-Training &amp; RL
                        </span>
                      </div>
                      <p className="font-sans text-[12.5px] text-[#52525b] dark:text-[#888] leading-relaxed">
                        SFT, LoRA, DPO, GRPO, and reward verification with
                        reward-gaming checks.
                      </p>
                      <button
                        type="button"
                        onClick={() => {}}
                        className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.05em] uppercase text-[#7c3aed] hover:opacity-75 mt-1 cursor-default"
                      >
                        <span>Orchestrator</span>
                        <ArrowRight size={10} />
                      </button>
                    </div>
                  </div>

                  <div className="pt-6 flex flex-col gap-2.5">
                    <div className="flex items-center gap-2 text-[#111111] dark:text-[#FFFFFF]">
                      <Box size={14} style={{ color: HEATMAP_COLORS[2] }} />
                      <span className="font-serif text-[20px] font-normal">
                        Simulation &amp; Environment Factory
                      </span>
                    </div>
                    <p className="font-sans text-[13px] text-[#52525b] dark:text-[#888] leading-[1.68]">
                      Versioned task, environment, and evaluator contracts for
                      Isaac Lab, MuJoCo, and sim-to-real transfer.
                    </p>
                    <div className="mt-2">
                      <SplitPixelButton
                        onClick={() => {}}
                        label="Explore Environments"
                        variant="edge-bar"
                      />
                    </div>
                  </div>
                </div>

                {/* Right: Interactive 4-Tab Orchestrator Run Card */}
                <OrchestratorRunCard />
              </div>

              {/* Two Corner-Node Contract / Manifest Code Cards */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <CornerNodeBox label="Experiment Manifest CLI" accentColor={HEATMAP_COLORS[0]}>
                  <div className="p-5 flex flex-col gap-3">
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => handleCopy("cli", quickstartCmd)}
                        className="font-mono text-[9.5px] uppercase tracking-[0.08em] px-2 py-0.5 border border-black/15 dark:border-white/15 text-[#52525b] dark:text-[#d6d6ce] hover:border-[#06b6d4] cursor-pointer"
                      >
                        {copiedKey === "cli" ? "Copied" : "Copy"}
                      </button>
                    </div>
                    <pre className="font-mono text-[11px] leading-[1.7] text-[#27272a] dark:text-[#d6d6ce] overflow-x-auto">
                      {quickstartCmd}
                    </pre>
                  </div>
                  <div className="px-5 py-3 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase">
                    <Link
                      href="/horos#orchestration"
                      className="px-2.5 py-1 border border-black/15 dark:border-white/15 hover:border-[#06b6d4] text-[#111111] dark:text-[#FFFFFF]"
                    >
                      Manifest Spec
                    </Link>
                    <Link
                      href="/research#data"
                      className="px-2.5 py-1 border border-black/15 dark:border-white/15 hover:border-[#06b6d4] text-[#52525b] dark:text-[#888] hover:text-[#111111] dark:hover:text-[#FFFFFF]"
                    >
                      Data Contracts
                    </Link>
                  </div>
                </CornerNodeBox>

                <CornerNodeBox label="Versioned Environment Contract" accentColor={HEATMAP_COLORS[2]}>
                  <div className="p-5 flex flex-col gap-3">
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => handleCopy("contract", contractSnippet)}
                        className="font-mono text-[9.5px] uppercase tracking-[0.08em] px-2 py-0.5 border border-black/15 dark:border-white/15 text-[#52525b] dark:text-[#d6d6ce] hover:border-[#75bf00] cursor-pointer"
                      >
                        {copiedKey === "contract" ? "Copied" : "Copy"}
                      </button>
                    </div>
                    <pre className="font-mono text-[11px] leading-[1.7] text-[#27272a] dark:text-[#d6d6ce] overflow-x-auto">
                      {contractSnippet}
                    </pre>
                  </div>
                  <div className="px-5 py-3 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase">
                    <Link
                      href="/research#simulation"
                      className="px-2.5 py-1 border border-black/15 dark:border-white/15 hover:border-[#75bf00] text-[#111111] dark:text-[#FFFFFF]"
                    >
                      Environments
                    </Link>
                    <Link
                      href="/research#evaluation"
                      className="px-2.5 py-1 border border-black/15 dark:border-white/15 hover:border-[#75bf00] text-[#52525b] dark:text-[#888] hover:text-[#111111] dark:hover:text-[#FFFFFF]"
                    >
                      Verifier Fabric
                    </Link>
                  </div>
                </CornerNodeBox>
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
                <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] uppercase text-[#71717a] dark:text-[#9e9e94] mb-3">
                  <span className="inline-flex items-center justify-center w-4 h-4 horos-heatmap-line text-[#0a0a0a] font-semibold text-[9px]">
                    2
                  </span>
                  <span>VERIFICATION &amp; RUNTIME</span>
                </div>
                <h3 className="font-serif text-[30px] sm:text-[36px] leading-[1.15] font-normal tracking-tight text-[#111111] dark:text-[#FFFFFF]">
                  Independent evaluation and controlled inference.
                </h3>
                <p className="mt-3 font-sans text-[14.5px] leading-[1.68] text-[#52525b] dark:text-[#888]">
                  Every candidate is checked for contamination, leakage, and hardware-level latency before promotion.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 flex flex-col divide-y divide-black/10 dark:divide-white/10">
                  <div className="pb-6 flex flex-col gap-2.5">
                    <div className="flex items-center gap-2 text-[#111111] dark:text-[#FFFFFF]">
                      <Terminal size={14} style={{ color: HEATMAP_COLORS[1] }} />
                      <span className="font-serif text-[20px] font-normal">
                        HOROS Inference Harness
                      </span>
                    </div>
                    <p className="font-sans text-[13px] text-[#52525b] dark:text-[#888] leading-[1.68]">
                      Normalized execution across vLLM, SGLang, TensorRT-LLM,
                      and custom kernels, reporting time to first token, tail latency, and
                      task parity together.
                    </p>
                    <div className="mt-2">
                      <SplitPixelButton
                        onClick={() => {}}
                        label="Compute & Harness"
                        variant="chevron"
                      />
                    </div>
                  </div>

                  <div className="py-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-1.5">
                      <span className="font-serif text-[17px] font-normal text-[#111111] dark:text-[#FFFFFF]">
                        Integrity Checks
                      </span>
                      <p className="font-sans text-[12.5px] text-[#52525b] dark:text-[#888] leading-relaxed">
                        Benchmark contamination, holdout leakage, and reward
                        gaming detection.
                      </p>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <span className="font-serif text-[17px] font-normal text-[#111111] dark:text-[#FFFFFF]">
                        Promotion Gate
                      </span>
                      <p className="font-sans text-[12.5px] text-[#52525b] dark:text-[#888] leading-relaxed">
                        Explicit reject, revise, shadow, canary, or promote
                        decisions.
                      </p>
                    </div>
                  </div>

                  <div className="pt-6 flex flex-col gap-2.5">
                    <div className="flex items-center gap-2 text-[#111111] dark:text-[#FFFFFF]">
                      <ShieldCheck size={14} style={{ color: HEATMAP_COLORS[2] }} />
                      <span className="font-serif text-[20px] font-normal">
                        Physical Execution Boundary
                      </span>
                    </div>
                    <p className="font-sans text-[13px] text-[#52525b] dark:text-[#888] leading-[1.68]">
                      Strict isolation between simulation and real hardware,
                      with explicit safety envelopes, actuator limits, and
                      human authorization.
                    </p>
                    <div className="mt-2">
                      <SplitPixelButton
                        onClick={() => {}}
                        label="Deployment Controls"
                        variant="edge-bar"
                      />
                    </div>
                  </div>
                </div>

                {/* Right: Corner-Node Telemetry Panel with Static Rotated Cube Backdrop */}
                <div className="lg:col-span-7">
                  <CornerNodeBox
                    label="Inference & Gate Telemetry"
                    badge="Hold-Out Verified"
                    accentColor={HEATMAP_COLORS[1]}
                    withMatrix
                  >
                    <div className="p-5 sm:p-6 flex flex-col gap-5">
                      <div className="grid grid-cols-2 gap-3.5">
                        {[
                          { label: "Evaluated Trajectories", value: "1,482,910", heat: false },
                          { label: "Verifier Integrity", value: "99.94%", heat: true },
                          { label: "Control Loop Latency", value: "38ms", heat: false },
                          { label: "Leakage Violations", value: "0", heat: true },
                        ].map((stat) => (
                          <div
                            key={stat.label}
                            className="relative border border-black/10 dark:border-white/10 bg-[#fafafa] dark:bg-[#090909] p-4 transition-transform duration-300 hover:-translate-y-0.5 overflow-hidden"
                          >
                            <span
                              className="absolute top-0 left-0 right-0 h-[2px] horos-heatmap-line"
                              aria-hidden="true"
                            />
                            <div className="font-mono text-[9.5px] tracking-[0.06em] text-[#71717a] dark:text-[#7e7e76] uppercase mb-1.5">
                              {stat.label}
                            </div>
                            <div
                              className={`font-mono text-[24px] tracking-tight ${
                                stat.heat
                                  ? "horos-heatmap-text"
                                  : "text-[#111111] dark:text-[#FFFFFF]"
                              }`}
                            >
                              {stat.value}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="border border-black/10 dark:border-white/15 bg-white dark:bg-[#0b0b0b] p-4 flex flex-col gap-3">
                        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.08em] uppercase text-[#71717a] dark:text-[#8e8e86]">
                          <span>Model Track Registry</span>
                          <span className="text-[#0891b2] dark:text-[#06b6d4]">4 Active Programs</span>
                        </div>
                        <div className="divide-y divide-black/10 dark:divide-white/10 font-mono text-[11px]">
                          {[
                            {
                              name: "MANIFOLD-001",
                              domain: "3D Spatial Reconstruction",
                              gate: "PHASE 1 BASELINE",
                              color: HEATMAP_COLORS[0],
                            },
                            {
                              name: "IMPULSE-001",
                              domain: "Embodied Skill Control",
                              gate: "PHASE 1 BASELINE",
                              color: HEATMAP_COLORS[1],
                            },
                            {
                              name: "PROBE-1-001",
                              domain: "Humanoid Contact Prediction",
                              gate: "SHADOW VERIFY",
                              color: HEATMAP_COLORS[2],
                            },
                            {
                              name: "AEROPROBE-1-001",
                              domain: "2D Airfoil Flow Surrogate",
                              gate: "SOLVER VALIDATE",
                              color: HEATMAP_COLORS[6],
                            },
                          ].map((row) => (
                            <div
                              key={row.name}
                              className="py-2.5 flex items-center justify-between gap-4 hover:bg-[#fafafa] dark:hover:bg-[#121212] px-1.5 -mx-1.5 transition-colors"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span
                                  className="w-2 h-2 shrink-0"
                                  style={{ backgroundColor: row.color }}
                                  aria-hidden="true"
                                />
                                <span className="text-[#111111] dark:text-[#FFFFFF] font-medium shrink-0">
                                  {row.name}
                                </span>
                                <span className="text-[#71717a] dark:text-[#6f6f68] truncate hidden sm:inline">
                                  {row.domain}
                                </span>
                              </div>
                              <span
                                className="text-[9.5px] tracking-[0.06em] shrink-0 px-2 py-0.5 border"
                                style={{
                                  color: row.color,
                                  borderColor: `${row.color}55`,
                                }}
                              >
                                {row.gate}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CornerNodeBox>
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
                <div className="max-w-[600px]">
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] uppercase text-[#9e9e94] mb-3">
                    <span className="inline-flex items-center justify-center w-4 h-4 horos-heatmap-line text-[#0a0a0a] font-semibold text-[9px]">
                      3
                    </span>
                    <span>REALITY LEARNING LOOP</span>
                  </div>
                  <h3 className="font-serif text-[30px] sm:text-[38px] leading-[1.12] font-normal tracking-tight text-[#FFFFFF]">
                    Turn physical outcomes into better world models.
                  </h3>
                  <p className="mt-3 font-sans text-[14.5px] leading-[1.65] text-[#888] max-w-[520px]">
                    Every observation, failure, and verified consequence feeds back into the next research cycle.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <SplitPixelButton
                    onClick={() => {}}
                    label="Explore Architecture"
                    variant="chevron"
                  />
                  <SplitPixelButton
                    onClick={() => {}}
                    label="Research Specs"
                    variant="edge-bar"
                  />
                </div>
              </div>

              {/* 3-Column Alternating Editorial Showcase (inspired by reference journey layout) */}
              <div className="border border-white/10 grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-white/10 bg-[#0d0d0d]">
                {/* Column /01 — Top black index bar, visual stage upper, editorial text lower */}
                <div className="group/pillar flex flex-col justify-between">
                  <div className="flex items-center justify-between px-4 h-9 bg-[#050505] border-b border-white/10 font-mono text-[10px] tracking-[0.1em]">
                    <span className="horos-on-dark-text" style={{ color: "#FFFFFF" }}>/01</span>
                    <span className="w-2 h-2 transition-transform duration-300 group-hover/pillar:scale-125" style={{ backgroundColor: HEATMAP_COLORS[0] }} aria-hidden="true" />
                  </div>
                  <div className="relative flex-1 min-h-[270px] p-6 sm:p-8 flex items-center justify-center overflow-hidden bg-[#101010]">
                    <PixelMatrixBackdrop tone="dark" className="opacity-70" />
                    <SquareRippleCurtain color="rgba(96, 165, 250, 0.24)" />
                    {/* Idle Checklist Card — fades subtly to reveal Live Telemetry Card on hover */}
                    <div className="relative z-10 w-full max-w-[270px] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/pillar:-translate-y-2 group-hover/pillar:scale-[0.98]">
                      <CornerNodeBox
                        label="REALITY"
                        badge="STAGE 01"
                        accentColor={HEATMAP_COLORS[0]}
                      >
                        <div className="p-4 flex flex-col gap-2.5 text-[12px]">
                          {[
                            { name: "World State", live: "500 Hz" },
                            { name: "Physical State", live: "Synced" },
                            { name: "Sensors & Telemetry", live: "Active" },
                            { name: "Reality Knowledge", live: "Indexed" },
                          ].map((item, idx) => (
                            <div key={item.name} className="flex items-center justify-between gap-2 text-[#d6d6ce]">
                              <span className="inline-flex items-center gap-2">
                                <span className="w-1.5 h-1.5" style={{ backgroundColor: HEATMAP_COLORS[0] }} />
                                {item.name}
                              </span>
                              <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px]">
                                <span
                                  className="opacity-0 -translate-x-1 group-hover/pillar:opacity-100 group-hover/pillar:translate-x-0 transition-all duration-300"
                                  style={{ color: HEATMAP_COLORS[1], transitionDelay: `${180 + idx * 70}ms` }}
                                >
                                  {item.live}
                                </span>
                                <Check
                                  size={12}
                                  className="transition-transform duration-300 group-hover/pillar:scale-110"
                                  style={{ color: HEATMAP_COLORS[1], transitionDelay: `${180 + idx * 70}ms` }}
                                />
                              </span>
                            </div>
                          ))}
                        </div>
                      </CornerNodeBox>
                    </div>
                  </div>
                  <div className="p-6 sm:p-7 border-t border-white/10 bg-[#121212]">
                    <h4 className="font-serif text-[23px] font-normal text-[#FFFFFF] leading-tight">
                      Observe &amp; Mine Failures
                    </h4>
                    <p className="mt-2.5 font-sans text-[13px] leading-[1.68] text-[#8e8e86]">
                      Capture sensor telemetry, model uncertainty, and physical consequences with full artifact digest provenance.
                    </p>
                  </div>
                </div>

                {/* Column /02 — Alternating rhythm on desktop; normal /02-on-top order on mobile */}
                <div className="group/pillar flex flex-col justify-between">
                  <div className="order-3 lg:order-1 p-6 sm:p-7 border-t lg:border-t-0 lg:border-b border-white/10 bg-[#121212]">
                    <h4 className="font-serif text-[23px] font-normal text-[#FFFFFF] leading-tight">
                      Admission &amp; Ground Truth
                    </h4>
                    <p className="mt-2.5 font-sans text-[13px] leading-[1.68] text-[#8e8e86]">
                      Verify rights, privacy, deduplication, and leakage isolation before admitting lessons into eligible training splits.
                    </p>
                  </div>
                  <div className="order-2 relative flex-1 min-h-[270px] p-6 sm:p-8 flex items-center justify-center overflow-hidden bg-[#101010]">
                    <PixelMatrixBackdrop tone="dark" className="opacity-70" />
                    <SquareRippleCurtain color="rgba(163, 230, 53, 0.22)" />
                    <div className="relative z-10 w-full max-w-[270px] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/pillar:-translate-y-2 group-hover/pillar:scale-[0.98]">
                      <CornerNodeBox
                        label="INTELLIGENCE"
                        badge="VERIFIED"
                        accentColor={HEATMAP_COLORS[2]}
                      >
                        <div className="p-4 flex flex-col gap-2.5 text-[12px]">
                          {[
                            { name: "Models & Versions", live: "Pinned" },
                            { name: "Data & Context", live: "Isolated" },
                            { name: "Training & Capabilities", live: "Gated" },
                            { name: "Runtime & Compute", live: "SHA-256" },
                          ].map((item, idx) => (
                            <div key={item.name} className="flex items-center justify-between gap-2 text-[#d6d6ce]">
                              <span className="inline-flex items-center gap-2">
                                <span className="w-1.5 h-1.5" style={{ backgroundColor: HEATMAP_COLORS[2] }} />
                                {item.name}
                              </span>
                              <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px]">
                                <span
                                  className="opacity-0 -translate-x-1 group-hover/pillar:opacity-100 group-hover/pillar:translate-x-0 transition-all duration-300"
                                  style={{ color: HEATMAP_COLORS[2], transitionDelay: `${180 + idx * 70}ms` }}
                                >
                                  {item.live}
                                </span>
                                <Check
                                  size={12}
                                  className="transition-transform duration-300 group-hover/pillar:scale-110"
                                  style={{ color: HEATMAP_COLORS[2], transitionDelay: `${180 + idx * 70}ms` }}
                                />
                              </span>
                            </div>
                          ))}
                        </div>
                      </CornerNodeBox>
                    </div>
                  </div>
                  <div className="order-1 lg:order-3 flex items-center justify-between px-4 h-9 bg-[#050505] border-b lg:border-b-0 lg:border-t border-white/10 font-mono text-[10px] tracking-[0.1em]">
                    <span className="horos-on-dark-text" style={{ color: "#FFFFFF" }}>/02</span>
                    <span className="w-2 h-2 transition-transform duration-300 group-hover/pillar:scale-125" style={{ backgroundColor: HEATMAP_COLORS[2] }} aria-hidden="true" />
                  </div>
                </div>

                {/* Column /03 — Visual stage upper, editorial text lower */}
                <div className="group/pillar flex flex-col justify-between">
                  <div className="flex items-center justify-between px-4 h-9 bg-[#050505] border-b border-white/10 font-mono text-[10px] tracking-[0.1em]">
                    <span className="horos-on-dark-text" style={{ color: "#FFFFFF" }}>/03</span>
                    <span className="w-2 h-2 transition-transform duration-300 group-hover/pillar:scale-125" style={{ backgroundColor: HEATMAP_COLORS[6] }} aria-hidden="true" />
                  </div>
                  <div className="relative flex-1 min-h-[270px] p-6 sm:p-8 flex items-center justify-center overflow-hidden bg-[#101010]">
                    <PixelMatrixBackdrop tone="dark" className="opacity-70" />
                    <SquareRippleCurtain color="rgba(167, 139, 250, 0.24)" />
                    <div className="relative z-10 w-full max-w-[270px] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/pillar:-translate-y-2 group-hover/pillar:scale-[0.98]">
                      <CornerNodeBox
                        label="HISTORY"
                        badge="LOOP → 01"
                        accentColor={HEATMAP_COLORS[6]}
                      >
                        <div className="p-4 flex flex-col gap-2.5 text-[12px]">
                          {[
                            { name: "Experience & Lessons", live: "Logged" },
                            { name: "Verified Evidence", live: "Immutable" },
                            { name: "Evaluations & Outcomes", live: "Held-Out" },
                            { name: "Lineage & Provenance", live: "Traceable" },
                          ].map((item, idx) => (
                            <div key={item.name} className="flex items-center justify-between gap-2 text-[#d6d6ce]">
                              <span className="inline-flex items-center gap-2">
                                <span className="w-1.5 h-1.5" style={{ backgroundColor: HEATMAP_COLORS[6] }} />
                                {item.name}
                              </span>
                              <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px]">
                                <span
                                  className="opacity-0 -translate-x-1 group-hover/pillar:opacity-100 group-hover/pillar:translate-x-0 transition-all duration-300"
                                  style={{ color: HEATMAP_COLORS[5], transitionDelay: `${180 + idx * 70}ms` }}
                                >
                                  {item.live}
                                </span>
                                <Check
                                  size={12}
                                  className="transition-transform duration-300 group-hover/pillar:scale-110"
                                  style={{ color: HEATMAP_COLORS[5], transitionDelay: `${180 + idx * 70}ms` }}
                                />
                              </span>
                            </div>
                          ))}
                        </div>
                      </CornerNodeBox>
                    </div>
                  </div>
                  <div className="p-6 sm:p-7 border-t border-white/10 bg-[#121212]">
                    <h4 className="font-serif text-[23px] font-normal text-[#FFFFFF] leading-tight">
                      Teach &amp; Evolve
                    </h4>
                    <p className="mt-2.5 font-sans text-[13px] leading-[1.68] text-[#8e8e86]">
                      Launch candidate experiments against frozen baselines and promote only when held-out evidence confirms improvement.
                    </p>
                  </div>
                </div>
              </div>

              {/* Close section wrapper neatly */}
              <div className="hidden">
                <div>
                  <p>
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
              <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 flex flex-col gap-6">
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#0891b2] dark:text-[#06b6d4] mb-2">
                      Compute Fabric
                    </div>
                    <h4 className="font-serif text-[26px] sm:text-[30px] leading-[1.18] font-normal tracking-tight text-[#111111] dark:text-[#FFFFFF]">
                      Research compute built for physical AI.
                    </h4>
                    <p className="mt-2.5 text-[14px] leading-[1.68] text-[#52525b] dark:text-[#888]">
                      Orchestrated multi-node clusters for training, simulation, and verified evaluation.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-[12.5px]">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2 text-[#111111] dark:text-[#FFFFFF] font-medium">
                        <Cpu size={14} style={{ color: HEATMAP_COLORS[0] }} />
                        <span>Multi-Node Clusters</span>
                      </div>
                      <p className="text-[#52525b] dark:text-[#888] leading-relaxed">
                        H100, H200, and B200 allocation tuned for 3D world models and neural operators.
                      </p>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2 text-[#111111] dark:text-[#FFFFFF] font-medium">
                        <Activity size={14} style={{ color: HEATMAP_COLORS[2] }} />
                        <span>Slurm + Kubernetes</span>
                      </div>
                      <p className="text-[#52525b] dark:text-[#888] leading-relaxed">
                        Isolated training, rollout, and evaluation workers with automatic checkpoint recovery.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <CornerNodeBox
                    label="Cluster Telemetry"
                    badge="Live Pool"
                    accentColor={HEATMAP_COLORS[0]}
                    withMatrix
                  >
                    <div className="p-5 flex flex-col gap-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div className="border border-black/10 dark:border-white/10 bg-[#fafafa] dark:bg-[#090909] p-4">
                          <div className="font-mono text-[9.5px] tracking-[0.08em] text-[#71717a] dark:text-[#7e7e76] uppercase mb-1.5">
                            Cluster Utilization
                          </div>
                          <div className="font-mono text-[20px] mb-2.5 flex items-baseline gap-1.5">
                            <span className="horos-heatmap-text font-semibold">1,610 / 1,731</span>
                            <span className="text-[10.5px] text-[#71717a] dark:text-[#888]">GPUs</span>
                          </div>
                          <div className="h-[3px] w-full bg-black/10 dark:bg-white/10 overflow-hidden">
                            <div className="h-full w-[93%] horos-heatmap-line" />
                          </div>
                        </div>
                        <div className="border border-black/10 dark:border-white/10 bg-[#fafafa] dark:bg-[#090909] p-4">
                          <div className="font-mono text-[9.5px] tracking-[0.08em] text-[#71717a] dark:text-[#7e7e76] uppercase mb-1.5">
                            Node Health
                          </div>
                          <div className="font-mono text-[20px] mb-2.5 flex items-baseline gap-1.5">
                            <span className="horos-heatmap-text font-semibold">217 / 240</span>
                            <span className="text-[10.5px] text-[#71717a] dark:text-[#888]">ACTIVE</span>
                          </div>
                          <div className="h-[3px] w-full bg-black/10 dark:bg-white/10 overflow-hidden">
                            <div className="h-full w-[90%] horos-heatmap-line" />
                          </div>
                        </div>
                      </div>

                      <div className="divide-y divide-black/10 dark:divide-white/10 border border-black/10 dark:border-white/10 bg-white dark:bg-[#0b0b0b]">
                        {WORKLOAD_ROWS.map((job, idx) => {
                          const accent = HEATMAP_COLORS[idx % HEATMAP_COLORS.length];
                          return (
                            <div
                              key={job.name}
                              className="px-4 py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 font-mono text-[10.5px] hover:bg-[#fafafa] dark:hover:bg-[#121212] transition-colors"
                            >
                              <div className="flex items-center gap-2.5">
                                <span className="w-1.5 h-1.5 shrink-0" style={{ backgroundColor: accent }} aria-hidden="true" />
                                <span
                                  className="uppercase px-1.5 py-0.5 text-[9px] border shrink-0"
                                  style={{ color: accent, borderColor: `${accent}55` }}
                                >
                                  {job.tag}
                                </span>
                                <span className="text-[#111111] dark:text-[#FFFFFF] font-medium">
                                  {job.name}
                                </span>
                              </div>
                              <span className="text-[#71717a] dark:text-[#7e7e76]">{job.cluster}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </CornerNodeBox>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
