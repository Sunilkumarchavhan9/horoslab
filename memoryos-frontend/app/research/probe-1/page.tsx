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

const TOC_ITEMS = [
  { id: "abstract", label: "Abstract", indent: false },
  { id: "architecture", label: "Architecture & p-CBF", indent: false },
  { id: "estimation", label: "Estimation & ACI", indent: true },
  { id: "safety-filter", label: "QP Safety Filter", indent: true },
  { id: "benchmarks", label: "Regime Benchmarks", indent: false },
  { id: "ablations", label: "7-Component Ablations", indent: false },
  { id: "stress-tests", label: "OOD Stress & Latency", indent: false },
  { id: "benchtop", label: "Sim-to-Real Protocol", indent: false },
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
      {/* Soft ambient green glow behind mecha */}
      <div
        aria-hidden="true"
        className="probe1-mecha-glow absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(132, 204, 22, 0.24) 0%, rgba(34, 197, 94, 0.1) 42%, transparent 72%)",
        }}
      />
      <img
        src="/images/probe1/probe1-mecha-hero.jpg"
        alt="PROBE-1 Transformers Mecha Particle Mesh"
        className="probe1-mecha-float w-full h-full object-cover object-center mix-blend-screen contrast-110"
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
        <div className="font-mono text-2xl sm:text-3xl tracking-[0.16em] uppercase text-[#FFFFFF]">
          PROBE-1-001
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
    <div className="border border-white/10 bg-[#0b0b0b] p-5 flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <div className="font-sans text-[15px] text-[#FFFFFF]">
          PROBE-1 in Regime D (Coupled Nonstationarity)
        </div>
        <div className="font-mono text-[10px] text-[#6f6f68]">
          3,400 Isaac Lab + PhysX 5 trials · N = 100 per cell · 100 Hz QP safety filter
        </div>
      </div>

      {/* Dual Big KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
        <div>
          <div className="font-mono text-2xl sm:text-3xl horos-heatmap-text">
            0.0%
          </div>
          <div className="font-mono text-[9.5px] text-[#888] mt-1">
            Drop &amp; Crush Rate (vs 100% baselines)
          </div>
        </div>
        <div>
          <div className="font-mono text-2xl sm:text-3xl horos-heatmap-text">
            0.193 ms
          </div>
          <div className="font-mono text-[9.5px] text-[#888] mt-1">
            Median OSQP Solve (&lt; 10.0 ms limit)
          </div>
        </div>
        <div>
          <div className="font-mono text-2xl sm:text-3xl text-[#FFFFFF]">
            96.10%
          </div>
          <div className="font-mono text-[9.5px] text-[#888] mt-1">
            ACI Empirical Coverage (Regime D)
          </div>
        </div>
        <div>
          <div className="font-mono text-2xl sm:text-3xl text-[#FFFFFF]">
            30 ms
          </div>
          <div className="font-mono text-[9.5px] text-[#888] mt-1">
            Pre-Collapse Lead Time (Step 27)
          </div>
        </div>
      </div>

      {/* Labeled SVG Trajectory Chart */}
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[9.5px] text-[#888]">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-[#FFFFFF]">
              <span className="w-3 h-0.5 horos-heatmap-line inline-block" /> HOROS PROBE-1 (F_N)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-white/40 inline-block" /> Baselines B1–B4 (Drop at Step 30)
            </span>
          </div>
          <span className="text-[#FFFFFF]">
            Step {active.s}: HOROS {active.horosFn.toFixed(2)} N · Base{" "}
            {active.baseFn.toFixed(2)} N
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
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="30%" stopColor="#2dd4bf" />
              <stop offset="55%" stopColor="#a3e635" />
              <stop offset="78%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#f43f5e" />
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
                  stroke="rgba(255,255,255,0.08)"
                />
                <text
                  x={padL - 8}
                  y={y + 3}
                  textAnchor="end"
                  fill="#6f6f68"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  {val}N
                </text>
              </g>
            );
          })}

          {/* Vertical X Ticks */}
          {[0, 10, 20, 27, 30, 40, 50].map((s) => {
            const x = toX(s);
            return (
              <g key={s}>
                <line
                  x1={x}
                  y1={padT}
                  x2={x}
                  y2={padT + ph}
                  stroke={
                    s === 27
                      ? "rgba(250,204,21,0.35)"
                      : s === 30
                        ? "rgba(244,63,94,0.45)"
                        : "rgba(255,255,255,0.04)"
                  }
                  strokeDasharray={s === 27 || s === 30 ? "3 3" : undefined}
                />
                <text
                  x={x}
                  y={H - 8}
                  textAnchor="middle"
                  fill={s === 27 ? "#facc15" : s === 30 ? "#f43f5e" : "#6f6f68"}
                  fontSize="9"
                  fontFamily="monospace"
                >
                  {s === 27 ? "27 (Alert)" : s === 30 ? "30 (Slip)" : s}
                </text>
              </g>
            );
          })}

          {/* Baseline Drop Curve */}
          <polyline
            fill="none"
            stroke="rgba(255,255,255,0.38)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            points={basePts}
          />

          {/* HOROS PROBE-1 Rainbow Heatmap Curve */}
          <polyline
            fill="none"
            stroke="url(#probeHeatGrad)"
            strokeWidth="2.4"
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
                stroke="rgba(255,255,255,0.3)"
              />
              <circle
                cx={toX(active.s)}
                cy={toY(active.horosFn)}
                r="4"
                fill="#FFFFFF"
              />
            </g>
          )}
        </svg>
      </div>
    </div>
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
    <div className="border border-white/10 bg-[#0b0b0b] p-5 flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="font-sans text-[15px] text-[#FFFFFF]">
            Conformal Uncertainty Coverage Tracking (N = 100)
          </div>
          <div className="font-mono text-[10px] text-[#6f6f68]">
            Adaptive Conformal Inference (ACI) vs Static Split Conformal across Regimes A–D
          </div>
        </div>
        <div className="flex items-center gap-4 font-mono text-[9.5px] text-[#888]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-[#2dd4bf]" /> Adaptive (ACI)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-[#3b82f6]" /> Static Split
          </span>
          <span className="inline-flex items-center gap-1.5 text-rose-400">
            <span className="w-3 h-0.5 border-t border-dashed border-rose-400" /> 95% Target
          </span>
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto overflow-visible">
        <defs>
          <linearGradient id="aciHeatBar" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="50%" stopColor="#2dd4bf" />
            <stop offset="100%" stopColor="#a3e635" />
          </linearGradient>
          <linearGradient id="splitHeatBar" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#f43f5e" />
          </linearGradient>
        </defs>

        {[92, 94, 95, 96, 98].map((v) => {
          const y = toY(v);
          return (
            <g key={v}>
              <line
                x1={padL}
                y1={y}
                x2={W - padR}
                y2={y}
                stroke={v === 95 ? "rgba(244,63,94,0.7)" : "rgba(255,255,255,0.08)"}
                strokeDasharray={v === 95 ? "4 4" : undefined}
              />
              <text
                x={padL - 8}
                y={y + 3}
                textAnchor="end"
                fill={v === 95 ? "#f43f5e" : "#6f6f68"}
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
          const isHover = hoveredRegime === i;
          return (
            <g
              key={r.name}
              onMouseEnter={() => setHoveredRegime(i)}
              onMouseLeave={() => setHoveredRegime(null)}
              className="cursor-pointer"
            >
              <rect
                x={cx - 24}
                y={yAci}
                width={20}
                height={padT + ph - yAci}
                fill="url(#aciHeatBar)"
                opacity={isHover ? 1 : 0.85}
              />
              <rect
                x={cx + 2}
                y={ySplit}
                width={20}
                height={padT + ph - ySplit}
                fill="url(#splitHeatBar)"
                opacity={isHover ? 1 : 0.8}
              />
              <text
                x={cx - 14}
                y={yAci - 5}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="8.5"
                fontFamily="monospace"
              >
                {r.aci.toFixed(1)}%
              </text>
              <text
                x={cx + 12}
                y={ySplit - 5}
                textAnchor="middle"
                fill="#b5b5ac"
                fontSize="8.5"
                fontFamily="monospace"
              >
                {r.split.toFixed(1)}%
              </text>
              <text
                x={cx}
                y={H - 8}
                textAnchor="middle"
                fill={isHover ? "#FFFFFF" : "#888"}
                fontSize="9.5"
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
    <div className="border border-white/10 bg-[#0b0b0b] p-5 flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-sans text-[15px] text-[#FFFFFF]">
            {mode === "regimes"
              ? "Regime D Failure Rate & Survival Comparison (N = 100)"
              : "7-Component Ablation Failure Rate in Regime D (N = 100)"}
          </div>
          <div className="font-mono text-[10px] text-[#6f6f68]">
            {mode === "regimes"
              ? "McNemar chi2 = 98.01, Wilcoxon p = 1.52e-23, Cliff's delta = +1.00"
              : "Decoupling slip prevention from structural anti-crush safety"}
          </div>
        </div>

        <div className="flex items-center gap-1 font-mono text-[10px] uppercase">
          <button
            type="button"
            onClick={() => setMode("regimes")}
            className={`px-2.5 py-1 transition-colors cursor-pointer ${
              mode === "regimes"
                ? "bg-[#FFFFFF] text-[#151515]"
                : "bg-[#151515] text-[#888] hover:text-[#FFFFFF]"
            }`}
          >
            Regime D
          </button>
          <button
            type="button"
            onClick={() => setMode("ablations")}
            className={`px-2.5 py-1 transition-colors cursor-pointer ${
              mode === "ablations"
                ? "bg-[#FFFFFF] text-[#151515]"
                : "bg-[#151515] text-[#888] hover:text-[#FFFFFF]"
            }`}
          >
            7-Ablations
          </button>
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto overflow-visible">
        <defs>
          <linearGradient id="failHeatGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#facc15" />
            <stop offset="50%" stopColor="#fb923c" />
            <stop offset="100%" stopColor="#f43f5e" />
          </linearGradient>
        </defs>

        {[0, 25, 50, 75, 100].map((v) => {
          const x = padL + (v / 100) * pw;
          return (
            <g key={v}>
              <line
                x1={x}
                y1={padT}
                x2={x}
                y2={padT + ph}
                stroke="rgba(255,255,255,0.08)"
              />
              <text
                x={x}
                y={H - 6}
                textAnchor="middle"
                fill="#6f6f68"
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
          const y = padT + i * rowH + rowH * 0.2;
          const bh = Math.max(8, rowH * 0.6);
          return (
            <g key={row.label}>
              <text
                x={padL - 8}
                y={y + bh / 2 + 3}
                textAnchor="end"
                fill={row.pct === 0 ? "#2dd4bf" : "#d6d6ce"}
                fontSize="9.5"
                fontFamily="monospace"
              >
                {row.label}
              </text>
              <rect
                x={padL}
                y={y}
                width={pw}
                height={bh}
                fill="rgba(255,255,255,0.04)"
              />
              {row.pct > 0 && (
                <rect
                  x={padL}
                  y={y}
                  width={(row.pct / 100) * pw}
                  height={bh}
                  fill="url(#failHeatGrad)"
                />
              )}
              <text
                x={padL + (row.pct / 100) * pw + 6}
                y={y + bh / 2 + 3}
                fill={row.pct === 0 ? "#2dd4bf" : "#FFFFFF"}
                fontSize="8.5"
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
                <h2 className="group font-sans text-[18px] font-normal text-[#FFFFFF]">
                  <span className="horos-heatmap-hover-text transition-colors duration-300">
                    System Architecture &amp; Linearized Hunt-Crossley p-CBF
                  </span>
                </h2>
                <p className="font-sans text-[13px] leading-[1.68] text-[#888]">
                  Joint accelerations{" "}
                  <code className="font-mono text-[#FFFFFF]">u_k = ddot_q</code>{" "}
                  map directly to forward contact forces via{" "}
                  <code className="font-mono text-[#FFFFFF]">
                    f_c(k+1) = Lambda_i(q_k) u_k + f_bias
                  </code>
                  . Anti-slip is enforced on an 8-sided inner cone{" "}
                  <code className="font-mono text-[#FFFFFF]">P_8</code> (7.61%
                  bound), while the grasp matrix{" "}
                  <code className="font-mono text-[#FFFFFF]">G</code> isolates
                  squeeze modulation to{" "}
                  <code className="font-mono text-[#FFFFFF]">N(G)</code>.
                </p>

                <div
                  id="safety-filter"
                  className="scroll-mt-28 border border-white/10 bg-[#0b0b0b] p-4 flex flex-col gap-3"
                >
                  <div className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#6f6f68]">
                    100 HZ PREDICTIVE SAFETY PIPELINE &amp; 4-STATE WATCHDOG
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-[10px]">
                    <div className="border border-white/10 bg-[#121212] p-2.5">
                      <div className="text-[#FFFFFF]">NOMINAL_SAFE</div>
                      <div className="text-[#888] text-[9px] mt-1">
                        Solve &lt;= 10 ms, slack &lt;= 1e-2 N
                      </div>
                    </div>
                    <div className="border border-white/10 bg-[#121212] p-2.5">
                      <div className="text-[#FFFFFF]">EMERGENCY_RELAXED</div>
                      <div className="text-[#888] text-[9px] mt-1">
                        Slack &gt; 1e-2 N; 5-step cap
                      </div>
                    </div>
                    <div className="border border-white/10 bg-[#121212] p-2.5">
                      <div className="text-[#FFFFFF]">TIMEOUT</div>
                      <div className="text-[#888] text-[9px] mt-1">
                        QP &gt; 10 ms → fallback
                      </div>
                    </div>
                    <div className="border border-white/10 bg-[#121212] p-2.5">
                      <div className="text-[#FFFFFF]">CRITICAL_FAIL</div>
                      <div className="text-[#888] text-[9px] mt-1">
                        u_safe = -5.0 dq (50 us)
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Estimation & ACI */}
              <section
                id="estimation"
                className="scroll-mt-28 flex flex-col gap-4"
              >
                <h2 className="group font-sans text-[18px] font-normal text-[#FFFFFF]">
                  <span className="horos-heatmap-hover-text transition-colors duration-300">
                    Contact-State Estimation &amp; Adaptive Conformal Inference
                  </span>
                </h2>
                <p className="font-sans text-[13px] leading-[1.68] text-[#888]">
                  Multi-contact estimation achieves sub-gram mass RMSE (6.3 g),
                  1.53 mm CoM RMSE, and force errors under 0.05 N, while ACI
                  maintains 95.58%–96.10% coverage across Regimes A–D.
                </p>

                <EstimationAndAciSvgChart />

                <div className="border border-white/10 bg-[#0b0b0b] overflow-x-auto">
                  <table className="w-full text-left border-collapse font-mono text-[10px]">
                    <thead>
                      <tr className="border-b border-white/10 text-[#6f6f68] uppercase text-[9px]">
                        <th className="py-2 px-4">Parameter</th>
                        <th className="py-2 px-3">Mean Err</th>
                        <th className="py-2 px-3">Median Err</th>
                        <th className="py-2 px-3">95% Bootstrap CI</th>
                        <th className="py-2 px-4">RMSE</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {ESTIMATION_TABLE.map((row) => (
                        <tr key={row.param}>
                          <td className="py-2 px-4 text-[#FFFFFF]">
                            {row.param}
                          </td>
                          <td className="py-2 px-3 text-[#d6d6ce]">
                            {row.mean}
                          </td>
                          <td className="py-2 px-3 text-[#d6d6ce]">
                            {row.median}
                          </td>
                          <td className="py-2 px-3 text-[#888]">{row.ci}</td>
                          <td className="py-2 px-4 text-[#FFFFFF]">
                            {row.rmse}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Controller Comparison & 7-Component Ablations */}
              <section
                id="benchmarks"
                className="scroll-mt-28 flex flex-col gap-4"
              >
                <h2 className="group font-sans text-[18px] font-normal text-[#FFFFFF]">
                  <span className="horos-heatmap-hover-text transition-colors duration-300">
                    Controller Comparison &amp; 7-Component Ablations
                  </span>
                </h2>
                <p
                  id="ablations"
                  className="scroll-mt-28 font-sans text-[13px] leading-[1.68] text-[#888]"
                >
                  In Regime D (fluid influx + CoM slosh + 60% friction
                  collapse), HOROS achieves{" "}
                  <strong className="text-[#FFFFFF] font-medium">
                    0.0% drop rate and 0.0% crush rate
                  </strong>{" "}
                  while all baselines fail 100.0% at step 30. Ablating
                  proprioception or the predictive CBF triggers 100.0% crush
                  damage.
                </p>

                <BenchmarkAndAblationSvgChart />
              </section>

              {/* OOD Stress & Latency */}
              <section
                id="stress-tests"
                className="scroll-mt-28 flex flex-col gap-4"
              >
                <h2 className="group font-sans text-[18px] font-normal text-[#FFFFFF]">
                  <span className="horos-heatmap-hover-text transition-colors duration-300">
                    OOD Stress Envelope &amp; 100 Hz QP Latency
                  </span>
                </h2>
                <p className="font-sans text-[13px] leading-[1.68] text-[#888]">
                  HOROS survives 98.0% of +/- 6.0 N lateral impacts (Gen-4) and
                  100.0% of 10 ms sensor jitter (Gen-5), while detecting
                  analytical infeasibility (Gen-1A, mu = 0.12) in 0.24 ms.
                </p>

                <PhaseAndLatencySvgChart />
              </section>

              {/* Sim-to-Real Protocol */}
              <section
                id="benchtop"
                className="scroll-mt-28 flex flex-col gap-3"
              >
                <h2 className="group font-sans text-[18px] font-normal text-[#FFFFFF]">
                  <span className="horos-heatmap-hover-text transition-colors duration-300">
                    Limitations &amp; Independent Physical Bench Protocol
                  </span>
                </h2>
                <p className="font-sans text-[13px] leading-[1.68] text-[#888]">
                  Numerical trials run in Isaac Lab v2.3 / PhysX 5 with TacSL
                  optical tactile modeling. Physical validation uses an ATI
                  Mini40 6-axis F/T load cell (1000 Hz NI DAQ), GelSlim 3.0 /
                  DIGIT tactile sensors (100 Hz), KD Scientific syringe pump,
                  and Jetson AGX Orin targeting |f_est - f_ATI| &lt;= 0.05 N RMS
                  and t_alert &gt;= 25 ms.
                </p>
              </section>

              {/* Citation, Authors, Share & Acknowledgements */}
              <section
                id="citation"
                className="scroll-mt-28 flex flex-col gap-6 pt-4 border-t border-white/10"
              >
                <div className="relative border border-white/10 bg-[#0b0b0b] p-4">
                  <button
                    type="button"
                    onClick={() => copyText("bibtex", bibtexText)}
                    aria-label="Copy BibTeX citation"
                    className="absolute top-3 right-3 text-[#888] hover:text-[#FFFFFF] cursor-pointer"
                  >
                    {copiedId === "bibtex" ? (
                      <Check size={13} />
                    ) : (
                      <Copy size={13} />
                    )}
                  </button>
                  <pre className="font-mono text-[10px] leading-[1.6] text-[#d6d6ce] overflow-x-auto">
                    {bibtexText}
                  </pre>
                </div>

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
