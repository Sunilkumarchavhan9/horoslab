     "use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Share2,
} from "lucide-react";
import { LandingNavbar } from "@/components/landing/landing-navbar";
import { LandingFooter } from "@/components/landing/landing-footer";
import {
  CornerNodeBox,
  FormulaBox,
  HEATMAP_COLORS,
  HeatmapPixelStrip,
  InteractiveSafetyGateCalc,
  PixelMatrixBackdrop,
  SplitPixelButton,
} from "@/components/editorial/heatmap-primitives";

const TOC_ITEMS = [
  { id: "abstract", label: "Abstract", indent: false },
  { id: "architecture", label: "Architecture & p-CBF", indent: false },
  { id: "estimation", label: "Estimation & ACI", indent: true },
  { id: "safety-filter", label: "QP Safety Filter", indent: true },
  { id: "benchmarks", label: "Regime Benchmarks", indent: false },
  { id: "ablations", label: "7-Component Ablations", indent: false },
  { id: "stress-tests", label: "OOD Stress & Latency", indent: false },
  { id: "benchtop", label: "Sim-to-Real Protocol", indent: false },
  { id: "qualification-appendix", label: "Qualification Equations", indent: false },
  { id: "citation", label: "Citation & Authors", indent: false },
];

const ESTIMATION_TABLE = [
  {
    param: "Friction Coeff mu",
    mean: "0.0088",
    median: "0.0072",
    ci: "[0.0077, 0.0099]",
    rmse: "0.0103",
  },
  {
    param: "Normal Force F_N",
    mean: "0.0366 N",
    median: "0.0359 N",
    ci: "[0.0340, 0.0392] N",
    rmse: "0.0388 N",
  },
  {
    param: "Shear Force F_T",
    mean: "0.0445 N",
    median: "0.0419 N",
    ci: "[0.0422, 0.0467] N",
    rmse: "0.0462 N",
  },
  {
    param: "Object Mass m_o",
    mean: "0.0049 kg",
    median: "0.0041 kg",
    ci: "[0.0041, 0.0057] kg",
    rmse: "0.0063 kg (6.3 g)",
  },
  {
    param: "Center of Mass c_o",
    mean: "1.43 mm",
    median: "1.39 mm",
    ci: "[1.31, 1.55] mm",
    rmse: "1.53 mm",
  },
];

const RELATED_PROGRAMS = [
  {
    tag: "MANIFOLD · SPATIAL",
    title: "MANIFOLD-001: Persistent 3D Scene Reconstruction",
    image: "/images/probe1/related-manifold.jpg",
    href: "/research#manifold",
  },
  {
    tag: "IMPULSE · EMBODIED",
    title: "IMPULSE-001: Cross-Embodiment Skill Generalization",
    image: "/images/probe1/related-impulse.jpg",
    href: "/research#impulse",
  },
  {
    tag: "AEROPROBE-1 · CFD",
    title: "AEROPROBE-1-001: Airfoil Aerodynamic Flow Surrogate",
    image: "/images/research/aeroprobe-3.jpg",
    href: "/research#aeroprobe-1",
  },
];

function XBrandIcon({ className = "w-3 h-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  );
}

function LinkedInBrandIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

/** Static Thermal Rainbow Heatmap Cybernetic Mecha Banner (No Animation) */
function StaticHeatmapMechaBanner() {
  return (
    <div
      className="probe1-mecha-banner relative aspect-[16/9] w-full overflow-hidden bg-[#151515] mt-1"
      style={{ ["--probe1-banner-bg" as string]: "#151515" }}
    >
      <img
        src="/images/probe1/probe1-mecha-hero.jpg"
        alt="PROBE-1 Transformers Mecha Particle Mesh"
        className="w-full h-full object-cover object-center mix-blend-screen contrast-110"
      />
      {/* Seamless #151515 (dark) / #f6f6f3 (light) edge integration (no hard image box) */}
      <div
        aria-hidden="true"
        className="probe1-banner-fade absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, var(--probe1-banner-bg) 0%, transparent 48%, color-mix(in srgb, var(--probe1-banner-bg) 75%, transparent) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="probe1-banner-fade absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, var(--probe1-banner-bg) 0%, transparent 24%, transparent 76%, var(--probe1-banner-bg) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="probe1-banner-fade absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 75% 75% at 50% 48%, transparent 50%, var(--probe1-banner-bg) 100%)",
        }}
      />
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-end text-center pb-7 px-6">
        <span className="font-mono text-[9px] tracking-[0.18em] uppercase text-white/75 mb-1">
          PREDICTIVE TACTILE CONTROL BARRIER FUNCTIONS
        </span>
        <div className="font-mono text-2xl sm:text-3xl tracking-[0.16em] text-[#FFFFFF]">
          PROBE-1 v.001
        </div>
      </div>
    </div>
  );
}

