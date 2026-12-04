"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  GitBranch,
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
    image: "/images/research/manifold-1.jpg",
    href: "/research#manifold",
  },
  {
    tag: "IMPULSE · EMBODIED",
    title: "IMPULSE-001: Cross-Embodiment Skill Generalization",
    image: "/images/research/impulse-1.jpg",
    href: "/research#impulse",
  },
  {
    tag: "AEROPROBE-1 · CFD",
    title: "AEROPROBE-1-001: Airfoil Aerodynamic Flow Surrogate",
    image: "/images/research/aeroprobe-2.jpg",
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

/** Hero Real-Time Tactile & Friction-Cone Heatmap Field */
function LiveProbeHeroHeatmap() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let t = 0;
    const palette = [
      [59, 130, 246],
      [45, 212, 191],
      [163, 230, 53],
      [250, 204, 21],
      [244, 63, 94],
    ];

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      ctx.fillStyle = "#09090b";
      ctx.fillRect(0, 0, w, h);

      const cols = 48;
      const rows = 18;
      for (let r = 0; r < rows; r++) {
        ctx.beginPath();
        const baseY = (r / (rows - 1)) * h;
        const cIdx = Math.floor((r / rows) * (palette.length - 1));
        const [cr, cg, cb] = palette[cIdx];
        ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, 0.52)`;
        ctx.lineWidth = 1.2 * dpr;

        for (let c = 0; c <= cols; c++) {
          const nx = c / cols;
          const x = nx * w;
          const wave =
            Math.sin(nx * 8 + t + r * 0.35) * 14 * dpr +
            Math.cos(nx * 14 - t * 1.3 + r * 0.2) * 7 * dpr;
          const y = baseY + wave;
          if (c === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      t += 0.025;
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden border border-white/10 bg-[#09090b] mt-1">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block"
        aria-label="Real-time tactile pressure field heatmap"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/45"
      />
      <div className="relative z-10 h-full w-full flex flex-col items-center justify-center text-center p-6">
        <span className="font-mono text-[9px] tracking-[0.18em] uppercase text-white/75 mb-1.5">
          PREDICTIVE TACTILE CONTROL BARRIER FUNCTIONS
        </span>
        <div className="font-mono text-xl sm:text-3xl tracking-[0.16em] uppercase text-[#FFFFFF]">
          PROBE-1-001
        </div>
      </div>
      <div className="absolute bottom-0 inset-x-0 h-[2px] horos-heatmap-line opacity-90" />
    </div>
  );
}

/** Paper Figure: Estimation Accuracy & Conformal Coverage (2-panel UI mirror of estimation_results.png) */
function LiveEstimationHeatmapUI() {
  const errItems = [
    { label: "mu", mae: 0.0088, rmse: 0.0103 },
    { label: "f_N", mae: 0.0366, rmse: 0.0388 },
    { label: "f_T", mae: 0.0445, rmse: 0.0462 },
    { label: "m_o (10g)", mae: 0.49, rmse: 0.63 },
    { label: "c_o (mm)", mae: 1.43, rmse: 1.53 },
  ];

  const covItems = [
    { regime: "Regime A", aci: 95.86, split: 96.97 },
    { regime: "Regime B", aci: 95.58, split: 96.58 },
    { regime: "Regime C", aci: 95.9, split: 97.05 },
    { regime: "Regime D", aci: 96.1, split: 97.08 },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* (a) State Estimation Accuracy */}
      <div className="border border-white/10 bg-[#0b0b0b] p-4 flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase">
          <span className="text-[#FFFFFF]">
            (a) Multi-Contact State Estimation (N=100)
          </span>
          <span className="text-[#6f6f68]">MAE / RMSE</span>
        </div>

        <div className="h-36 flex items-end justify-between gap-3 pt-4 border-b border-white/10 pb-1">
          {errItems.map((it) => (
            <div
              key={it.label}
              className="flex-1 flex flex-col items-center gap-1 h-full justify-end"
            >
              <div className="w-full flex items-end justify-center gap-1 h-full">
                <div
                  className="w-3 bg-sky-400/80 transition-all duration-700"
                  style={{ height: `${Math.max(3, (it.mae / 1.75) * 100)}%` }}
                  title={`MAE: ${it.mae}`}
                />
                <div
                  className="w-3 bg-amber-400/85 transition-all duration-700"
                  style={{ height: `${Math.max(4, (it.rmse / 1.75) * 100)}%` }}
                  title={`RMSE: ${it.rmse}`}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-between font-mono text-[9px] text-[#888]">
          {errItems.map((it) => (
            <span key={it.label} className="flex-1 text-center">
              {it.label}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-4 font-mono text-[9px] text-[#888]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 bg-sky-400" /> Mean Abs. Error
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 bg-amber-400" /> RMSE
          </span>
        </div>
      </div>

      {/* (b) Conformal Uncertainty Coverage */}
      <div className="border border-white/10 bg-[#0b0b0b] p-4 flex flex-col justify-between gap-4">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase">
          <span className="text-[#FFFFFF]">
            (b) Conformal Coverage Tracking (N=100)
          </span>
          <span className="text-rose-400">TARGET 95%</span>
        </div>

        <div className="relative h-36 flex items-end justify-between gap-3 pt-4 border-b border-white/10 pb-1">
          <div
            className="absolute inset-x-0 border-t border-dashed border-rose-400/70 pointer-events-none"
            style={{ bottom: `${((95 - 92) / 7) * 100}%` }}
          />
          {covItems.map((c) => (
            <div
              key={c.regime}
              className="flex-1 flex items-end justify-center gap-1 h-full"
            >
              <div
                className="w-3.5 bg-emerald-400/85 transition-all duration-700"
                style={{ height: `${((c.aci - 92) / 7) * 100}%` }}
                title={`ACI: ${c.aci}%`}
              />
              <div
                className="w-3.5 bg-violet-400/80 transition-all duration-700"
                style={{ height: `${((c.split - 92) / 7) * 100}%` }}
                title={`Split: ${c.split}%`}
              />
            </div>
          ))}
        </div>
        <div className="flex justify-between font-mono text-[9px] text-[#888]">
          {covItems.map((c) => (
            <span key={c.regime} className="flex-1 text-center">
              {c.regime}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-4 font-mono text-[9px] text-[#888]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 bg-emerald-400" /> Adaptive (ACI)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 bg-violet-400" /> Static Split
          </span>
        </div>
      </div>
    </div>
  );
}

/** Paper Figure: Controller Comparison (2-panel UI mirror of controller_comparison.png) */
function LiveControllerComparisonUI() {
  const dropRates = [
    { name: "B1: Fixed", rate: 100, color: "bg-slate-400/80" },
    { name: "B2: Reflex", rate: 100, color: "bg-amber-400/85" },
    { name: "B3: Flow", rate: 100, color: "bg-sky-400/85" },
    { name: "B4: CE-MPC", rate: 100, color: "bg-violet-400/85" },
    { name: "HOROS (Ours)", rate: 0, color: "horos-heatmap-line" },
  ];

  const regimes = [
    { name: "Regime A", vals: [30, 30, 50, 30, 50] },
    { name: "Regime B", vals: [50, 50, 50, 50, 50] },
    { name: "Regime C", vals: [50, 50, 50, 50, 50] },
    { name: "Regime D", vals: [30, 30, 30, 30, 50] },
  ];
  const colors = [
    "bg-slate-400/75",
    "bg-amber-400/85",
    "bg-sky-400/85",
    "bg-violet-400/85",
    "bg-emerald-400",
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="border border-white/10 bg-[#0b0b0b] p-4 flex flex-col justify-between gap-4">
        <div className="font-mono text-[10px] uppercase text-[#FFFFFF]">
          (a) Grasp Failure Rate in Regime D (N=100)
        </div>
        <div className="flex flex-col gap-3">
          {dropRates.map((d) => (
            <div key={d.name} className="flex items-center gap-3 font-mono text-[10px]">
              <span className="w-24 text-[#888] shrink-0">{d.name}</span>
              <div className="flex-1 h-4 bg-white/5 overflow-hidden flex items-center">
                {d.rate > 0 && (
                  <div
                    className={`h-full ${d.color} transition-all duration-700`}
                    style={{ width: `${d.rate}%` }}
                  />
                )}
              </div>
              <span className="w-12 text-right text-[#FFFFFF]">
                {d.rate.toFixed(1)}%
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="border border-white/10 bg-[#0b0b0b] p-4 flex flex-col justify-between gap-4">
        <div className="font-mono text-[10px] uppercase text-[#FFFFFF]">
          (b) Survival Horizon Across Regimes A–D (Max = 50)
        </div>
        <div className="h-36 flex items-end justify-between gap-3 border-b border-white/10 pb-1">
          {regimes.map((r) => (
            <div
              key={r.name}
              className="flex-1 flex items-end justify-center gap-0.5 h-full"
            >
              {r.vals.map((v, idx) => (
                <div
                  key={idx}
                  className={`w-2 ${colors[idx]} transition-all duration-700`}
                  style={{ height: `${(v / 55) * 100}%` }}
                  title={`${r.name}: ${v}/50 steps`}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="flex justify-between font-mono text-[9px] text-[#888]">
          {regimes.map((r) => (
            <span key={r.name} className="flex-1 text-center">
              {r.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Paper Figure: 7-Component Ablations (UI mirror of ablation_results.png) */
function LiveAblationHeatmapUI() {
  const variants = [
    { label: "Full System", drop: 0, crush: 0 },
    { label: "1: No Shear", drop: 1, crush: 0 },
    { label: "2: No Proprio", drop: 0, crush: 100, note: "Overshoot > 18 N" },
    { label: "3: No ACI", drop: 0, crush: 0 },
    { label: "4: No Margin", drop: 0, crush: 0 },
    { label: "5: No p-CBF", drop: 0, crush: 100, note: "Excessive Clamp" },
    { label: "6: Lambda=0", drop: 0, crush: 0 },
    { label: "7: G=0", drop: 0, crush: 0 },
  ];

  return (
    <div className="border border-white/10 bg-[#0b0b0b] p-4 flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase">
        <span className="text-[#FFFFFF]">
          7-Component Ablation Study: Decoupling Slip vs Crush (N=100)
        </span>
        <div className="flex items-center gap-3 text-[#888]">
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 bg-rose-500" /> Drop %
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 bg-violet-500" /> Crush %
          </span>
        </div>
      </div>

      <div className="h-40 flex items-end justify-between gap-2 border-b border-white/10 pb-1 pt-6">
        {variants.map((v) => (
          <div
            key={v.label}
            className="flex-1 flex flex-col items-center justify-end h-full relative"
          >
            {v.note && (
              <span className="absolute -top-1 font-mono text-[8px] text-violet-300 whitespace-nowrap bg-violet-950/70 border border-violet-400/40 px-1 py-0.5">
                {v.note}
              </span>
            )}
            <div className="w-full flex items-end justify-center gap-1 h-full">
              {v.drop > 0 && (
                <div
                  className="w-3 bg-rose-500"
                  style={{ height: `${Math.max(4, v.drop)}%` }}
                />
              )}
              {v.crush > 0 && (
                <div
                  className="w-4 bg-violet-500"
                  style={{ height: `${v.crush * 0.78}%` }}
                />
              )}
              {v.drop === 0 && v.crush === 0 && (
                <div className="w-3 h-[2px] bg-emerald-400/70" />
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-8 gap-1 font-mono text-[8px] text-[#888] text-center">
        {variants.map((v) => (
          <span key={v.label} className="truncate">
            {v.label}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Paper Figure: OOD Survival + Live Phase Diagram (2-panel UI mirror of generalization_results.png) */
function LiveGeneralizationHeatmapUI() {
  const phaseCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = phaseCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let t = 0;

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      ctx.clearRect(0, 0, w, h);
      const padL = 32 * dpr;
      const padR = 12 * dpr;
      const padT = 14 * dpr;
      const padB = 22 * dpr;
      const pw = w - padL - padR;
      const ph = h - padT - padB;

      // F_max = 18.0 N horizontal dashed line
      const y18 = padT + ph - (18 / 42) * ph;
      ctx.strokeStyle = "rgba(244,63,94,0.8)";
      ctx.setLineDash([4 * dpr, 4 * dpr]);
      ctx.beginPath();
      ctx.moveTo(padL, y18);
      ctx.lineTo(w - padR, y18);
      ctx.stroke();
      ctx.setLineDash([]);

      // Required force curve F_N = (0.4 * 9.81) / mu across mu in [0.09, 0.65]
      const grad = ctx.createLinearGradient(padL, 0, w - padR, 0);
      grad.addColorStop(0, "#f43f5e");
      grad.addColorStop(0.25, "#facc15");
      grad.addColorStop(0.55, "#2dd4bf");
      grad.addColorStop(1, "#3b82f6");

      ctx.strokeStyle = grad;
      ctx.lineWidth = 2 * dpr;
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const mu = 0.095 + (i / 60) * 0.55;
        const fn = Math.min(42, (0.4 * 9.81) / mu);
        const x = padL + ((mu - 0.09) / 0.56) * pw;
        const y = padT + ph - (fn / 42) * ph;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Pulsing markers for Gen-1A (mu=0.12, 32.7N) and mu_min=0.218
      const pulse = 3.5 + Math.sin(t * 0.08) * 1.2;
      const x12 = padL + ((0.12 - 0.09) / 0.56) * pw;
      const y32 = padT + ph - (32.7 / 42) * ph;
      ctx.fillStyle = "#f43f5e";
      ctx.beginPath();
      ctx.arc(x12, y32, pulse * dpr, 0, Math.PI * 2);
      ctx.fill();

      const x218 = padL + ((0.218 - 0.09) / 0.56) * pw;
      ctx.fillStyle = "#2dd4bf";
      ctx.beginPath();
      ctx.arc(x218, y18, 4 * dpr, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = `${Math.round(8.5 * dpr)}px monospace`;
      ctx.fillStyle = "rgba(244,63,94,0.9)";
      ctx.fillText("Gen-1A (mu=0.12, 32.7N)", x12 + 6 * dpr, y32 + 3 * dpr);
      ctx.fillStyle = "rgba(45,212,191,0.95)";
      ctx.fillText("mu_min=0.218", x218 + 5 * dpr, y18 - 6 * dpr);
      ctx.fillStyle = "rgba(255,255,255,0.6)";
      ctx.fillText("Crush Limit 18.0 N", w - padR - 95 * dpr, y18 - 5 * dpr);

      t += 1;
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const oodBars = [
    { name: "Gen-1A", steps: 0, color: "bg-rose-500" },
    { name: "Gen-1B", steps: 50, color: "bg-emerald-400" },
    { name: "Gen-2", steps: 48, color: "bg-amber-400" },
    { name: "Gen-3", steps: 48.9, color: "bg-amber-400" },
    { name: "Gen-4", steps: 50, color: "bg-sky-400" },
    { name: "Gen-5", steps: 50, color: "bg-emerald-400" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="border border-white/10 bg-[#0b0b0b] p-4 flex flex-col justify-between gap-3">
        <div className="font-mono text-[10px] uppercase text-[#FFFFFF]">
          (a) OOD Survival Horizon (N=100, Max=50)
        </div>
        <div className="h-36 flex items-end justify-between gap-2 border-b border-white/10 pb-1">
          {oodBars.map((b) => (
            <div
              key={b.name}
              className="flex-1 flex flex-col items-center justify-end h-full"
            >
              <div
                className={`w-5 ${b.color} transition-all duration-700`}
                style={{ height: `${Math.max(2, (b.steps / 55) * 100)}%` }}
                title={`${b.name}: ${b.steps}/50`}
              />
            </div>
          ))}
        </div>
        <div className="flex justify-between font-mono text-[8.5px] text-[#888]">
          {oodBars.map((b) => (
            <span key={b.name} className="flex-1 text-center">
              {b.name}
            </span>
          ))}
        </div>
      </div>

      <div className="border border-white/10 bg-[#0b0b0b] p-4 flex flex-col justify-between gap-2">
        <div className="font-mono text-[10px] uppercase text-[#FFFFFF]">
          (b) Analytical Infeasibility Phase Diagram (m=400g)
        </div>
        <canvas ref={phaseCanvasRef} className="w-full h-40 block" />
      </div>
    </div>
  );
}

/** Paper Figure: Latency Percentiles & Engine Breakdown (2-panel UI mirror of latency_analysis.png) */
function LiveLatencyHeatmapUI() {
  const regimes = [
    { name: "Reg A", p50: 0.19, p95: 0.4, p99: 5.7, max: 8.8 },
    { name: "Reg B", p50: 0.19, p95: 0.3, p99: 0.45, max: 14.0 },
    { name: "Reg C", p50: 0.21, p95: 0.35, p99: 0.5, max: 1.1 },
    { name: "Reg D", p50: 0.19, p95: 4.1, p99: 6.2, max: 9.6 },
  ];

  const engines = [
    { name: "C-Level OSQP ADMM", ms: 0.19, color: "bg-emerald-400" },
    { name: "Sparse CSC Build", ms: 3.9, color: "bg-sky-400" },
    { name: "Max Observed Step", ms: 9.6, color: "bg-rose-500" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="border border-white/10 bg-[#0b0b0b] p-4 flex flex-col justify-between gap-3">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase">
          <span className="text-[#FFFFFF]">(a) Solve Latency Percentiles</span>
          <span className="text-rose-400">10 MS LIMIT</span>
        </div>
        <div className="relative h-36 flex items-end justify-between gap-3 border-b border-white/10 pb-1">
          <div
            className="absolute inset-x-0 border-t border-dashed border-rose-400/70 pointer-events-none"
            style={{ bottom: `${(10 / 16) * 100}%` }}
          />
          {regimes.map((r) => (
            <div
              key={r.name}
              className="flex-1 flex items-end justify-center gap-0.5 h-full"
            >
              <div className="w-2 bg-emerald-400" style={{ height: `${(r.p50 / 16) * 100}%` }} />
              <div className="w-2 bg-sky-400" style={{ height: `${(r.p95 / 16) * 100}%` }} />
              <div className="w-2 bg-amber-400" style={{ height: `${(r.p99 / 16) * 100}%` }} />
              <div className="w-2 bg-rose-500" style={{ height: `${(r.max / 16) * 100}%` }} />
            </div>
          ))}
        </div>
        <div className="flex justify-between font-mono text-[9px] text-[#888]">
          {regimes.map((r) => (
            <span key={r.name} className="flex-1 text-center">
              {r.name}
            </span>
          ))}
        </div>
      </div>

      <div className="border border-white/10 bg-[#0b0b0b] p-4 flex flex-col justify-between gap-3">
        <div className="font-mono text-[10px] uppercase text-[#FFFFFF]">
          (b) Engine Breakdown (Regime D)
        </div>
        <div className="flex flex-col gap-3">
          {engines.map((e) => (
            <div key={e.name} className="flex flex-col gap-1 font-mono text-[10px]">
              <div className="flex justify-between">
                <span className="text-[#888]">{e.name}</span>
                <span className="text-[#FFFFFF]">{e.ms.toFixed(2)} ms</span>
              </div>
              <div className="h-3 w-full bg-white/5 overflow-hidden">
                <div
                  className={`h-full ${e.color}`}
                  style={{ width: `${(e.ms / 10.5) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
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

      <main className="pt-[108px] pb-16">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:pl-[210px]">
            <div className="max-w-[680px] flex flex-col gap-4">
              <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68]">
                <Link href="/research" className="hover:text-[#FFFFFF]">
                  RESEARCH
                </Link>{" "}
                / <span className="text-[#FFFFFF]">PROBE-1</span>
              </div>

              <h1 className="group font-sans text-xl sm:text-2xl lg:text-[30px] font-normal tracking-[-0.02em] leading-[1.2] text-[#FFFFFF]">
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
                    <GitBranch size={11} />
                    <span>GitHub Repo</span>
                    <ArrowUpRight size={11} />
                  </a>
                </div>
              </div>

              <LiveProbeHeroHeatmap />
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

            <article className="max-w-[680px] flex flex-col gap-11">
              {/* Abstract */}
              <section id="abstract" className="scroll-mt-28 flex flex-col gap-5">
                <p className="font-sans text-[13.5px] leading-[1.68] text-[#d6d6ce]">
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

                <div className="border border-white/10 bg-[#0b0b0b] p-4 flex flex-col gap-4">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.06em]">
                    <span className="text-[#FFFFFF]">
                      3,400-TRIAL ISAAC LAB + PHYSX 5 EVALUATION
                    </span>
                    <span className="text-[#6f6f68]">N = 100 / CELL</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div>
                      <div className="font-mono text-xl text-[#FFFFFF]">0.0%</div>
                      <div className="font-mono text-[9px] uppercase text-[#888] mt-0.5">
                        Regime D Drop &amp; Crush
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-xl text-[#FFFFFF]">
                        0.193 ms
                      </div>
                      <div className="font-mono text-[9px] uppercase text-[#888] mt-0.5">
                        Median QP Solve
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-xl text-[#FFFFFF]">
                        96.10%
                      </div>
                      <div className="font-mono text-[9px] uppercase text-[#888] mt-0.5">
                        ACI Coverage (Regime D)
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-xl text-[#FFFFFF]">
                        7.61%
                      </div>
                      <div className="font-mono text-[9px] uppercase text-[#888] mt-0.5">
                        P_8 Cone Bound
                      </div>
                    </div>
                  </div>
                  <div className="h-[2px] w-full horos-heatmap-line opacity-80" />
                </div>

                <div className="border border-white/10 bg-[#0b0b0b] px-4 py-2.5 flex items-center justify-between gap-3">
                  <code className="font-mono text-[11px] text-[#d6d6ce] overflow-x-auto whitespace-nowrap">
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

              {/* Architecture & Watchdog */}
              <section
                id="architecture"
                className="scroll-mt-28 flex flex-col gap-5"
              >
                <h2 className="group font-sans text-[19px] font-normal text-[#FFFFFF]">
                  <span className="horos-heatmap-hover-text transition-colors duration-300">
                    System Architecture &amp; Linearized Hunt-Crossley p-CBF
                  </span>
                </h2>
                <p className="font-sans text-[13.5px] leading-[1.68] text-[#888]">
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
                  <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#6f6f68]">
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
                  <div className="h-[2px] w-full horos-heatmap-line opacity-75" />
                </div>
              </section>

              {/* Estimation & ACI */}
              <section
                id="estimation"
                className="scroll-mt-28 flex flex-col gap-5"
              >
                <h2 className="group font-sans text-[19px] font-normal text-[#FFFFFF]">
                  <span className="horos-heatmap-hover-text transition-colors duration-300">
                    Contact-State Estimation &amp; Adaptive Conformal Inference
                  </span>
                </h2>
                <p className="font-sans text-[13.5px] leading-[1.68] text-[#888]">
                  Multi-contact estimation achieves sub-gram mass RMSE (6.3 g),
                  1.53 mm CoM RMSE, and force errors under 0.05 N, while ACI
                  maintains 95.58%–96.10% coverage across Regimes A–D.
                </p>

                <LiveEstimationHeatmapUI />

                <div className="border border-white/10 bg-[#0b0b0b] overflow-x-auto">
                  <table className="w-full text-left border-collapse font-mono text-[10.5px]">
                    <thead>
                      <tr className="border-b border-white/10 text-[#6f6f68] uppercase text-[9.5px]">
                        <th className="py-2.5 px-4">Parameter</th>
                        <th className="py-2.5 px-3">Mean Err</th>
                        <th className="py-2.5 px-3">Median Err</th>
                        <th className="py-2.5 px-3">95% Bootstrap CI</th>
                        <th className="py-2.5 px-4">RMSE</th>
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

              {/* Controller Comparison */}
              <section
                id="benchmarks"
                className="scroll-mt-28 flex flex-col gap-5"
              >
                <h2 className="group font-sans text-[19px] font-normal text-[#FFFFFF]">
                  <span className="horos-heatmap-hover-text transition-colors duration-300">
                    Controller Comparison Across Regimes A–D
                  </span>
                </h2>
                <p className="font-sans text-[13.5px] leading-[1.68] text-[#888]">
                  In coupled nonstationary Regime D (fluid influx + CoM slosh +
                  60% friction collapse), HOROS maintains a{" "}
                  <strong className="text-[#FFFFFF] font-medium">
                    0.0% drop rate and 0.0% crush rate
                  </strong>{" "}
                  (50.0/50 survival steps), whereas all four baselines fail
                  100.0% at step 30 (McNemar chi2 = 98.01, p = 1.52e-23,
                  Cliff&apos;s delta = +1.00).
                </p>

                <LiveControllerComparisonUI />
              </section>

              {/* 7-Component Ablations */}
              <section
                id="ablations"
                className="scroll-mt-28 flex flex-col gap-5"
              >
                <h2 className="group font-sans text-[19px] font-normal text-[#FFFFFF]">
                  <span className="horos-heatmap-hover-text transition-colors duration-300">
                    7-Component Ablation Study: Decoupling Slip vs. Crush
                  </span>
                </h2>
                <p className="font-sans text-[13.5px] leading-[1.68] text-[#888]">
                  Ablating proprioceptive joint velocity feedback (Variant 2) or
                  the two-sided predictive CBF (Variant 5) causes{" "}
                  <strong className="text-[#FFFFFF] font-medium">
                    100.0% object crush rate
                  </strong>{" "}
                  (F_N &gt; 18.0 N), proving anti-slip and anti-crush must be
                  enforced as independent barriers.
                </p>

                <LiveAblationHeatmapUI />
              </section>

              {/* OOD Stress & Latency */}
              <section
                id="stress-tests"
                className="scroll-mt-28 flex flex-col gap-5"
              >
                <h2 className="group font-sans text-[19px] font-normal text-[#FFFFFF]">
                  <span className="horos-heatmap-hover-text transition-colors duration-300">
                    OOD Generalization Stress Tests &amp; 100 Hz Latency
                  </span>
                </h2>
                <p className="font-sans text-[13.5px] leading-[1.68] text-[#888]">
                  Across six OOD stress conditions, HOROS survives 98.0% of
                  +/- 6.0 N lateral impacts (Gen-4) and 100.0% of 10 ms sensor
                  delay jitter (Gen-5), while detecting analytical
                  infeasibility (Gen-1A, mu = 0.12) in 0.24 ms.
                </p>

                <LiveGeneralizationHeatmapUI />
                <LiveLatencyHeatmapUI />
              </section>

              {/* Sim-to-Real Protocol */}
              <section
                id="benchtop"
                className="scroll-mt-28 flex flex-col gap-4"
              >
                <h2 className="group font-sans text-[19px] font-normal text-[#FFFFFF]">
                  <span className="horos-heatmap-hover-text transition-colors duration-300">
                    Limitations &amp; Independent Physical Bench Protocol
                  </span>
                </h2>
                <p className="font-sans text-[13.5px] leading-[1.68] text-[#888]">
                  All numerical trials run in Isaac Lab v2.3 / PhysX 5 with
                  TacSL optical tactile modeling. Physical validation uses an
                  ATI Mini40 6-axis F/T load cell (1000 Hz NI DAQ), GelSlim 3.0
                  / DIGIT tactile sensors (100 Hz), KD Scientific syringe pump,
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
                  <pre className="font-mono text-[10.5px] leading-[1.6] text-[#d6d6ce] overflow-x-auto">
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
                        <span>HOROS Research Team</span>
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
                <div className="flex flex-col gap-2.5 pt-2">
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
          <div className="mt-20 pt-10 border-t border-white/10">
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
