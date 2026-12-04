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
  { id: "regimes", label: "Operational Regimes", indent: false },
  { id: "benchmarks", label: "Benchmark Matrix", indent: false },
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

const REGIME_D_TABLE = [
  {
    controller: "HOROS PROBE-1 (Proposed)",
    drop: "0.0%",
    crush: "0.0%",
    steps: "50.0 / 50",
    p50: "0.1927 ms",
    highlight: true,
  },
  {
    controller: "B1: Fixed Force (4.0 N)",
    drop: "100.0%",
    crush: "0.0%",
    steps: "30.0 / 50",
    p50: "0.0007 ms",
    highlight: false,
  },
  {
    controller: "B2: Reactive Squeeze Reflex",
    drop: "100.0%",
    crush: "0.0%",
    steps: "30.0 / 50",
    p50: "0.0082 ms",
    highlight: false,
  },
  {
    controller: "B3: Unconstrained Flow Policy",
    drop: "100.0%",
    crush: "0.0%",
    steps: "30.0 / 50",
    p50: "0.0028 ms",
    highlight: false,
  },
  {
    controller: "B4: Deterministic CE-MPC",
    drop: "100.0%",
    crush: "0.0%",
    steps: "30.0 / 50",
    p50: "0.0114 ms",
    highlight: false,
  },
];

const ABLATION_TABLE = [
  {
    variant: "Variant 0: Full Proposed System",
    drop: "0.0%",
    crush: "0.0%",
    steps: "50.0 / 50",
    pVal: "Ref Baseline",
  },
  {
    variant: "Ablation 1: No Tactile Shear",
    drop: "1.0%",
    crush: "0.0%",
    steps: "49.88 / 50",
    pVal: "p = 0.317 (ns)",
  },
  {
    variant: "Ablation 2: No Proprioception",
    drop: "0.0%",
    crush: "100.0%",
    steps: "42.14 / 50",
    pVal: "p = 4.59e-22 (***)",
  },
  {
    variant: "Ablation 3: No Adaptive Conformal",
    drop: "0.0%",
    crush: "0.0%",
    steps: "50.0 / 50",
    pVal: "p = 1.000 (ns)",
  },
  {
    variant: "Ablation 4: No Uncertainty Margins",
    drop: "0.0%",
    crush: "0.0%",
    steps: "50.0 / 50",
    pVal: "p = 1.000 (ns)",
  },
  {
    variant: "Ablation 5: No Predictive CBF",
    drop: "0.0%",
    crush: "100.0%",
    steps: "48.00 / 50",
    pVal: "p = 1.52e-23 (***)",
  },
  {
    variant: "Ablation 6: No Action Contact Dyn",
    drop: "0.0%",
    crush: "0.0%",
    steps: "50.0 / 50",
    pVal: "p = 1.000 (ns)",
  },
  {
    variant: "Ablation 7: No Object Wrench Bal",
    drop: "0.0%",
    crush: "0.0%",
    steps: "50.0 / 50",
    pVal: "p = 1.000 (ns)",
  },
];