/** Chart 1: Prime-Intellect-Style Dual KPI + SVG Trajectory Chart (Regime D) */
function RegimeDTrajectorySvgChart() {
  const [hoverStep, setHoverStep] = useState<number | null>(null);

  const steps = Array.from({ length: 51 }, (_, s) => {
    let horosFn = 4.0;
    if (s >= 27 && s <= 30) {
      horosFn = 4.0 + ((s - 27) / 3) * 2.64;
    } else if (s > 30) {
      horosFn = 6.64 + ((s - 30) / 20) * 0.85;
    }
    const baseFn = s <= 30 ? 4.0 : 0.0;
    return { s, horosFn, baseFn };
  });

  const W = 620;
  const H = 200;
  const padL = 44;
  const padR = 16;
  const padT = 18;
  const padB = 28;
  const pw = W - padL - padR;
  const ph = H - padT - padB;

  const toX = (s: number) => padL + (s / 50) * pw;
  const toY = (fn: number) => padT + ph - (fn / 18) * ph;

  const horosPts = steps.map((d) => `${toX(d.s)},${toY(d.horosFn)}`).join(" ");
  const basePts = steps
    .filter((d) => d.s <= 31)
    .map((d) => `${toX(d.s)},${toY(d.baseFn)}`)
    .join(" ");

  const active = hoverStep !== null ? steps[hoverStep] : steps[30];

  return (
    <CornerNodeBox
      label="PROBE-1 in Regime D · Coupled Nonstationarity"
      badge="3,400 Trials"
      accentColor={HEATMAP_COLORS[1]}
      withMatrix
      className="my-2"
    >
      <HeatmapPixelStrip segments={42} height={4} />
      <div className="p-5 sm:p-6 flex flex-col gap-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="font-serif text-[20px] sm:text-[22px] text-[#111111] dark:text-[#FFFFFF]">
            Predictive Barrier Performance Under Slip
          </div>
          <div className="font-mono text-[10px] tracking-[0.06em] uppercase text-[#71717a] dark:text-[#888]">
            Isaac Lab + PhysX 5 · 100 Hz QP Safety Filter
          </div>
        </div>

        {/* Framed 4-KPI Strip using exact HOROS animated heatmap rainbow */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { value: "0.0%", label: "Drop & crush rate", sub: "vs 100% baselines", heatmap: true },
            { value: "0.193 ms", label: "Median OSQP solve", sub: "under 10.0 ms limit", heatmap: true },
            { value: "96.10%", label: "ACI coverage", sub: "Regime D empirical", heatmap: false },
            { value: "30 ms", label: "Pre-collapse lead", sub: "alert at step 27", heatmap: false },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="relative border border-black/10 dark:border-white/10 bg-[#fafafa] dark:bg-[#090909] p-3.5 overflow-hidden"
            >
              <span
                className="absolute top-0 left-0 right-0 h-[2px] horos-heatmap-line"
                aria-hidden="true"
              />
              <div
                className={`font-mono text-[20px] sm:text-[22px] tracking-tight ${
                  kpi.heatmap
                    ? "horos-heatmap-text"
                    : "text-[#111111] dark:text-[#FFFFFF]"
                }`}
              >
                {kpi.value}
              </div>
              <div className="text-[11px] font-medium text-[#111111] dark:text-[#e5e5dc] mt-1">
                {kpi.label}
              </div>
              <div className="font-mono text-[9.5px] text-[#71717a] dark:text-[#777] mt-0.5">
                {kpi.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Labeled SVG Trajectory Chart */}
        <div className="border border-black/10 dark:border-white/10 bg-white dark:bg-[#090909] p-4 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#52525b] dark:text-[#888]">
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5 text-[#111111] dark:text-[#FFFFFF]">
                <span className="w-4 h-[3px] horos-heatmap-line inline-block" /> HOROS PROBE-1 (normal force)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-4 h-[2px] border-t-2 border-dashed border-[#71717a] dark:border-white/40 inline-block" /> Baselines (drop at step 30)
              </span>
            </div>
            <span className="px-2 py-0.5 border border-black/10 dark:border-white/10 bg-[#fafafa] dark:bg-[#121212] text-[#111111] dark:text-[#FFFFFF]">
              Step {active.s}: {active.horosFn.toFixed(2)} N vs {active.baseFn.toFixed(2)} N
            </span>
          </div>

          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full h-auto overflow-visible select-none"
            onMouseLeave={() => setHoverStep(null)}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const relX = ((e.clientX - rect.left) / rect.width) * W;
              const s = Math.round(((relX - padL) / pw) * 50);
              if (s >= 0 && s <= 50) setHoverStep(s);
            }}
          >
            <defs>
              <linearGradient id="probeHeatGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#2563eb" />
                <stop offset="16%" stopColor="#06b6d4" />
                <stop offset="33%" stopColor="#75bf00" />
                <stop offset="50%" stopColor="#eab308" />
                <stop offset="66%" stopColor="#f97316" />
                <stop offset="83%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
              <linearGradient id="probeHeatFill" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#2563eb" stopOpacity="0.14" />
                <stop offset="25%" stopColor="#06b6d4" stopOpacity="0.14" />
                <stop offset="50%" stopColor="#eab308" stopOpacity="0.14" />
                <stop offset="75%" stopColor="#f97316" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.14" />
              </linearGradient>
            </defs>

            {/* Horizontal Y Grid & Ticks */}
            {[0, 4.5, 9, 13.5, 18].map((val) => {
              const y = toY(val);
              return (
                <g key={val}>
                  <line
                    x1={padL}
                    y1={y}
                    x2={W - padR}
                    y2={y}
                    stroke="rgba(128,128,128,0.18)"
                  />
                  <text
                    x={padL - 8}
                    y={y + 3}
                    textAnchor="end"
                    fill="#71717a"
                    fontSize="9"
                    fontFamily="monospace"
                  >
                    {val}N
                  </text>
                </g>
              );
            })}

            {/* Vertical X Ticks — non-overlapping Step 27 Alert & Step 30 Slip labels */}
            {[0, 10, 20, 27, 30, 40, 50].map((s) => {
              const x = toX(s);
              const isAlert = s === 27;
              const isSlip = s === 30;
              return (
                <g key={s}>
                  <line
                    x1={x}
                    y1={padT}
                    x2={x}
                    y2={padT + ph}
                    stroke={
                      isAlert
                        ? "rgba(234,179,8,0.75)"
                        : isSlip
                          ? "rgba(236,72,153,0.75)"
                          : "rgba(128,128,128,0.12)"
                    }
                    strokeWidth={isAlert || isSlip ? "1.3" : "1"}
                    strokeDasharray={isAlert || isSlip ? "3 3" : undefined}
                  />
                  {isAlert ? (
                    <text
                      x={x - 5}
                      y={padT - 6}
                      textAnchor="end"
                      fill="#ca8a04"
                      fontSize="8.5"
                      fontWeight="600"
                      fontFamily="monospace"
                    >
                      27 · Alert
                    </text>
                  ) : isSlip ? (
                    <text
                      x={x + 5}
                      y={padT - 6}
                      textAnchor="start"
                      fill="#ec4899"
                      fontSize="8.5"
                      fontWeight="600"
                      fontFamily="monospace"
                    >
                      30 · Slip
                    </text>
                  ) : (
                    <text
                      x={x}
                      y={H - 8}
                      textAnchor="middle"
                      fill="#71717a"
                      fontSize="9"
                      fontFamily="monospace"
                    >
                      {s}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Subtle area under HOROS curve */}
            <polygon
              fill="url(#probeHeatFill)"
              points={`${padL},${padT + ph} ${horosPts} ${W - padR},${padT + ph}`}
            />

            {/* Baseline Drop Curve */}
            <polyline
              fill="none"
              stroke="rgba(128,128,128,0.6)"
              strokeWidth="1.6"
              strokeDasharray="4 4"
              points={basePts}
            />

            {/* HOROS PROBE-1 Rainbow Heatmap Curve */}
            <polyline
              fill="none"
              stroke="url(#probeHeatGrad)"
              strokeWidth="2.8"
              points={horosPts}
          />

          {/* Interactive Hover Marker */}
          {hoverStep !== null && (
            <g>
              <line
                x1={toX(active.s)}
                y1={padT}
                x2={toX(active.s)}
                y2={padT + ph}
                stroke="rgba(6,182,212,0.55)"
                strokeDasharray="2 2"
              />
              <circle
                cx={toX(active.s)}
                cy={toY(active.horosFn)}
                r="4.5"
                fill="#06b6d4"
                stroke="#ffffff"
                strokeWidth="1.5"
              />
            </g>
          )}
        </svg>
        </div>
      </div>
    </CornerNodeBox>
  );
}

/** Chart 2: Estimation Error & ACI Coverage (Prime-Intellect-Style Interactive SVG) */
function EstimationAndAciSvgChart() {
  const [hoveredRegime, setHoveredRegime] = useState<number | null>(null);
  const regimes = [
    { name: "Regime A", aci: 95.86, split: 96.97 },
    { name: "Regime B", aci: 95.58, split: 96.58 },
    { name: "Regime C", aci: 95.9, split: 97.05 },
    { name: "Regime D", aci: 96.1, split: 97.08 },
  ];

  const W = 620;
  const H = 190;
  const padL = 44;
  const padR = 16;
  const padT = 18;
  const padB = 28;
  const pw = W - padL - padR;
  const ph = H - padT - padB;
  const toY = (v: number) => padT + ph - ((v - 92) / 6.5) * ph;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="font-serif text-[19px] text-[#111111] dark:text-[#FFFFFF]">
            Conformal Uncertainty Coverage
          </div>
          <div className="font-mono text-[10px] text-[#71717a] dark:text-[#888]">
            Segmented heatmap columns comparing adaptive vs static split conformal coverage across Regimes A–D
          </div>
        </div>
        <div className="flex items-center gap-4 font-mono text-[9.5px] text-[#52525b] dark:text-[#888]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 horos-heatmap-line" /> Adaptive (ACI)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-[#8b5cf6]" /> Static Split
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#ec4899]">
            <span className="w-3 h-0.5 border-t border-dashed border-[#ec4899]" /> 95% Target
          </span>
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto overflow-visible">
        {[92, 94, 95, 96, 98].map((v) => {
          const y = toY(v);
          return (
            <g key={v}>
              <line
                x1={padL}
                y1={y}
                x2={W - padR}
                y2={y}
                stroke={v === 95 ? "rgba(236,72,153,0.75)" : "rgba(128,128,128,0.18)"}
                strokeWidth={v === 95 ? "1.3" : "1"}
                strokeDasharray={v === 95 ? "4 4" : undefined}
              />
              <text
                x={padL - 8}
                y={y + 3}
                textAnchor="end"
                fill={v === 95 ? "#ec4899" : "#71717a"}
                fontSize="9"
                fontFamily="monospace"
              >
                {v}%
              </text>
            </g>
          );
        })}

        {regimes.map((r, i) => {
          const groupW = pw / regimes.length;
          const cx = padL + groupW * i + groupW / 2;
          const yAci = toY(r.aci);
          const ySplit = toY(r.split);
          const baseY = padT + ph;
          const isHover = hoveredRegime === i;
          const aciBlocks = Math.max(1, Math.round((baseY - yAci) / 7));
          const splitBlocks = Math.max(1, Math.round((baseY - ySplit) / 7));
          return (
            <g
              key={r.name}
              onMouseEnter={() => setHoveredRegime(i)}
              onMouseLeave={() => setHoveredRegime(null)}
              className="cursor-pointer"
            >
              {/* Segmented bitmap column — Adaptive ACI in exact HOROS heatmap rainbow */}
              {Array.from({ length: aciBlocks }).map((_, b) => {
                const colorIdx = Math.min(6, Math.floor((b / Math.max(1, aciBlocks)) * 5));
                return (
                  <rect
                    key={`aci-${b}`}
                    x={cx - 25}
                    y={baseY - (b + 1) * 7 + 1.5}
                    width={20}
                    height={5}
                    fill={HEATMAP_COLORS[colorIdx]}
                    opacity={isHover ? 1 : 0.88}
                  />
                );
              })}
              {/* Segmented bitmap column — Static Split in violet-pink */}
              {Array.from({ length: splitBlocks }).map((_, b) => (
                <rect
                  key={`sp-${b}`}
                  x={cx + 3}
                  y={baseY - (b + 1) * 7 + 1.5}
                  width={20}
                  height={5}
                  fill={b % 2 === 0 ? "#8b5cf6" : "#ec4899"}
                  opacity={isHover ? 0.95 : 0.72}
                />
              ))}
              <text
                x={cx - 15}
                y={yAci - 6}
                textAnchor="middle"
                fill="#0891b2"
                fontSize="8.5"
                fontWeight="600"
                fontFamily="monospace"
              >
                {r.aci.toFixed(1)}%
              </text>
              <text
                x={cx + 13}
                y={ySplit - 6}
                textAnchor="middle"
                fill="#8b5cf6"
                fontSize="8.5"
                fontWeight="600"
                fontFamily="monospace"
              >
                {r.split.toFixed(1)}%
              </text>
              <text
                x={cx}
                y={H - 8}
                textAnchor="middle"
                fill={isHover ? "#06b6d4" : "#71717a"}
                fontSize="9.5"
                fontWeight={isHover ? "600" : "400"}
                fontFamily="monospace"
              >
                {r.name}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/** Chart 3: Regime D Controller Comparison + 7-Component Ablation SVG Chart */
function BenchmarkAndAblationSvgChart() {
  const [mode, setMode] = useState<"regimes" | "ablations">("regimes");

  const regimeRows = [
    { name: "HOROS PROBE-1", drop: 0, steps: 50 },
    { name: "B1: Fixed Force", drop: 100, steps: 30 },
    { name: "B2: Reactive Reflex", drop: 100, steps: 30 },
    { name: "B3: Flow Policy", drop: 100, steps: 30 },
    { name: "B4: Deterministic MPC", drop: 100, steps: 30 },
  ];

  const ablationRows = [
    { name: "Full PROBE-1", val: 0, note: "0% Drop / 0% Crush" },
    { name: "1: No Tactile Shear", val: 1, note: "1.0% Drop" },
    { name: "2: No Proprioception", val: 100, note: "100% Crush (> 18 N)" },
    { name: "3: No ACI (Static)", val: 0, note: "0% Fail" },
    { name: "4: No Margin", val: 0, note: "0% Fail" },
    { name: "5: No Predictive CBF", val: 100, note: "100% Crush (24.2 N)" },
    { name: "6: Lambda = 0", val: 0, note: "0% Fail" },
    { name: "7: G = 0", val: 0, note: "0% Fail" },
  ];

  const W = 620;
  const H = 200;
  const padL = 148;
  const padR = 54;
  const padT = 16;
  const padB = 24;
  const pw = W - padL - padR;
  const ph = H - padT - padB;

  const activeRows =
    mode === "regimes"
      ? regimeRows.map((r) => ({
          label: r.name,
          pct: r.drop,
          rightLabel: `${r.drop.toFixed(1)}% drop (${r.steps}/50)`,
        }))
      : ablationRows.map((a) => ({
          label: a.name,
          pct: a.val,
          rightLabel: a.note,
        }));

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-serif text-[19px] text-[#111111] dark:text-[#FFFFFF]">
            {mode === "regimes"
              ? "Failure Rate & Survival Matrix"
              : "Component Ablation Impact"}
          </div>
          <div className="font-mono text-[10px] text-[#71717a] dark:text-[#888]">
            {mode === "regimes"
              ? "Segmented bitmap failure meter across coupled Regime D trials (N = 100)"
              : "Decoupling slip prevention from structural anti-crush safety"}
          </div>
        </div>

        <div className="flex items-center gap-1 font-mono text-[10px] uppercase">
          <button
            type="button"
            onClick={() => setMode("regimes")}
            className={`px-3 py-1 border transition-colors cursor-pointer ${
              mode === "regimes"
                ? "border-[#111111] dark:border-white bg-[#111111] dark:bg-white"
                : "border-black/15 dark:border-white/15 bg-white dark:bg-[#151515] text-[#52525b] dark:text-[#888] hover:text-[#111111] dark:hover:text-[#FFFFFF]"
            }`}
          >
            <span className={mode === "regimes" ? "horos-on-dark-text dark:text-[#151515]" : ""}>
              Regime D
            </span>
          </button>
          <button
            type="button"
            onClick={() => setMode("ablations")}
            className={`px-3 py-1 border transition-colors cursor-pointer ${
              mode === "ablations"
                ? "border-[#111111] dark:border-white bg-[#111111] dark:bg-white"
                : "border-black/15 dark:border-white/15 bg-white dark:bg-[#151515] text-[#52525b] dark:text-[#888] hover:text-[#111111] dark:hover:text-[#FFFFFF]"
            }`}
          >
            <span className={mode === "ablations" ? "horos-on-dark-text dark:text-[#151515]" : ""}>
              7-Ablations
            </span>
          </button>
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto overflow-visible">
        {[0, 25, 50, 75, 100].map((v) => {
          const x = padL + (v / 100) * pw;
          return (
            <g key={v}>
              <line
                x1={x}
                y1={padT}
                x2={x}
                y2={padT + ph}
                stroke="rgba(128,128,128,0.18)"
                strokeDasharray={v === 0 ? undefined : "2 3"}
              />
              <text
                x={x}
                y={H - 6}
                textAnchor="middle"
                fill="#71717a"
                fontSize="8.5"
                fontFamily="monospace"
              >
                {v}%
              </text>
            </g>
          );
        })}

        {activeRows.map((row, i) => {
          const rowH = ph / activeRows.length;
          const y = padT + i * rowH + rowH * 0.22;
          const bh = Math.max(9, rowH * 0.56);
          const totalBlocks = 30;
          const activeBlocks = Math.round((row.pct / 100) * totalBlocks);
          const stepW = pw / totalBlocks;
          return (
            <g key={row.label}>
              <text
                x={padL - 8}
                y={y + bh / 2 + 3}
                textAnchor="end"
                fill={row.pct === 0 ? "#0891b2" : "#71717a"}
                fontSize="9.5"
                fontWeight={row.pct === 0 ? "600" : "400"}
                fontFamily="monospace"
              >
                {row.label}
              </text>
              {/* Segmented bitmap horizontal track */}
              {Array.from({ length: totalBlocks }).map((_, b) => {
                const isFilled = b < activeBlocks;
                const fillCol =
                  row.pct === 0
                    ? "rgba(6,182,212,0.12)"
                    : isFilled
                      ? HEATMAP_COLORS[Math.min(6, Math.floor((b / totalBlocks) * 4) + 3)]
                      : "rgba(128,128,128,0.10)";
                return (
                  <rect
                    key={b}
                    x={padL + b * stepW + 0.5}
                    y={y}
                    width={Math.max(4, stepW - 2.2)}
                    height={bh}
                    fill={fillCol}
                    opacity={isFilled ? 0.92 : 1}
                  />
                );
              })}
              {/* Crisp zero-failure indicator marker */}
              {row.pct === 0 && (
                <rect x={padL} y={y} width={5} height={bh} fill="#75bf00" />
              )}
              <text
                x={row.pct === 0 ? padL + 12 : padL + (row.pct / 100) * pw + 6}
                y={y + bh / 2 + 3}
                fill={row.pct === 0 ? "#65a30d" : "#ec4899"}
                fontSize="8.5"
                fontWeight="600"
                fontFamily="monospace"
              >
                {row.rightLabel}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/** Chart 4: OOD Phase Diagram + 100 Hz Latency SVG Chart */
function PhaseAndLatencySvgChart() {
  const [tab, setTab] = useState<"phase" | "latency">("phase");

  const W = 620;
  const H = 200;
  const padL = 44;
  const padR = 18;
  const padT = 18;
  const padB = 28;
  const pw = W - padL - padR;
  const ph = H - padT - padB;

  // Phase Diagram coords: mu in [0.09, 0.65], Fn in [0, 42]
  const muToX = (mu: number) => padL + ((mu - 0.09) / 0.56) * pw;
  const fnToY = (fn: number) => padT + ph - (fn / 42) * ph;
  const curvePts = Array.from({ length: 56 }, (_, i) => {
    const mu = 0.095 + (i / 55) * 0.55;
    const fn = Math.min(42, (0.4 * 9.81) / mu);
    return `${muToX(mu)},${fnToY(fn)}`;
  }).join(" ");

  const latencyRegimes = [
    { name: "Regime A", p50: 0.19, p95: 0.4, p99: 5.7, max: 8.8 },
    { name: "Regime B", p50: 0.19, p95: 0.3, p99: 0.45, max: 14.0 },
    { name: "Regime C", p50: 0.21, p95: 0.35, p99: 0.5, max: 1.1 },
    { name: "Regime D", p50: 0.19, p95: 4.1, p99: 6.2, max: 9.6 },
  ];
  const latToY = (ms: number) => padT + ph - (ms / 16) * ph;

  return (
    <div className="border border-white/10 bg-[#0b0b0b] p-5 flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-sans text-[15px] text-[#FFFFFF]">
            {tab === "phase"
              ? "Analytical Infeasibility Phase Diagram (m = 400 g)"
              : "100 Hz Real-Time QP Solver Latency Percentiles"}
          </div>
          <div className="font-mono text-[10px] text-[#6f6f68]">
            {tab === "phase"
              ? "Required normal force F_N >= m_o g / mu vs F_max = 18.0 N crush limit"
              : "C-level OSQP ADMM median 0.193 ms · Regime D max 9.60 ms (< 10.0 ms watchdog)"}
          </div>
        </div>

        <div className="flex items-center gap-1 font-mono text-[10px] uppercase">
          <button
            type="button"
            onClick={() => setTab("phase")}
            className={`px-2.5 py-1 transition-colors cursor-pointer ${
              tab === "phase"
                ? "bg-[#FFFFFF] text-[#151515]"
                : "bg-[#151515] text-[#888] hover:text-[#FFFFFF]"
            }`}
          >
            Phase Boundary
          </button>
          <button
            type="button"
            onClick={() => setTab("latency")}
            className={`px-2.5 py-1 transition-colors cursor-pointer ${
              tab === "latency"
                ? "bg-[#FFFFFF] text-[#151515]"
                : "bg-[#151515] text-[#888] hover:text-[#FFFFFF]"
            }`}
          >
            100 Hz Latency
          </button>
        </div>
      </div>

      {tab === "phase" ? (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto overflow-visible">
          <defs>
            <linearGradient id="phaseHeatGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="30%" stopColor="#facc15" />
              <stop offset="60%" stopColor="#2dd4bf" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>

          {[5, 10, 18, 25, 35].map((fn) => {
            const y = fnToY(fn);
            return (
              <g key={fn}>
                <line
                  x1={padL}
                  y1={y}
                  x2={W - padR}
                  y2={y}
                  stroke={fn === 18 ? "rgba(244,63,94,0.75)" : "rgba(255,255,255,0.08)"}
                  strokeDasharray={fn === 18 ? "4 4" : undefined}
                />
                <text
                  x={padL - 8}
                  y={y + 3}
                  textAnchor="end"
                  fill={fn === 18 ? "#f43f5e" : "#6f6f68"}
                  fontSize="9"
                  fontFamily="monospace"
                >
                  {fn}N
                </text>
              </g>
            );
          })}

          {[0.1, 0.2, 0.3, 0.4, 0.5, 0.6].map((mu) => (
            <text
              key={mu}
              x={muToX(mu)}
              y={H - 6}
              textAnchor="middle"
              fill="#6f6f68"
              fontSize="9"
              fontFamily="monospace"
            >
              mu={mu.toFixed(1)}
            </text>
          ))}

          <polyline
            fill="none"
            stroke="url(#phaseHeatGrad)"
            strokeWidth="2.4"
            points={curvePts}
          />

          <circle cx={muToX(0.12)} cy={fnToY(32.7)} r="4.5" fill="#f43f5e" />
          <text
            x={muToX(0.12) + 8}
            y={fnToY(32.7) + 3}
            fill="#f43f5e"
            fontSize="9"
            fontFamily="monospace"
          >
            Gen-1A (mu=0.12, 32.7 N Infeasible)
          </text>

          <circle cx={muToX(0.218)} cy={fnToY(18.0)} r="4" fill="#2dd4bf" />
          <text
            x={muToX(0.218) + 8}
            y={fnToY(18.0) - 6}
            fill="#2dd4bf"
            fontSize="9"
            fontFamily="monospace"
          >
            mu_min = 0.218
          </text>
        </svg>
      ) : (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto overflow-visible">
          {[0, 4, 8, 10, 14].map((ms) => {
            const y = latToY(ms);
            return (
              <g key={ms}>
                <line
                  x1={padL}
                  y1={y}
                  x2={W - padR}
                  y2={y}
                  stroke={ms === 10 ? "rgba(244,63,94,0.75)" : "rgba(255,255,255,0.08)"}
                  strokeDasharray={ms === 10 ? "4 4" : undefined}
                />
                <text
                  x={padL - 8}
                  y={y + 3}
                  textAnchor="end"
                  fill={ms === 10 ? "#f43f5e" : "#6f6f68"}
                  fontSize="9"
                  fontFamily="monospace"
                >
                  {ms}ms
                </text>
              </g>
            );
          })}

          {latencyRegimes.map((r, i) => {
            const gw = pw / latencyRegimes.length;
            const cx = padL + gw * i + gw / 2;
            const bars = [
              { val: r.p50, color: "#2dd4bf" },
              { val: r.p95, color: "#3b82f6" },
              { val: r.p99, color: "#facc15" },
              { val: r.max, color: "#f43f5e" },
            ];
            return (
              <g key={r.name}>
                {bars.map((b, bi) => {
                  const y = latToY(b.val);
                  return (
                    <rect
                      key={bi}
                      x={cx - 26 + bi * 14}
                      y={y}
                      width={11}
                      height={padT + ph - y}
                      fill={b.color}
                      opacity="0.9"
                    />
                  );
                })}
                <text
                  x={cx}
                  y={H - 6}
                  textAnchor="middle"
                  fill="#888"
                  fontSize="9.5"
                  fontFamily="monospace"
                >
                  {r.name}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </div>
  );
}

export default function Probe1ResearchPage() {
  const [activeToc, setActiveToc] = useState("abstract");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const elements = TOC_ITEMS.map((t) => document.getElementById(t.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveToc(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0.1, 0.35] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const copyText = (id: string, text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    }
  };

  const quickstartCmd =
    "pytest research/PROBE-1/tests && python -u research/PROBE-1/experiments/run_full_evaluations.py";

  const bibtexText = `@article{horos2026probe1,
  author  = {Sunil Kumar Chawhan and HOROS Physical Intelligence Research Group},
  title   = {Predictive Tactile Control Barrier Functions with Adaptive Conformal Uncertainty Calibration for Nonstationary Multi-Fingered Manipulation},
  journal = {HOROS Technical Manuscript (ICRA 2027 / IEEE T-RO Submission)},
  year    = {2026},
  url     = {https://github.com/Sunilkumarchavhan9/horos-probe-1}
}`;

  const shareUrl = "https://www.horoslab.org/research/probe-1";
  const shareTitle =
    "HOROS PROBE-1: Predictive Tactile Control Barrier Functions for Nonstationary Manipulation";

  return (
    <div className="horos-landing-root min-h-screen bg-[#151515] text-[#FFFFFF] font-sans">
      <LandingNavbar dark={true} />

      <main className="horos-research-article pt-[108px] pb-16">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:pl-[210px]">
            <div className="max-w-[680px] flex flex-col gap-4">
              <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68]">
                <Link href="/research" className="hover:text-[#FFFFFF]">
                  RESEARCH
                </Link>{" "}
                / <span className="text-[#FFFFFF]">PROBE-1</span>
              </div>

              <h1 className="group font-sans text-xl sm:text-2xl lg:text-[28px] font-normal tracking-[-0.02em] leading-[1.22] text-[#FFFFFF]">
                <span className="horos-heatmap-hover-text transition-colors duration-300">
                  Predictive Tactile Control Barrier Functions with Adaptive
                  Conformal Uncertainty Calibration for Nonstationary
                  Multi-Fingered Manipulation
                </span>
              </h1>

              <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] tracking-[0.06em] uppercase text-[#888]">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span>OCT 2026</span>
                  <span>·</span>
                  <a
                    href="https://x.com/FrostbytHitsuG"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#FFFFFF] hover:underline"
                  >
                    <span>Sunil Kumar Chawhan</span>
                    <XBrandIcon className="w-2.5 h-2.5" />
                  </a>
                  <span>·</span>
                  <a
                    href="https://x.com/Horoslabs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#FFFFFF] hover:underline"
                  >
                    <span>HOROS</span>
                    <XBrandIcon className="w-2.5 h-2.5" />
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href="/HOROS_PROBE-1_Research_Paper.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#FFFFFF] hover:bg-[#e5e5e5] text-[#151515] font-semibold px-3 h-7 transition-colors"
                  >
                    <FileText size={11} />
                    <span>Research Paper PDF</span>
                    <ArrowUpRight size={11} />
                  </a>
                  <a
                    href="https://github.com/Sunilkumarchavhan9/horos-probe-1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-white/20 hover:border-white/50 text-[#FFFFFF] px-3 h-7 transition-colors"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="12"
                      height="12"
                      fill="currentColor"
                      aria-hidden="true"
                      className="shrink-0"
                    >
                      <path d="M12 0.297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                    </svg>
                    <span>GitHub Repo</span>
                    <ArrowUpRight size={11} />
                  </a>
                </div>
              </div>

              {/* Static Thermal Rainbow Heatmap Cybernetic Mecha Banner */}
              <StaticHeatmapMechaBanner />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[210px_1fr] gap-10 mt-12 items-start">
            <aside className="hidden lg:block sticky top-28 pr-6">
              <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-3">
                Contents
              </div>
              <nav className="flex flex-col gap-1.5 font-sans text-[12px]">
                {TOC_ITEMS.map((item) => {
                  const isActive = activeToc === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`transition-colors py-0.5 ${
                        item.indent ? "pl-3" : ""
                      } ${
                        isActive
                          ? "text-[#FFFFFF] font-medium"
                          : "text-[#6f6f68] hover:text-[#b5b5ac]"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>
            </aside>

            <article className="max-w-[680px] flex flex-col gap-10">
              {/* Abstract */}
              <section id="abstract" className="scroll-mt-28 flex flex-col gap-5">
                <p className="font-sans text-[13px] leading-[1.68] text-[#d6d6ce]">
                  Safe manipulation of fragile, dynamic objects fails in
                  vision-only VLA policies due to tactile blindness and slow
                  control rates (5–10 Hz), while reactive reflexes act only after
                  macroscopic slip begins.{" "}
                  <strong className="text-[#FFFFFF] font-medium">
                    HOROS PROBE-1
                  </strong>{" "}
                  combines linearized Hunt-Crossley action sensitivity, an
                  8-sided polyhedral discrete-time predictive Control Barrier
                  Function (p-CBF), and Adaptive Conformal Inference (ACI)
                  inside a 100 Hz convex QP safety filter.
                </p>

                <RegimeDTrajectorySvgChart />

                <div className="border border-white/10 bg-[#0b0b0b] px-4 py-2.5 flex items-center justify-between gap-3">
                  <code className="font-mono text-[10.5px] text-[#d6d6ce] overflow-x-auto whitespace-nowrap">
                    $ {quickstartCmd}
                  </code>
                  <button
                    type="button"
                    onClick={() => copyText("cli", quickstartCmd)}
                    aria-label="Copy reproducibility command"
                    className="text-[#888] hover:text-[#FFFFFF] shrink-0 cursor-pointer"
                  >
                    {copiedId === "cli" ? <Check size={13} /> : <Copy size={13} />}
                  </button>
                </div>
              </section>

              {/* Architecture */}
              <section
                id="architecture"
                className="scroll-mt-28 flex flex-col gap-4"
              >
                <h2 className="font-serif text-[26px] sm:text-[30px] font-normal tracking-tight text-[#111111] dark:text-[#FFFFFF]">
                  System Architecture &amp; Predictive Barrier
                </h2>
                <p className="font-sans text-[14.5px] leading-[1.78] text-[#3f3f46] dark:text-[#d6d6ce]">
                  Commanded joint accelerations map directly into forward contact forces through the linearized Hunt-Crossley sensitivity model. Slip prevention is enforced inside an eight-sided inner friction cone while the grasp matrix isolates squeeze modulation safely into the nullspace so object motion stays smooth and undisturbed.
                </p>

                <FormulaBox
                  title="Linearized Contact Force Sensitivity"
                  tag="100 Hz QP"
                  accentColor={HEATMAP_COLORS[0]}
                  equation="f(k+1) = Λᵢ(qₖ) · uₖ + f_bias"
                  description="Predicts the next step contact force directly from the current arm configuration and joint acceleration command before the hardware executes the move."
                  variables={[
                    { symbol: "uₖ", meaning: "Commanded joint acceleration vector" },
                    { symbol: "Λᵢ(qₖ)", meaning: "Configuration dependent force sensitivity matrix" },
                    { symbol: "f_bias", meaning: "Current baseline contact force offset" },
                    { symbol: "N(G)", meaning: "Nullspace of the grasp matrix for safe squeeze" },
                  ]}
                />

                <div id="safety-filter" className="scroll-mt-28">
                  <CornerNodeBox
                    label="100 Hz Predictive Safety Pipeline · Four-State Watchdog"
                    badge="Real Time"
                    accentColor={HEATMAP_COLORS[1]}
                    withMatrix
                  >
                    <HeatmapPixelStrip segments={36} height={4} />
                    <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {[
                        {
                          title: "Nominal Safe",
                          detail: "Solve within 10 ms and slack within 0.01 N.",
                          step: "/01",
                          color: HEATMAP_COLORS[2],
                        },
                        {
                          title: "Emergency Relaxed",
                          detail: "Slack exceeds 0.01 N with a five step cap.",
                          step: "/02",
                          color: HEATMAP_COLORS[3],
                        },
                        {
                          title: "Timeout Fallback",
                          detail: "Solver exceeds 10 ms and switches safely.",
                          step: "/03",
                          color: HEATMAP_COLORS[4],
                        },
                        {
                          title: "Critical Fail",
                          detail: "Applies damped stop within fifty microseconds.",
                          step: "/04",
                          color: HEATMAP_COLORS[5],
                        },
                      ].map((state) => (
                        <div
                          key={state.title}
                          className="relative border border-black/10 dark:border-white/10 bg-[#fafafa] dark:bg-[#090909] p-3.5"
                        >
                          <span
                            className="absolute top-0 left-0 right-0 h-[2px] horos-heatmap-line"
                            aria-hidden="true"
                          />
                          <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.08em] mb-1.5">
                            <span style={{ color: state.color }}>{state.step}</span>
                            <span
                              className="w-1.5 h-1.5"
                              style={{ backgroundColor: state.color }}
                              aria-hidden="true"
                            />
                          </div>
                          <div className="font-serif text-[16px] text-[#111111] dark:text-[#FFFFFF]">
                            {state.title}
                          </div>
                          <div className="mt-1.5 text-[12px] leading-[1.55] text-[#52525b] dark:text-[#a8a89f]">
                            {state.detail}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CornerNodeBox>
                </div>
              </section>

              {/* Estimation & ACI */}
              <section
                id="estimation"
                className="scroll-mt-28 flex flex-col gap-5 pt-4"
              >
                <HeatmapPixelStrip segments={40} height={6} />
                <div>
                  <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#0891b2] dark:text-[#06b6d4] mb-1.5">
                    Perception &amp; Uncertainty
                  </div>
                  <h2 className="font-serif text-[26px] sm:text-[30px] font-normal tracking-tight text-[#111111] dark:text-[#FFFFFF]">
                    Contact-State Estimation &amp; Adaptive Conformal Inference
                  </h2>
                  <p className="mt-2.5 font-sans text-[14.5px] leading-[1.78] text-[#3f3f46] dark:text-[#d6d6ce]">
                    Our multi-contact estimator recovers object mass to within six point three grams and center of mass to within one point five three millimeters while holding force error below zero point zero five Newtons. Across all four dynamic test regimes adaptive conformal inference maintains empirical coverage between ninety five point five eight and ninety six point one zero percent.
                  </p>
                </div>

                <CornerNodeBox
                  label="Conformal Uncertainty Coverage · Regimes A–D"
                  badge="N = 100"
                  accentColor={HEATMAP_COLORS[0]}
                  withMatrix
                >
                  <div className="p-4 sm:p-5">
                    <EstimationAndAciSvgChart />
                  </div>
                </CornerNodeBox>

                <CornerNodeBox
                  label="Estimation Error Summary"
                  badge="95% CI"
                  accentColor={HEATMAP_COLORS[6]}
                >
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse font-mono text-[11px]">
                      <thead>
                        <tr className="border-b border-black/10 dark:border-white/10 text-[#71717a] dark:text-[#888] uppercase text-[9.5px] tracking-[0.06em]">
                          <th className="py-2.5 px-4">Parameter</th>
                          <th className="py-2.5 px-3">Mean Error</th>
                          <th className="py-2.5 px-3">Median Error</th>
                          <th className="py-2.5 px-3">Bootstrap Interval</th>
                          <th className="py-2.5 px-4">RMSE</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-black/10 dark:divide-white/10">
                        {ESTIMATION_TABLE.map((row) => (
                          <tr key={row.param} className="hover:bg-[#fafafa] dark:hover:bg-[#161616] transition-colors">
                            <td className="py-2.5 px-4 text-[#111111] dark:text-[#FFFFFF] font-medium">
                              {row.param.replaceAll("_", " ")}
                            </td>
                            <td className="py-2.5 px-3 text-[#3f3f46] dark:text-[#d6d6ce]">
                              {row.mean}
                            </td>
                            <td className="py-2.5 px-3 text-[#3f3f46] dark:text-[#d6d6ce]">
                              {row.median}
                            </td>
                            <td className="py-2.5 px-3 text-[#71717a] dark:text-[#888]">{row.ci}</td>
                            <td className="py-2.5 px-4 font-semibold horos-heatmap-text">
                              {row.rmse}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CornerNodeBox>
              </section>

              {/* Controller Comparison & 7-Component Ablations */}
              <section
                id="benchmarks"
                className="scroll-mt-28 flex flex-col gap-5 pt-4"
              >
                <HeatmapPixelStrip segments={40} height={6} />
                <div>
                  <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#ca8a04] dark:text-[#eab308] mb-1.5">
                    Comparative Evaluation
                  </div>
                  <h2 className="font-serif text-[26px] sm:text-[30px] font-normal tracking-tight text-[#111111] dark:text-[#FFFFFF]">
                    Controller Comparison &amp; Seven-Component Ablations
                  </h2>
                  <p
                    id="ablations"
                    className="scroll-mt-28 mt-2.5 font-sans text-[14.5px] leading-[1.78] text-[#3f3f46] dark:text-[#d6d6ce]"
                  >
                    Under coupled fluid influx, center of mass slosh, and sixty percent friction collapse, HOROS records zero drops and zero crush damage while every baseline controller fails completely at step thirty. Removing proprioception or the predictive barrier triggers complete crush failure on every single trial.
                  </p>
                </div>

                <CornerNodeBox
                  label="Regime D Survival & Component Ablation Matrix"
                  badge="0% Failure"
                  accentColor={HEATMAP_COLORS[2]}
                  withMatrix
                >
                  <div className="p-4 sm:p-5">
                    <BenchmarkAndAblationSvgChart />
                  </div>
                </CornerNodeBox>
              </section>

              {/* OOD Stress & Latency */}
              <section
                id="stress-tests"
                className="scroll-mt-28 flex flex-col gap-5 pt-4"
              >
                <HeatmapPixelStrip segments={40} height={6} />
                <div>
                  <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#ea580c] dark:text-[#f97316] mb-1.5">
                    Boundary &amp; Stress Envelope
                  </div>
                  <h2 className="font-serif text-[26px] sm:text-[30px] font-normal tracking-tight text-[#111111] dark:text-[#FFFFFF]">
                    Out-of-Distribution Stress &amp; Real-Time Latency
                  </h2>
                  <p className="mt-2.5 font-sans text-[14.5px] leading-[1.78] text-[#3f3f46] dark:text-[#d6d6ce]">
                    Across extreme disturbance tests the controller survives ninety eight percent of six Newton lateral impacts and every single ten millisecond sensor jitter event while flagging analytically infeasible friction collapses in zero point two four milliseconds.
                  </p>
                </div>

                <FormulaBox
                  title="Analytical Grip Feasibility Limit"
                  tag="400 g Load"
                  accentColor={HEATMAP_COLORS[4]}
                  equation="F_N  ≥  (m · g) / μ     and     F_N  ≤  18.0 N"
                  description="When surface friction drops below the minimum feasible threshold of 0.218, the normal force needed to prevent slip exceeds the fragile crush limit and no controller can guarantee safety."
                  variables={[
                    { symbol: "m", meaning: "Object mass at 0.400 kilograms" },
                    { symbol: "g", meaning: "Gravitational acceleration constant" },
                    { symbol: "μ", meaning: "Estimated contact friction coefficient" },
                    { symbol: "18 N", meaning: "Maximum safe crush load limit" },
                  ]}
                />

                <CornerNodeBox
                  label="Infeasibility Phase Diagram & Solver Latency"
                  badge="0.24 ms Detect"
                  accentColor={HEATMAP_COLORS[4]}
                  withMatrix
                >
                  <div className="p-4 sm:p-5">
                    <PhaseAndLatencySvgChart />
                  </div>
                </CornerNodeBox>
              </section>

              {/* Sim-to-Real Protocol */}
              <section
                id="benchtop"
                className="scroll-mt-28 flex flex-col gap-5 pt-4"
              >
                <HeatmapPixelStrip segments={40} height={6} />
                <CornerNodeBox
                  label="Independent Physical Bench Protocol"
                  badge="Hardware Plan"
                  accentColor={HEATMAP_COLORS[5]}
                  withMatrix
                >
                  <div className="p-5 sm:p-6">
                    <h2 className="font-serif text-[24px] sm:text-[28px] font-normal tracking-tight text-[#111111] dark:text-[#FFFFFF]">
                      Limitations &amp; Physical Validation Setup
                    </h2>
                    <p className="mt-3 font-sans text-[14.5px] leading-[1.78] text-[#3f3f46] dark:text-[#d6d6ce]">
                      All numerical trials reported above execute in Isaac Lab with PhysX five contact dynamics and optical tactile modeling. Independent hardware validation pairs a six axis force torque load cell sampled at one thousand hertz with optical tactile fingertips running at one hundred hertz, a precision syringe pump for controlled fluid influx, and an embedded Jetson computer targeting force agreement within zero point zero five Newtons and early alert lead time of at least twenty five milliseconds.
                    </p>
                  </div>
                </CornerNodeBox>
              </section>

              {/* Qualification Equations, Architecture Flow & Live Sandbox */}
              <section
                id="qualification-appendix"
                className="scroll-mt-28 flex flex-col gap-6 pt-8"
              >
                <HeatmapPixelStrip segments={40} height={8} className="mb-2" />

                <div>
                  <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#0891b2] dark:text-[#06b6d4] mb-2">
                    Appendix · Live Safety & Qualification
                  </div>
                  <h2 className="text-[28px] sm:text-[32px] font-serif font-normal tracking-tight text-[#111111] dark:text-[#FFFFFF] leading-[1.2]">
                    Integrated Qualification Equations
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.8] text-[#3f3f46] dark:text-[#d6d6ce]">
                    Before any four hundred step manipulation episode can enter our verified research dataset it must pass a sequence of transparent physical checks. Every equation below is evaluated directly on measured sensor frames rather than inferred from summary statistics and every unapproved numeric threshold remains held for explicit research owner review.
                  </p>
                </div>

                {/* Hub-and-spoke qualification architecture diagram (heatmap rainbow accents) */}
                <div className="relative border border-black/10 dark:border-white/10 bg-[#fafafa] dark:bg-[#0d0d0d] p-5 sm:p-7 overflow-hidden">
                  <PixelMatrixBackdrop tone="auto" className="opacity-65" />
                  <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                    <CornerNodeBox label="Controller V2.1" badge="Active" accentColor={HEATMAP_COLORS[0]}>
                      <div className="p-4 text-[12.5px] leading-[1.6] text-[#3f3f46] dark:text-[#d6d6ce]">
                        Restores bounded reference tracking and adds gentle repulsion away from mechanical joint limits.
                      </div>
                    </CornerNodeBox>
                    <CornerNodeBox label="Qualification Gate" badge="Fail Closed" accentColor={HEATMAP_COLORS[2]}>
                      <div className="p-4 text-[12.5px] leading-[1.6] text-[#111111] dark:text-[#FFFFFF]">
                        Combines provenance, scene integrity, insertion stability, force exposure, and stage aware altitude checks.
                      </div>
                    </CornerNodeBox>
                    <CornerNodeBox label="Evidence Archive" badge="Immutable" accentColor={HEATMAP_COLORS[6]}>
                      <div className="p-4 text-[12.5px] leading-[1.6] text-[#3f3f46] dark:text-[#d6d6ce]">
                        Separates diagnostic runs from qualified datasets and records cryptographic hashes for every artifact.
                      </div>
                    </CornerNodeBox>
                  </div>
                </div>

                <FormulaBox
                  title="Equation 1 · Insertion Depth & Clearance"
                  tag="Owner Pending"
                  accentColor={HEATMAP_COLORS[2]}
                  equation="d = z_mouth − z_tip   ≥   17.5 mm     and     √(Δx² + Δy²) ≤ 0.45 mm"
                  description="True insertion requires the peg tip to descend halfway down the thirty five millimeter hole fixture while staying inside the radial clearance across multiple consecutive frames. Shallow rim contact never qualifies as seated insertion."
                  variables={[
                    { symbol: "z_mouth", meaning: "Physical height of the hole opening at 35 mm" },
                    { symbol: "z_tip", meaning: "Measured world height of the peg insertion end" },
                    { symbol: "Δx, Δy", meaning: "Horizontal offset between peg tip and hole center" },
                    { symbol: "d", meaning: "Positive insertion depth measured downward" },
                  ]}
                />

                <FormulaBox
                  title="Equation 2 · Force Exposure & Impulse"
                  tag="Owner Pending"
                  accentColor={HEATMAP_COLORS[4]}
                  equation="J = ∑ ‖Fᵢ‖ · Δtᵢ       with       ‖Fᵢ‖_peak ≤ 50 N"
                  description="Peak impact force, sustained contact duration, and time integrated impulse measure three distinct physical hazards. An isolated simulation spike is never conflated with sustained crushing load or total momentum transfer."
                  variables={[
                    { symbol: "Fᵢ", meaning: "Three dimensional contact force vector in Newtons" },
                    { symbol: "Δtᵢ", meaning: "Verified sampling interval in seconds" },
                    { symbol: "J", meaning: "Total impulse exposure in Newton seconds" },
                    { symbol: "25 N", meaning: "Proposed sustained load boundary" },
                  ]}
                />

                <FormulaBox
                  title="Equation 3 · Stage Aware Altitude Error"
                  tag="Owner Pending"
                  accentColor={HEATMAP_COLORS[1]}
                  equation="e_z(s) = | z_tip − z_target(s) |  ≤  ε(s)"
                  description="Vertical tracking tolerance tightens as the arm transitions from elevated open air approach toward contact and insertion. Separating stage limits prevents an elevated starting pose from triggering a false abort."
                  variables={[
                    { symbol: "s", meaning: "Active manipulation stage reported by the controller" },
                    { symbol: "z_target", meaning: "Desired peg tip height for the active stage" },
                    { symbol: "ε(s)", meaning: "Stage bound from 50 mm approach down to 15 mm insertion" },
                    { symbol: "e_z", meaning: "Absolute vertical tracking deviation" },
                  ]}
                />

                <InteractiveSafetyGateCalc />

                <div className="pt-2">
                  <SplitPixelButton
                    href="/changelog"
                    label="Read the Full Lab Changelog"
                    variant="edge-bar"
                  />
                </div>
              </section>

              {/* Citation, Authors, Share & Acknowledgements */}
              <section
                id="citation"
                className="scroll-mt-28 flex flex-col gap-6 pt-4 border-t border-white/10"
              >
                <CornerNodeBox
                  label="Citation · BibTeX"
                  accentColor={HEATMAP_COLORS[0]}
                >
                  <div className="p-4 sm:p-5 flex items-start justify-between gap-4">
                    <pre className="font-mono text-[10.5px] leading-[1.68] text-[#27272a] dark:text-[#d6d6ce] whitespace-pre-wrap break-words flex-1 min-w-0">
                      {bibtexText}
                    </pre>
                    <button
                      type="button"
                      onClick={() => copyText("bibtex", bibtexText)}
                      aria-label="Copy BibTeX citation"
                      className="shrink-0 w-8 h-8 border border-black/15 dark:border-white/15 bg-[#fafafa] dark:bg-[#0b0b0b] hover:border-black/40 dark:hover:border-white/35 flex items-center justify-center text-[#52525b] hover:text-[#111111] dark:text-[#888] dark:hover:text-[#FFFFFF] transition-colors cursor-pointer"
                    >
                      {copiedId === "bibtex" ? (
                        <Check size={13} />
                      ) : (
                        <Copy size={13} />
                      )}
                    </button>
                  </div>
                </CornerNodeBox>

                {/* Authors & Share Row */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-white/10 pt-5">
                  <div className="flex flex-col gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#6f6f68]">
                      AUTHORS
                    </span>
                    <div className="flex flex-wrap items-center gap-4 font-sans text-[13px] text-[#FFFFFF]">
                      <a
                        href="https://x.com/FrostbytHitsuG"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:text-white/80 transition-colors"
                      >
                        <span>Sunil Kumar Chawhan</span>
                        <XBrandIcon className="w-3 h-3 text-[#888]" />
                      </a>
                      <a
                        href="https://x.com/Horoslabs"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:text-white/80 transition-colors"
                      >
                        <span>HOROS</span>
                        <XBrandIcon className="w-3 h-3 text-[#888]" />
                      </a>
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#6f6f68]">
                      SHARE
                    </span>
                    <div className="flex items-center gap-3 text-[#FFFFFF]">
                      <a
                        href={`https://x.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Share on X"
                        className="hover:text-white/75 transition-colors"
                      >
                        <XBrandIcon className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Share on LinkedIn"
                        className="hover:text-white/75 transition-colors"
                      >
                        <LinkedInBrandIcon className="w-3.5 h-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => copyText("share", shareUrl)}
                        aria-label="Copy link to share"
                        className="inline-flex items-center gap-1 font-mono text-[10px] uppercase hover:text-white/75 transition-colors cursor-pointer"
                      >
                        {copiedId === "share" ? (
                          <Check size={13} />
                        ) : (
                          <Share2 size={13} />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Acknowledgements */}
                <div className="flex flex-col gap-2 pt-2">
                  <span className="font-sans text-[13px] text-[#888]">
                    Acknowledgements
                  </span>
                  <p className="font-mono text-[10.5px] leading-[1.7] text-[#d6d6ce]">
                    We thank the open-source robotics, conformal prediction, and
                    physics simulation communities behind NVIDIA Isaac Lab,
                    PhysX 5, TacSL, and OSQP for enabling reproducible
                    real-time contact safety research, and all contributors who
                    reviewed the mathematical proofs, 26-test regression suite,
                    and ATI Mini40 benchtop calibration protocol.
                  </p>
                </div>
              </section>
            </article>
          </div>

          {/* Related Research Programs */}
          <div className="mt-16 pt-10 border-t border-white/10">
            <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-5">
              RELATED RESEARCH PROGRAMS
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {RELATED_PROGRAMS.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex flex-col gap-3"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/10 bg-[#0b0b0b]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.06em] uppercase text-[#6f6f68]">
                    {item.tag}
                  </span>
                  <div className="flex items-center justify-between gap-2 font-sans text-[13px] text-[#FFFFFF] group-hover:text-white/80">
                    <span>{item.title}</span>
                    <ArrowRight size={12} className="shrink-0" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