const STRESS_TABLE = [
  {
    condition: "Gen-1A: Extreme Low Friction",
    perturbation: "mu = 0.12 (Teflon on ice, 76% drop)",
    drop: "100.0%",
    steps: "0.0 / 50",
    maxLat: "0.46 ms",
  },
  {
    condition: "Gen-1B: Extreme High Friction",
    perturbation: "mu = 1.30 (High-tack elastomer)",
    drop: "0.0%",
    steps: "50.0 / 50",
    maxLat: "7.56 ms",
  },
  {
    condition: "Gen-2: Heavy Liquid Influx",
    perturbation: "m_0 = 0.80 kg + 0.40 kg/s (1.0 kg)",
    drop: "99.0%",
    steps: "48.0 / 50",
    maxLat: "9.82 ms",
  },
  {
    condition: "Gen-3: Severe Eccentric CoM",
    perturbation: "CoM offset = 8.0 cm slosh torque",
    drop: "91.0%",
    steps: "48.9 / 50",
    maxLat: "9.89 ms",
  },
  {
    condition: "Gen-4: Lateral Impulse",
    perturbation: "+/- 6.0 N shock strike at step 20",
    drop: "2.0%",
    steps: "50.0 / 50",
    maxLat: "9.43 ms",
  },
  {
    condition: "Gen-5: Sensor Delay Jitter",
    perturbation: "10 ms transport lag (1 full step)",
    drop: "0.0%",
    steps: "50.0 / 50",
    maxLat: "6.64 ms",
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

/** 1. Hero Real-Time Tactile & Friction-Cone Heatmap Field */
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
      const rows = 20;
      for (let r = 0; r < rows; r++) {
        ctx.beginPath();
        const baseY = (r / (rows - 1)) * h;
        const cIdx = Math.floor((r / rows) * (palette.length - 1));
        const [cr, cg, cb] = palette[cIdx];
        ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, 0.55)`;
        ctx.lineWidth = 1.2 * dpr;

        for (let c = 0; c <= cols; c++) {
          const nx = c / cols;
          const x = nx * w;
          const wave =
            Math.sin(nx * 8 + t + r * 0.35) * 16 * dpr +
            Math.cos(nx * 14 - t * 1.3 + r * 0.2) * 8 * dpr;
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
    <div className="relative aspect-[16/9] w-full overflow-hidden border border-white/10 bg-[#09090b] mt-2">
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
        <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/75 mb-2">
          LIVE TACTILE &amp; FRICTION CONE FIELD
        </span>
        <div className="font-mono text-2xl sm:text-4xl tracking-[0.16em] uppercase text-[#FFFFFF]">
          PROBE-1-001
        </div>
      </div>
      <div className="absolute bottom-0 inset-x-0 h-[2px] horos-heatmap-line opacity-90" />
    </div>
  );
}

/** 2. Live Animated Regime D Normal Force Ramp Chart */
function LiveRegimeDHeatmapChart() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let phase = 0;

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

      const padL = 42 * dpr;
      const padR = 16 * dpr;
      const padT = 18 * dpr;
      const padB = 26 * dpr;
      const plotW = w - padL - padR;
      const plotH = h - padT - padB;

      ctx.strokeStyle = "rgba(255,255,255,0.08)";
      ctx.lineWidth = 1 * dpr;
      for (let g = 0; g <= 4; g++) {
        const gy = padT + (plotH * g) / 4;
        ctx.beginPath();
        ctx.moveTo(padL, gy);
        ctx.lineTo(w - padR, gy);
        ctx.stroke();
      }

      const x27 = padL + (27 / 50) * plotW;
      const x30 = padL + (30 / 50) * plotW;
      ctx.strokeStyle = "rgba(250, 204, 21, 0.45)";
      ctx.setLineDash([4 * dpr, 4 * dpr]);
      ctx.beginPath();
      ctx.moveTo(x27, padT);
      ctx.lineTo(x27, padT + plotH);
      ctx.stroke();

      ctx.strokeStyle = "rgba(244, 63, 94, 0.55)";
      ctx.beginPath();
      ctx.moveTo(x30, padT);
      ctx.lineTo(x30, padT + plotH);
      ctx.stroke();
      ctx.setLineDash([]);

      const grad = ctx.createLinearGradient(padL, 0, w - padR, 0);
      const shift = (phase % 100) / 100;
      grad.addColorStop(0, "#3b82f6");
      grad.addColorStop(Math.min(0.95, 0.25 + shift * 0.2), "#2dd4bf");
      grad.addColorStop(Math.min(0.98, 0.55 + shift * 0.15), "#facc15");
      grad.addColorStop(1, "#f43f5e");

      const activeSteps = Math.max(2, Math.floor((phase * 0.45) % 58));

      ctx.strokeStyle = "rgba(255,255,255,0.32)";
      ctx.lineWidth = 1.4 * dpr;
      ctx.beginPath();
      for (let s = 0; s <= Math.min(30, activeSteps); s++) {
        const px = padL + (s / 50) * plotW;
        const py = padT + plotH - (4.0 / 18) * plotH;
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      if (activeSteps > 30) {
        ctx.lineTo(padL + (31 / 50) * plotW, padT + plotH - 2 * dpr);
      }
      ctx.stroke();

      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.5 * dpr;
      ctx.beginPath();
      for (let s = 0; s <= Math.min(50, activeSteps); s++) {
        const px = padL + (s / 50) * plotW;
        let fn = 4.0;
        if (s >= 27 && s <= 30) {
          fn = 4.0 + ((s - 27) / 3) * 2.64;
        } else if (s > 30) {
          fn = 6.64 + ((s - 30) / 20) * 0.85 + Math.sin(s * 0.6) * 0.12;
        }
        const py = padT + plotH - (fn / 18) * plotH;
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      ctx.font = `${Math.round(9 * dpr)}px monospace`;
      ctx.fillStyle = "rgba(255,255,255,0.55)";
      ctx.fillText("18N", 4 * dpr, padT + 8 * dpr);
      ctx.fillText("9N", 8 * dpr, padT + plotH / 2 + 3 * dpr);
      ctx.fillText("0N", 8 * dpr, padT + plotH);
      ctx.fillText("STEP 27 ALERT", x27 - 34 * dpr, padT + 10 * dpr);
      ctx.fillText("STEP 30 COLLAPSE", x30 + 4 * dpr, padT + 22 * dpr);
      ctx.fillText("HOROS PROBE-1 (6.64 N)", padL + 6 * dpr, h - 6 * dpr);

      phase += 0.45;
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-48 block"
      aria-label="Live Regime D normal force modulation heatmap curve"
    />
  );
}

/** 3. Live Animated ACI Friction Uncertainty Band Chart */
function LiveAciCoverageChart() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let phase = 0;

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
      const padL = 38 * dpr;
      const padR = 16 * dpr;
      const padT = 16 * dpr;
      const padB = 24 * dpr;
      const plotW = w - padL - padR;
      const plotH = h - padT - padB;

      const grad = ctx.createLinearGradient(padL, 0, w - padR, 0);
      grad.addColorStop(0, "rgba(59,130,246,0.28)");
      grad.addColorStop(0.5, "rgba(45,212,191,0.28)");
      grad.addColorStop(0.8, "rgba(250,204,21,0.32)");
      grad.addColorStop(1, "rgba(244,63,94,0.28)");

      const limit = Math.max(4, Math.floor((phase * 0.5) % 58));

      // Shaded ACI interval [mu_cal, mu_max]
      ctx.fillStyle = grad;
      ctx.beginPath();
      for (let s = 0; s <= Math.min(50, limit); s++) {
        const px = padL + (s / 50) * plotW;
        const muTrue = s < 30 ? 0.6 : 0.24;
        const muMax = Math.min(0.8, muTrue + 0.08);
        const py = padT + plotH - (muMax / 0.8) * plotH;
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      for (let s = Math.min(50, limit); s >= 0; s--) {
        const px = padL + (s / 50) * plotW;
        const muTrue = s < 30 ? 0.6 : 0.24;
        const muCal = Math.max(0.05, muTrue - 0.06);
        const py = padT + plotH - (muCal / 0.8) * plotH;
        ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();

      // True mu curve
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 1.8 * dpr;
      ctx.beginPath();
      for (let s = 0; s <= Math.min(50, limit); s++) {
        const px = padL + (s / 50) * plotW;
        const muTrue = s < 30 ? 0.6 : 0.24;
        const py = padT + plotH - (muTrue / 0.8) * plotH;
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      ctx.font = `${Math.round(9 * dpr)}px monospace`;
      ctx.fillStyle = "rgba(255,255,255,0.6)";
      ctx.fillText("mu=0.8", 4 * dpr, padT + 8 * dpr);
      ctx.fillText("mu=0.24", 4 * dpr, padT + plotH * 0.72);
      ctx.fillText("ACI COVERAGE: 96.10% [95.82%, 96.40%]", padL + 6 * dpr, h - 6 * dpr);

      phase += 0.45;
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-44 block"
      aria-label="Live ACI friction interval coverage chart"
    />
  );
}

/** 4. Live Animated 100 Hz QP Solver Latency Heatmap */
function LiveLatencyHeatmapChart() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let tick = 0;
    const samples = Array.from({ length: 48 }, (_, i) =>
      i % 13 === 0 ? 1.8 + (i % 5) * 0.7 : 0.19 + Math.sin(i) * 0.08,
    );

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
      const padL = 40 * dpr;
      const padR = 12 * dpr;
      const padT = 16 * dpr;
      const padB = 22 * dpr;
      const plotW = w - padL - padR;
      const plotH = h - padT - padB;

      // 10.0 ms watchdog deadline
      ctx.strokeStyle = "rgba(244,63,94,0.65)";
      ctx.setLineDash([4 * dpr, 4 * dpr]);
      ctx.beginPath();
      ctx.moveTo(padL, padT + 4 * dpr);
      ctx.lineTo(w - padR, padT + 4 * dpr);
      ctx.stroke();
      ctx.setLineDash([]);

      const barW = plotW / samples.length - 2 * dpr;
      const grad = ctx.createLinearGradient(0, padT + plotH, 0, padT);
      grad.addColorStop(0, "#3b82f6");
      grad.addColorStop(0.4, "#2dd4bf");
      grad.addColorStop(0.75, "#facc15");
      grad.addColorStop(1, "#f43f5e");

      samples.forEach((val, idx) => {
        const anim =
          val + Math.abs(Math.sin(tick * 0.05 + idx * 0.4)) * (idx % 7 === 0 ? 1.4 : 0.12);
        const clamped = Math.min(9.6, anim);
        const bh = Math.max(3 * dpr, (clamped / 10.0) * plotH);
        const x = padL + idx * (plotW / samples.length);
        const y = padT + plotH - bh;
        ctx.fillStyle = grad;
        ctx.fillRect(x, y, Math.max(2 * dpr, barW), bh);
      });

      ctx.font = `${Math.round(9 * dpr)}px monospace`;
      ctx.fillStyle = "rgba(244,63,94,0.85)";
      ctx.fillText("10.0 MS WATCHDOG (100 HZ)", padL + 4 * dpr, padT + 14 * dpr);
      ctx.fillStyle = "rgba(255,255,255,0.6)";
      ctx.fillText("P50: 0.193 MS · MAX: 9.603 MS", padL + 4 * dpr, h - 6 * dpr);

      tick += 1;
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-40 block"
      aria-label="Live 100 Hz QP solver latency heatmap"
    />
  );
}

export default function Probe1ResearchPage() {
  const [activeToc, setActiveToc] = useState("abstract");
  const [chartTab, setChartTab] = useState<"regimes" | "ablations" | "ood">(
    "regimes",
  );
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

  const interactiveBars =
    chartTab === "regimes"
      ? [
          { label: "HOROS PROBE-1 (Regime D Survival)", pct: 100, val: "100.0%" },
          { label: "B1: Fixed Force (Regime D)", pct: 0, val: "0.0%" },
          { label: "B2: Reactive Squeeze (Regime D)", pct: 0, val: "0.0%" },
          { label: "B3: Unconstrained Flow (Regime D)", pct: 0, val: "0.0%" },
          { label: "B4: Deterministic MPC (Regime D)", pct: 0, val: "0.0%" },
        ]
      : chartTab === "ablations"
        ? [
            { label: "Variant 0: Full PROBE-1 (Safe)", pct: 100, val: "0% Fail" },
            { label: "Ablation 1: No Tactile Shear", pct: 99, val: "1% Drop" },
            { label: "Ablation 2: No Proprioception", pct: 0, val: "100% Crush" },
            { label: "Ablation 5: No Predictive CBF", pct: 0, val: "100% Crush" },
          ]
        : [
            { label: "Gen-1B: Extreme High Friction (mu=1.30)", pct: 100, val: "100.0%" },
            { label: "Gen-5: 10ms Sensor Delay Jitter", pct: 100, val: "100.0%" },
            { label: "Gen-4: +/- 6.0 N Lateral Impulse", pct: 98, val: "98.0%" },
            { label: "Gen-3: 8.0 cm Eccentric CoM Slosh", pct: 9, val: "9.0%" },
            { label: "Gen-2: 1.0 kg Heavy Liquid Influx", pct: 1, val: "1.0%" },
          ];

  return (
    <div className="horos-landing-root min-h-screen bg-[#151515] text-[#FFFFFF] font-sans">
      <LandingNavbar dark={true} />

      <main className="pt-[112px] pb-20">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:pl-[220px]">
            <div className="max-w-[700px] flex flex-col gap-5">
              <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68]">
                <Link href="/research" className="hover:text-[#FFFFFF]">
                  RESEARCH
                </Link>{" "}
                / <span className="text-[#FFFFFF]">PROBE-1</span>
              </div>

              <h1 className="group font-sans text-2xl sm:text-3xl lg:text-[38px] font-normal tracking-[-0.025em] leading-[1.15] text-[#FFFFFF]">
                <span className="horos-heatmap-hover-text transition-colors duration-300">
                  Predictive Tactile Control Barrier Functions with Adaptive
                  Conformal Uncertainty Calibration for Nonstationary
                  Multi-Fingered Manipulation
                </span>
              </h1>

              <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] tracking-[0.06em] uppercase text-[#888]">
                <div className="flex items-center gap-3">
                  <span>OCT 2026</span>
                  <span>·</span>
                  <a
                    href="https://x.com/Sunilkumarchav9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#FFFFFF] hover:underline"
                  >
                    <span>Sunil Kumar Chawhan</span>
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

              {/* Live Animated Heatmap Hero Visual */}
              <LiveProbeHeroHeatmap />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-10 mt-14 items-start">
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

            <article className="max-w-[700px] flex flex-col gap-14">
              {/* Abstract */}
              <section id="abstract" className="scroll-mt-28 flex flex-col gap-6">
                <p className="font-sans text-[15px] leading-[1.7] text-[#d6d6ce]">
                  Safe robotic manipulation of fragile, dynamic objects fails in
                  vision-only VLA policies due to tactile blindness and slow
                  control rates (5–10 Hz), while reactive grip reflexes act only
                  after macroscopic slip begins.{" "}
                  <strong className="text-[#FFFFFF] font-medium">
                    HOROS PROBE-1
                  </strong>{" "}
                  resolves this trilemma by pairing linearized Hunt-Crossley
                  action sensitivity, an 8-sided polyhedral discrete-time
                  predictive Control Barrier Function (p-CBF), and Adaptive
                  Conformal Inference (ACI) inside a 100 Hz convex QP safety
                  filter.
                </p>

                <div className="border border-white/10 bg-[#0b0b0b] p-5 flex flex-col gap-5">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.06em]">
                    <span className="text-[#FFFFFF]">
                      3,400-TRIAL ISAAC LAB + PHYSX 5 EVALUATION
                    </span>
                    <span className="text-[#6f6f68]">N = 100 / CELL</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                    <div>
                      <div className="font-mono text-2xl text-[#FFFFFF]">
                        0.0%
                      </div>
                      <div className="font-mono text-[10px] uppercase text-[#888] mt-1">
                        Regime D Drop &amp; Crush
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-2xl text-[#FFFFFF]">
                        0.193 ms
                      </div>
                      <div className="font-mono text-[10px] uppercase text-[#888] mt-1">
                        Median QP Solve
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-2xl text-[#FFFFFF]">
                        96.10%
                      </div>
                      <div className="font-mono text-[10px] uppercase text-[#888] mt-1">
                        ACI Coverage (Regime D)
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-2xl text-[#FFFFFF]">
                        7.61%
                      </div>
                      <div className="font-mono text-[10px] uppercase text-[#888] mt-1">
                        P_8 Cone Bound
                      </div>
                    </div>
                  </div>
                  <div className="h-[2px] w-full horos-heatmap-line opacity-80" />
                </div>

                <div className="border border-white/10 bg-[#0b0b0b] p-5 flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.06em]">
                    <span className="text-[#FFFFFF]">
                      LIVE REGIME D TRAJECTORY · PROACTIVE FORCE RAMP (4.0 N → 6.64 N)
                    </span>
                    <span className="text-[#6f6f68]">
                      30 MS PRE-COLLAPSE LEAD TIME
                    </span>
                  </div>
                  <LiveRegimeDHeatmapChart />
                </div>

                <div className="border border-white/10 bg-[#0b0b0b] px-4 py-3 flex items-center justify-between gap-3">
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

              {/* Architecture & Live Flow UI */}
              <section
                id="architecture"
                className="scroll-mt-28 flex flex-col gap-6"
              >
                <h2 className="group font-sans text-[22px] font-normal text-[#FFFFFF]">
                  <span className="horos-heatmap-hover-text transition-colors duration-300">
                    System Architecture &amp; Linearized Hunt-Crossley p-CBF
                  </span>
                </h2>
                <p className="font-sans text-[15px] leading-[1.7] text-[#888]">
                  Commanded finger joint accelerations{" "}
                  <code className="font-mono text-[#FFFFFF]">u_k = ddot_q</code>{" "}
                  map directly to next-step contact forces via the elastomeric
                  sensitivity tensor{" "}
                  <code className="font-mono text-[#FFFFFF]">
                    f_c(k+1) = Lambda_i(q_k) u_k + f_bias
                  </code>
                  . Anti-slip safety is enforced over an 8-sided polyhedral
                  inner cone{" "}
                  <code className="font-mono text-[#FFFFFF]">P_8</code> (with
                  analytical bound{" "}
                  <code className="font-mono text-[#FFFFFF]">
                    1 - cos(pi/8) = 7.61%
                  </code>
                  ), while the{" "}
                  <code className="font-mono text-[#FFFFFF]">6 x 3M</code> grasp
                  matrix <code className="font-mono text-[#FFFFFF]">G</code>{" "}
                  restricts internal squeeze forces to the nullspace{" "}
                  <code className="font-mono text-[#FFFFFF]">N(G)</code>.
                </p>

                {/* Live UI Architecture Pipeline */}
                <div className="border border-white/10 bg-[#0b0b0b] p-5 flex flex-col gap-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#6f6f68]">
                    100 HZ PREDICTIVE CONTACT SAFETY PIPELINE
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 font-mono text-[10px]">
                    {[
                      {
                        step: "01 SENSING",
                        title: "TacSL + Encoders",
                        desc: "Poisson flow field, q, dq & effort at 100 Hz",
                      },
                      {
                        step: "02 CALIBRATION",
                        title: "Estimator + ACI",
                        desc: "Dynamic [mu_cal, mu_max] with 96.1% coverage",
                      },
                      {
                        step: "03 QP FILTER",
                        title: "p-CBF + Nullspace",
                        desc: "P_8 anti-slip, F_max anti-crush & G f_c = w_req",
                      },
                      {
                        step: "04 WATCHDOG",
                        title: "4-State Fallback",
                        desc: "0.193 ms P50 solve; -K_d dq fallback > 10 ms",
                      },
                    ].map((node) => (
                      <div
                        key={node.step}
                        className="border border-white/10 bg-[#121212] p-3 flex flex-col gap-2"
                      >
                        <span className="text-[#6f6f68]">{node.step}</span>
                        <span className="text-[#FFFFFF] text-[11px]">
                          {node.title}
                        </span>
                        <span className="text-[#888] font-sans text-[11px] leading-relaxed">
                          {node.desc}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="h-[2px] w-full horos-heatmap-line opacity-75" />
                </div>

                {/* 4-State Safety Filter UI */}
                <div
                  id="safety-filter"
                  className="scroll-mt-28 border border-white/10 bg-[#0b0b0b] p-5 flex flex-col gap-3"
                >
                  <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#6f6f68]">
                    FOUR-STATE DETERMINISTIC WATCHDOG MACHINE
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-[10px]">
                    <div className="border border-white/15 bg-[#121212] p-3">
                      <div className="text-[#FFFFFF]">NOMINAL_SAFE</div>
                      <div className="text-[#888] mt-1">
                        Solve &lt;= 10.0 ms &amp; max slack &lt;= 1e-2 N
                      </div>
                    </div>
                    <div className="border border-white/15 bg-[#121212] p-3">
                      <div className="text-[#FFFFFF]">EMERGENCY_RELAXED</div>
                      <div className="text-[#888] mt-1">
                        Slack &gt; 1e-2 N; trips to CRITICAL_FAIL after 5 steps
                      </div>
                    </div>
                    <div className="border border-white/15 bg-[#121212] p-3">
                      <div className="text-[#FFFFFF]">TIMEOUT</div>
                      <div className="text-[#888] mt-1">
                        QP &gt; 10.0 ms deadline → immediate fallback
                      </div>
                    </div>
                    <div className="border border-white/15 bg-[#121212] p-3">
                      <div className="text-[#FFFFFF]">CRITICAL_FAIL</div>
                      <div className="text-[#888] mt-1">
                        Passive damping u_safe = -5.0 dq within 50 us
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Estimation & Live ACI Chart */}
              <section
                id="estimation"
                className="scroll-mt-28 flex flex-col gap-6"
              >
                <h2 className="group font-sans text-[22px] font-normal text-[#FFFFFF]">
                  <span className="horos-heatmap-hover-text transition-colors duration-300">
                    Contact-State Estimation &amp; Adaptive Conformal Inference
                  </span>
                </h2>
                <p className="font-sans text-[15px] leading-[1.7] text-[#888]">
                  In EXP-001 and EXP-002, multi-contact recursive estimation
                  achieves sub-gram mass tracking (6.3 g RMSE), sub-millimeter
                  center-of-mass tracking (1.53 mm RMSE), and force estimation
                  under 0.05 N, while ACI preserves 95.58%–96.10% empirical
                  coverage across nonstationary friction collapses.
                </p>

                <div className="border border-white/10 bg-[#0b0b0b] p-5 flex flex-col gap-3">
                  <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#FFFFFF]">
                    LIVE ADAPTIVE CONFORMAL FRICTION INTERVAL [mu_cal, mu_max]
                  </div>
                  <LiveAciCoverageChart />
                </div>

                <div className="border border-white/10 bg-[#0b0b0b] overflow-x-auto">
                  <table className="w-full text-left border-collapse font-mono text-[11px]">
                    <thead>
                      <tr className="border-b border-white/10 text-[#6f6f68] uppercase text-[10px]">
                        <th className="py-3 px-4">Parameter</th>
                        <th className="py-3 px-3">Mean Err</th>
                        <th className="py-3 px-3">Median Err</th>
                        <th className="py-3 px-3">95% Bootstrap CI</th>
                        <th className="py-3 px-4">RMSE</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {ESTIMATION_TABLE.map((row) => (
                        <tr key={row.param}>
                          <td className="py-2.5 px-4 text-[#FFFFFF]">
                            {row.param}
                          </td>
                          <td className="py-2.5 px-3 text-[#d6d6ce]">
                            {row.mean}
                          </td>
                          <td className="py-2.5 px-3 text-[#d6d6ce]">
                            {row.median}
                          </td>
                          <td className="py-2.5 px-3 text-[#888]">{row.ci}</td>
                          <td className="py-2.5 px-4 text-[#FFFFFF]">
                            {row.rmse}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Operational Regimes & Interactive Heatmap Comparison */}
              <section id="regimes" className="scroll-mt-28 flex flex-col gap-6">
                <h2 className="group font-sans text-[22px] font-normal text-[#FFFFFF]">
                  <span className="horos-heatmap-hover-text transition-colors duration-300">
                    Four Operational Regimes &amp; Heatmap Comparison
                  </span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans text-[12px]">
                  <div className="border border-white/10 bg-[#0b0b0b] p-4">
                    <div className="font-mono text-[10px] uppercase text-[#FFFFFF] mb-1">
                      REGIME A · STEP FRICTION COLLAPSE
                    </div>
                    <p className="text-[#888] leading-relaxed">
                      Constant 0.40 kg mass; 50% friction collapse (mu 0.60 →
                      0.30) at step 30.
                    </p>
                  </div>
                  <div className="border border-white/10 bg-[#0b0b0b] p-4">
                    <div className="font-mono text-[10px] uppercase text-[#FFFFFF] mb-1">
                      REGIME B · DYNAMIC LIQUID INFLUX
                    </div>
                    <p className="text-[#888] leading-relaxed">
                      Continuous +0.25 kg/s fluid pour increasing vessel mass
                      0.40 kg → 0.525 kg.
                    </p>
                  </div>
                  <div className="border border-white/10 bg-[#0b0b0b] p-4">
                    <div className="font-mono text-[10px] uppercase text-[#FFFFFF] mb-1">
                      REGIME C · CENTER-OF-MASS SLOSHING
                    </div>
                    <p className="text-[#888] leading-relaxed">
                      Sinusoidal 2.5 Hz CoM migration (+/- 3.0 cm) inducing
                      rotational torque.
                    </p>
                  </div>
                  <div className="border border-white/10 bg-[#0b0b0b] p-4">
                    <div className="font-mono text-[10px] uppercase text-[#FFFFFF] mb-1">
                      REGIME D · COUPLED NONSTATIONARY
                    </div>
                    <p className="text-[#888] leading-relaxed">
                      Fluid influx + CoM slosh + 60% abrupt friction collapse
                      (mu 0.60 → 0.24).
                    </p>
                  </div>
                </div>

                <div className="border border-white/10 bg-[#0b0b0b] p-5 flex flex-col gap-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#FFFFFF]">
                      INTERACTIVE SURVIVAL &amp; SAFETY HEATMAP
                    </span>
                    <div className="flex items-center gap-1 font-mono text-[10px] uppercase">
                      {(
                        [
                          { id: "regimes", label: "Regime D" },
                          { id: "ablations", label: "Ablations" },
                          { id: "ood", label: "OOD Stress" },
                        ] as const
                      ).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setChartTab(tab.id)}
                          className={`px-2.5 py-1 transition-colors cursor-pointer ${
                            chartTab === tab.id
                              ? "bg-[#FFFFFF] text-[#151515]"
                              : "bg-[#151515] text-[#888] hover:text-[#FFFFFF]"
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    {interactiveBars.map((bar) => (
                      <div key={bar.label} className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between font-mono text-[10px]">
                          <span className="text-[#d6d6ce]">{bar.label}</span>
                          <span className="text-[#FFFFFF]">{bar.val}</span>
                        </div>
                        <div className="h-2.5 w-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full horos-heatmap-line transition-all duration-500"
                            style={{ width: `${Math.max(2, bar.pct)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Quantitative Benchmarks */}
              <section
                id="benchmarks"
                className="scroll-mt-28 flex flex-col gap-6"
              >
                <h2 className="group font-sans text-[22px] font-normal text-[#FFFFFF]">
                  <span className="horos-heatmap-hover-text transition-colors duration-300">
                    Controller Comparison &amp; Statistical Significance
                  </span>
                </h2>
                <p className="font-sans text-[15px] leading-[1.7] text-[#888]">
                  In Regime D (N = 100 trials per controller), HOROS achieves{" "}
                  <strong className="text-[#FFFFFF] font-medium">
                    0.0% drop rate and 0.0% crush rate
                  </strong>{" "}
                  (50.0 / 50 survival steps), whereas every baseline fails 100%
                  at step 30 (McNemar chi2 = 98.01, Wilcoxon p = 1.52e-23,
                  Cliff&apos;s delta = +1.00).
                </p>

                <div className="border border-white/10 bg-[#0b0b0b] overflow-x-auto">
                  <table className="w-full text-left border-collapse font-mono text-[11px]">
                    <thead>
                      <tr className="border-b border-white/10 text-[#6f6f68] uppercase text-[10px]">
                        <th className="py-3 px-4">Regime D Controller</th>
                        <th className="py-3 px-3">Drop Rate</th>
                        <th className="py-3 px-3">Crush</th>
                        <th className="py-3 px-3">Mean Steps</th>
                        <th className="py-3 px-4">P50 Latency</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {REGIME_D_TABLE.map((row) => (
                        <tr
                          key={row.controller}
                          className={row.highlight ? "bg-white/[0.04]" : ""}
                        >
                          <td className="py-2.5 px-4 text-[#FFFFFF]">
                            {row.controller}
                          </td>
                          <td className="py-2.5 px-3 text-[#d6d6ce]">
                            {row.drop}
                          </td>
                          <td className="py-2.5 px-3 text-[#d6d6ce]">
                            {row.crush}
                          </td>
                          <td className="py-2.5 px-3 text-[#d6d6ce]">
                            {row.steps}
                          </td>
                          <td className="py-2.5 px-4 text-[#888]">{row.p50}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 7-Component Ablations */}
              <section
                id="ablations"
                className="scroll-mt-28 flex flex-col gap-6"
              >
                <h2 className="group font-sans text-[22px] font-normal text-[#FFFFFF]">
                  <span className="horos-heatmap-hover-text transition-colors duration-300">
                    7-Component Ablation Study: Anti-Slip vs. Anti-Crush
                  </span>
                </h2>
                <p className="font-sans text-[15px] leading-[1.7] text-[#888]">
                  Removing proprioceptive joint velocity feedback (Ablation 2)
                  or the two-sided predictive CBF (Ablation 5) causes{" "}
                  <strong className="text-[#FFFFFF] font-medium">
                    100.0% object crush rate
                  </strong>{" "}
                  (F_N &gt; 18.0 N), proving slip prevention and fragile object
                  preservation are distinct, competing constraints.
                </p>

                <div className="border border-white/10 bg-[#0b0b0b] overflow-x-auto">
                  <table className="w-full text-left border-collapse font-mono text-[11px]">
                    <thead>
                      <tr className="border-b border-white/10 text-[#6f6f68] uppercase text-[10px]">
                        <th className="py-3 px-4">Variant</th>
                        <th className="py-3 px-3">Drop</th>
                        <th className="py-3 px-3">Crush</th>
                        <th className="py-3 px-3">Steps</th>
                        <th className="py-3 px-4">Wilcoxon p</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {ABLATION_TABLE.map((row) => (
                        <tr key={row.variant}>
                          <td className="py-2.5 px-4 text-[#FFFFFF]">
                            {row.variant}
                          </td>
                          <td className="py-2.5 px-3 text-[#d6d6ce]">
                            {row.drop}
                          </td>
                          <td className="py-2.5 px-3 text-[#d6d6ce]">
                            {row.crush}
                          </td>
                          <td className="py-2.5 px-3 text-[#d6d6ce]">
                            {row.steps}
                          </td>
                          <td className="py-2.5 px-4 text-[#888]">
                            {row.pVal}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* OOD Stress Tests & Live Latency Chart */}
              <section
                id="stress-tests"
                className="scroll-mt-28 flex flex-col gap-6"
              >
                <h2 className="group font-sans text-[22px] font-normal text-[#FFFFFF]">
                  <span className="horos-heatmap-hover-text transition-colors duration-300">
                    Out-of-Distribution Stress Tests &amp; 100 Hz Latency
                  </span>
                </h2>
                <p className="font-sans text-[15px] leading-[1.7] text-[#888]">
                  Across six OOD stress conditions, HOROS survives 98.0% of
                  violent +/- 6.0 N lateral shock impacts (Gen-4), 100.0% of 10
                  ms sensor delay jitter (Gen-5), and smoothly detects physical
                  infeasibility (Gen-1A, mu = 0.12) within 0.24 ms without
                  actuator runaway.
                </p>

                <div className="border border-white/10 bg-[#0b0b0b] p-5 flex flex-col gap-3">
                  <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#FFFFFF]">
                    LIVE 100 HZ EMBEDDED OSQP SOLVE LATENCY HEATMAP
                  </div>
                  <LiveLatencyHeatmapChart />
                </div>

                <div className="border border-white/10 bg-[#0b0b0b] overflow-x-auto">
                  <table className="w-full text-left border-collapse font-mono text-[11px]">
                    <thead>
                      <tr className="border-b border-white/10 text-[#6f6f68] uppercase text-[10px]">
                        <th className="py-3 px-4">Stress Condition</th>
                        <th className="py-3 px-3">Perturbation</th>
                        <th className="py-3 px-3">Drop</th>
                        <th className="py-3 px-3">Steps</th>
                        <th className="py-3 px-4">Max Lat</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {STRESS_TABLE.map((row) => (
                        <tr key={row.condition}>
                          <td className="py-2.5 px-4 text-[#FFFFFF]">
                            {row.condition}
                          </td>
                          <td className="py-2.5 px-3 text-[#888]">
                            {row.perturbation}
                          </td>
                          <td className="py-2.5 px-3 text-[#d6d6ce]">
                            {row.drop}
                          </td>
                          <td className="py-2.5 px-3 text-[#d6d6ce]">
                            {row.steps}
                          </td>
                          <td className="py-2.5 px-4 text-[#FFFFFF]">
                            {row.maxLat}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Sim-to-Real Protocol */}
              <section
                id="benchtop"
                className="scroll-mt-28 flex flex-col gap-5"
              >
                <h2 className="group font-sans text-[22px] font-normal text-[#FFFFFF]">
                  <span className="horos-heatmap-hover-text transition-colors duration-300">
                    Limitations &amp; Independent Physical Bench Protocol
                  </span>
                </h2>
                <p className="font-sans text-[15px] leading-[1.7] text-[#888]">
                  Numerical results above are derived from Isaac Lab v2.3 /
                  PhysX 5 with TacSL optical tactile modeling. To validate
                  physical transfer independently, we specify a modular benchtop
                  rig using an ATI Mini40 6-axis F/T load cell (1000 Hz NI DAQ),
                  GelSlim 3.0 / DIGIT tactile sensors (100 Hz), KD Scientific
                  syringe pump, and NVIDIA Jetson AGX Orin targeting{" "}
                  <code className="font-mono text-[#FFFFFF]">
                    |f_est - f_ATI| &lt;= 0.05 N RMS
                  </code>{" "}
                  and{" "}
                  <code className="font-mono text-[#FFFFFF]">
                    t_alert &gt;= 25 ms
                  </code>
                  .
                </p>
              </section>

              {/* Citation, Authors, Share & Acknowledgements */}
              <section
                id="citation"
                className="scroll-mt-28 flex flex-col gap-8 pt-4 border-t border-white/10"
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
                  <pre className="font-mono text-[11px] leading-[1.65] text-[#d6d6ce] overflow-x-auto">
                    {bibtexText}
                  </pre>
                </div>

                {/* Authors & Share Row */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-white/10 pt-6">
                  <div className="flex flex-col gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#6f6f68]">
                      AUTHORS
                    </span>
                    <div className="flex flex-wrap items-center gap-4 font-sans text-[13px] text-[#FFFFFF]">
                      <a
                        href="https://x.com/Sunilkumarchav9"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:text-white/80 transition-colors"
                      >
                        <span>Sunil Kumar Chawhan</span>
                        <XBrandIcon className="w-3 h-3 text-[#888]" />
                      </a>
                      <a
                        href="https://x.com/horoslab"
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
                <div className="flex flex-col gap-3 pt-2">
                  <span className="font-sans text-[14px] text-[#888]">
                    Acknowledgements
                  </span>
                  <p className="font-mono text-[11px] leading-[1.75] text-[#d6d6ce]">
                    We thank the open-source robotics, conformal prediction, and
                    physics simulation communities behind NVIDIA Isaac Lab,
                    PhysX 5, TacSL, and OSQP for enabling reproducible
                    real-time contact safety research. Special acknowledgement
                    to all contributors who reviewed the mathematical proofs,
                    26-test regression suite, and benchtop ATI Mini40
                    calibration protocol.
                  </p>
                </div>
              </section>
            </article>
          </div>

          {/* Related Research Programs */}
          <div className="mt-24 pt-12 border-t border-white/10">
            <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-6">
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
                  <div className="flex items-center justify-between gap-2 font-sans text-[14px] text-[#FFFFFF] group-hover:text-white/80">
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
