"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, CircleDashed } from "lucide-react";
import { LandingNavbar } from "@/components/landing/landing-navbar";
import {
  CornerNodeBox,
  HEATMAP_COLORS,
  HeatmapPixelStrip,
  PixelMatrixBackdrop,
  SplitPixelButton,
} from "@/components/editorial/heatmap-primitives";
import {
  RESEARCH_MODELS,
  STATUS_META,
  type ResearchModel,
} from "@/content/research/models-catalogue";

/** Minimal distinct technical schematic per model track (zero stock imagery). */
function ModelTechnicalSchematic({ model }: { model: ResearchModel }) {
  const c = model.accentColor;

  if (model.slug === "manifold-001") {
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto" aria-label="MANIFOLD spatial wireframe schematic">
        <defs>
          <pattern id="mf-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="360" height="190" fill="url(#mf-grid)" />
        {/* Wireframe 3D room/scene cube */}
        <polygon points="115,48 245,48 275,92 145,92" fill="none" stroke={c} strokeOpacity="0.45" strokeWidth="1" />
        <polygon points="115,48 145,92 145,148 115,112" fill="none" stroke={c} strokeOpacity="0.3" strokeWidth="1" />
        <polygon points="145,92 275,92 275,148 145,148" fill={c} fillOpacity="0.06" stroke={c} strokeWidth="1.2" />
        <line x1="245" y1="48" x2="245" y2="112" stroke={c} strokeOpacity="0.25" strokeDasharray="3 3" />
        <line x1="115" y1="112" x2="245" y2="112" stroke={c} strokeOpacity="0.25" strokeDasharray="3 3" />
        {/* Camera frustum viewpoints */}
        {[
          { x: 48, y: 122, tx: 145, ty: 110, col: HEATMAP_COLORS[0] },
          { x: 312, y: 62, tx: 225, ty: 102, col: HEATMAP_COLORS[1] },
        ].map((cam, i) => (
          <g key={i}>
            <line x1={cam.x} y1={cam.y} x2={cam.tx} y2={cam.ty - 18} stroke={cam.col} strokeOpacity="0.5" strokeDasharray="2 3" />
            <line x1={cam.x} y1={cam.y} x2={cam.tx} y2={cam.ty + 18} stroke={cam.col} strokeOpacity="0.5" strokeDasharray="2 3" />
            <rect x={cam.x - 6} y={cam.y - 6} width="12" height="12" fill={cam.col} />
          </g>
        ))}
        {/* Point cloud dots */}
        {[
          [170, 118], [185, 110], [198, 125], [214, 108], [232, 122],
          [248, 112], [192, 134], [220, 132], [206, 100], [176, 102],
        ].map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="3" height="3" fill={HEATMAP_COLORS[i % HEATMAP_COLORS.length]} />
        ))}
        <text x="16" y="22" fill="currentColor" fillOpacity="0.55" fontSize="9" fontFamily="monospace">
          SPATIAL REPRESENTATION · MULTI-VIEW FRUSTUMS
        </text>
      </svg>
    );
  }

  if (model.slug === "impulse-001") {
    const nodes = [
      { label: "PERCEIVE", sub: "RGB · Depth · Force", x: 26, col: HEATMAP_COLORS[0] },
      { label: "PLAN", sub: "Task Graph", x: 136, col: HEATMAP_COLORS[1] },
      { label: "ACT", sub: "Safety-Gated", x: 246, col: HEATMAP_COLORS[2] },
    ];
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto" aria-label="IMPULSE perception planning action schematic">
        <defs>
          <pattern id="im-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="360" height="190" fill="url(#im-grid)" />
        <line x1="114" y1="95" x2="136" y2="95" stroke={c} strokeWidth="1.5" />
        <line x1="224" y1="95" x2="246" y2="95" stroke={c} strokeWidth="1.5" />
        <path d="M 290 128 L 290 156 L 70 156 L 70 128" fill="none" stroke={c} strokeOpacity="0.55" strokeDasharray="4 4" />
        {nodes.map((n) => (
          <g key={n.label}>
            <rect x={n.x} y="64" width="88" height="62" fill="none" stroke={n.col} strokeWidth="1.2" />
            <rect x={n.x - 2} y="62" width="5" height="5" fill={n.col} />
            <rect x={n.x + 85} y="123" width="5" height="5" fill={n.col} />
            <text x={n.x + 44} y="90" textAnchor="middle" fill={n.col} fontSize="10" fontFamily="monospace" fontWeight="600">
              {n.label}
            </text>
            <text x={n.x + 44} y="108" textAnchor="middle" fill="currentColor" fillOpacity="0.65" fontSize="8" fontFamily="monospace">
              {n.sub}
            </text>
          </g>
        ))}
        <text x="180" y="172" textAnchor="middle" fill="currentColor" fillOpacity="0.55" fontSize="8.5" fontFamily="monospace">
          CLOSED-LOOP FEEDBACK &amp; REPLANNING
        </text>
        <text x="16" y="22" fill="currentColor" fillOpacity="0.55" fontSize="9" fontFamily="monospace">
          ROBOT INTELLIGENCE · MODULAR CONTROL SEPARATION
        </text>
      </svg>
    );
  }

  if (model.slug === "probe-1-001") {
    return (
      <svg viewBox="0 0 360 190" className="w-full h-auto" aria-label="PROBE-1 prediction and recovery timeline">
        <defs>
          <pattern id="pr-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="360" height="190" fill="url(#pr-grid)" />
        {/* Baseline trajectory */}
        <line x1="28" y1="126" x2="332" y2="126" stroke="currentColor" strokeOpacity="0.18" strokeDasharray="3 3" />
        {/* Nominal predicted curve */}
        <path d="M 28 118 Q 110 112 170 96 T 332 82" fill="none" stroke={HEATMAP_COLORS[2]} strokeWidth="2" />
        {/* Failure divergence curve */}
        <path d="M 170 96 Q 220 96 260 144" fill="none" stroke={HEATMAP_COLORS[5]} strokeWidth="1.5" strokeDasharray="4 3" />
        {/* Recovery branch */}
        <path d="M 192 98 Q 238 66 332 82" fill="none" stroke={HEATMAP_COLORS[1]} strokeWidth="1.8" />
        {[
          { x: 100, y: 112, label: "STATE t", col: HEATMAP_COLORS[0] },
          { x: 170, y: 96, label: "PREDICT", col: HEATMAP_COLORS[2] },
          { x: 260, y: 144, label: "RISK", col: HEATMAP_COLORS[5] },
          { x: 300, y: 78, label: "RECOVER", col: HEATMAP_COLORS[1] },
        ].map((p) => (
          <g key={p.label}>
            <rect x={p.x - 4} y={p.y - 4} width="8" height="8" fill={p.col} />
            <text x={p.x} y={p.y - 10} textAnchor="middle" fill={p.col} fontSize="8" fontFamily="monospace">
              {p.label}
            </text>
          </g>
        ))}
        <text x="16" y="22" fill="currentColor" fillOpacity="0.55" fontSize="9" fontFamily="monospace">
          HUMANOID PREDICTION · FAILURE &amp; RECOVERY TIMELINE
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 190" className="w-full h-auto" aria-label="AEROPROBE-1 airflow streamlines schematic">
      <defs>
        <pattern id="ap-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="360" height="190" fill="url(#ap-grid)" />
      {/* Streamlines */}
      {[
        { d: "M 16 56 C 95 54, 140 34, 210 48 S 290 58, 344 56", col: HEATMAP_COLORS[0] },
        { d: "M 16 74 C 95 72, 140 52, 210 66 S 290 76, 344 74", col: HEATMAP_COLORS[1] },
        { d: "M 16 96 C 95 96, 130 96, 160 88 C 210 74, 260 98, 344 96", col: HEATMAP_COLORS[5] },
        { d: "M 16 118 C 95 118, 135 128, 210 122 S 290 118, 344 118", col: HEATMAP_COLORS[6] },
        { d: "M 16 138 C 95 138, 145 144, 220 140 S 290 138, 344 138", col: HEATMAP_COLORS[0] },
      ].map((s, i) => (
        <path key={i} d={s.d} fill="none" stroke={s.col} strokeWidth="1.3" strokeOpacity="0.75" />
      ))}
      {/* Airfoil cross-section */}
      <path
        d="M 110 98 C 132 76, 198 78, 256 98 C 198 108, 136 108, 110 98 Z"
        fill={c}
        fillOpacity="0.22"
        stroke={c}
        strokeWidth="1.5"
      />
      <text x="16" y="22" fill="currentColor" fillOpacity="0.55" fontSize="9" fontFamily="monospace">
        AIRFOIL SURROGATE · FLOW &amp; SURFACE PRESSURE FIELD
      </text>
    </svg>
  );
}

export function ModelDetailView({ model }: { model: ResearchModel }) {
  const statusInfo = STATUS_META[model.status];
  const related = model.relatedModels
    .map((slug) => RESEARCH_MODELS.find((m) => m.slug === slug))
    .filter((m): m is ResearchModel => Boolean(m));

  return (
    <div className="min-h-screen bg-white dark:bg-[#0d0d0d] text-[#111111] dark:text-[#FFFFFF] font-sans">
      <LandingNavbar />

      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24">
        {/* Back link */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/models"
            className="inline-flex items-center gap-2 font-mono text-[10.5px] tracking-[0.1em] uppercase text-[#52525b] dark:text-[#8e8e86] hover:text-[#111111] dark:hover:text-[#FFFFFF] transition-colors"
          >
            <ArrowLeft size={12} />
            <span>All Models</span>
          </Link>
          <span
            className="font-mono text-[9.5px] tracking-[0.1em] uppercase px-2.5 py-1 border"
            style={{
              color: model.accentColor,
              borderColor: `${model.accentColor}66`,
            }}
          >
            Status · {statusInfo.label}
          </span>
        </div>

        {/* Hero */}
        <div className="relative border border-black/10 dark:border-white/10 bg-[#fafafa] dark:bg-[#0a0a0c] overflow-hidden mb-12">
          <PixelMatrixBackdrop tone="auto" className="opacity-65" />
          <HeatmapPixelStrip segments={48} height={4} />
          <div className="relative z-10 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.12em] uppercase">
                <span style={{ color: model.accentColor }}>{model.id}</span>
                <span className="text-[#71717a] dark:text-[#6f6f68]">·</span>
                <span className="text-[#52525b] dark:text-[#9a9a92]">{model.category}</span>
                <span className="text-[#71717a] dark:text-[#6f6f68]">·</span>
                <span className="text-[#52525b] dark:text-[#9a9a92]">{model.modelType}</span>
              </div>
              <h1 className="font-serif text-[34px] sm:text-[46px] leading-[1.08] font-normal tracking-tight text-[#111111] dark:text-[#FFFFFF]">
                {model.title}
              </h1>
              <p className="text-[15px] sm:text-[16px] leading-[1.68] text-[#3f3f46] dark:text-[#d6d6ce] max-w-[600px]">
                {model.summary}
              </p>
              <div className="mt-1 p-4 border border-black/10 dark:border-white/10 bg-white/85 dark:bg-[#121212]/90">
                <div className="font-mono text-[9.5px] tracking-[0.1em] uppercase text-[#71717a] dark:text-[#8e8e86] mb-1">
                  Central Research Question
                </div>
                <p className="font-serif text-[18px] leading-[1.4] text-[#111111] dark:text-[#FFFFFF]">
                  {model.centralQuestion}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <CornerNodeBox
                label={model.name}
                badge={statusInfo.label}
                accentColor={model.accentColor}
              >
                <div className="p-4 text-[#111111] dark:text-[#FFFFFF]">
                  <ModelTechnicalSchematic model={model} />
                </div>
              </CornerNodeBox>
            </div>
          </div>
        </div>

        {/* Status Disclosure Banner */}
        <div className="mb-12 px-5 py-4 border border-black/10 dark:border-white/10 bg-[#fafafa] dark:bg-[#111111] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="font-mono text-[10px] tracking-[0.1em] uppercase" style={{ color: model.accentColor }}>
              Current Maturity · {statusInfo.label}
            </span>
            <p className="mt-1 text-[13px] leading-[1.55] text-[#52525b] dark:text-[#a8a89f]">
              {model.statusDescription}
            </p>
          </div>
          {model.slug === "probe-1-001" && (
            <SplitPixelButton
              href="/research/probe-1"
              label="Read Research Paper"
              variant="edge-bar"
              className="shrink-0"
            />
          )}
        </div>

        {/* Overview, Objective & Problem */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          <section className="border border-black/10 dark:border-white/10 p-6 sm:p-7 bg-white dark:bg-[#101010]">
            <h2 className="font-mono text-[10px] tracking-[0.12em] uppercase mb-3" style={{ color: model.accentColor }}>
              01 · Research Objective
            </h2>
            <p className="text-[14.5px] leading-[1.7] text-[#3f3f46] dark:text-[#d6d6ce]">
              {model.objective}
            </p>
          </section>
          <section className="border border-black/10 dark:border-white/10 p-6 sm:p-7 bg-white dark:bg-[#101010]">
            <h2 className="font-mono text-[10px] tracking-[0.12em] uppercase mb-3" style={{ color: model.accentColor }}>
              02 · The Problem
            </h2>
            <p className="text-[14.5px] leading-[1.7] text-[#3f3f46] dark:text-[#d6d6ce]">
              {model.problem}
            </p>
          </section>
        </div>

        {/* Target Capabilities */}
        <section className="mb-12 border border-black/10 dark:border-white/10 p-6 sm:p-8 bg-white dark:bg-[#101010]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <h2 className="font-mono text-[10px] tracking-[0.12em] uppercase" style={{ color: model.accentColor }}>
              03 · Target Capabilities
            </h2>
            <span className="font-mono text-[9.5px] tracking-[0.08em] uppercase text-[#71717a] dark:text-[#8e8e86]">
              Development Targets Unless Otherwise Noted
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {model.capabilities.map((cap, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-4 border border-black/10 dark:border-white/10 bg-[#fafafa] dark:bg-[#0d0d0d]"
              >
                <span
                  className="font-mono text-[10px] shrink-0 mt-0.5"
                  style={{ color: model.accentColor }}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="text-[13px] leading-[1.6] text-[#27272a] dark:text-[#d6d6ce]">
                  {cap}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Inputs & Outputs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          <CornerNodeBox label="04 · Inputs" accentColor={model.accentColor}>
            <ul className="p-6 flex flex-col gap-2.5 text-[13.5px] text-[#27272a] dark:text-[#d6d6ce]">
              {model.inputs.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 shrink-0" style={{ backgroundColor: model.accentColor }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CornerNodeBox>
          <CornerNodeBox label="05 · Outputs" accentColor={HEATMAP_COLORS[6]}>
            <ul className="p-6 flex flex-col gap-2.5 text-[13.5px] text-[#27272a] dark:text-[#d6d6ce]">
              {model.outputs.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 shrink-0" style={{ backgroundColor: HEATMAP_COLORS[6] }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CornerNodeBox>
        </div>

        {/* Proposed Architecture */}
        <section className="mb-12 border border-black/10 dark:border-white/10 p-6 sm:p-8 bg-white dark:bg-[#101010]">
          <h2 className="font-mono text-[10px] tracking-[0.12em] uppercase mb-5" style={{ color: model.accentColor }}>
            06 · Proposed Technical Architecture
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {model.architecture.map((stage, idx) => (
              <div
                key={stage}
                className="px-4 py-3 border border-black/10 dark:border-white/10 bg-[#fafafa] dark:bg-[#0d0d0d] flex items-center gap-3"
              >
                <span className="font-mono text-[10px] text-[#71717a] dark:text-[#6f6f68]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-[12.5px] text-[#111111] dark:text-[#e5e5dc]">
                  {stage}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Training, Evaluation & Applications */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          <section className="border border-black/10 dark:border-white/10 p-6 bg-white dark:bg-[#101010]">
            <h2 className="font-mono text-[10px] tracking-[0.12em] uppercase mb-4" style={{ color: model.accentColor }}>
              07 · Training &amp; Data Direction
            </h2>
            <ul className="flex flex-col gap-3 text-[13px] leading-[1.58] text-[#3f3f46] dark:text-[#c7c7be]">
              {model.trainingApproach.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 w-1.5 h-1.5 shrink-0" style={{ backgroundColor: model.accentColor }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="border border-black/10 dark:border-white/10 p-6 bg-white dark:bg-[#101010]">
            <h2 className="font-mono text-[10px] tracking-[0.12em] uppercase mb-4" style={{ color: model.accentColor }}>
              08 · Evaluation Metrics
            </h2>
            <ul className="flex flex-col gap-2 text-[13px] text-[#3f3f46] dark:text-[#c7c7be]">
              {model.evaluationMetrics.map((metric) => (
                <li key={metric} className="flex items-center gap-2">
                  <span className="w-1 h-1 shrink-0 bg-[#71717a] dark:bg-[#8e8e86]" />
                  <span>{metric}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="border border-black/10 dark:border-white/10 p-6 bg-white dark:bg-[#101010]">
            <h2 className="font-mono text-[10px] tracking-[0.12em] uppercase mb-4" style={{ color: model.accentColor }}>
              09 · Target Applications
            </h2>
            <div className="flex flex-wrap gap-2">
              {model.applications.map((app) => (
                <span
                  key={app}
                  className="px-2.5 py-1 border border-black/12 dark:border-white/15 bg-[#fafafa] dark:bg-[#141414] font-mono text-[10px] text-[#27272a] dark:text-[#d6d6ce]"
                >
                  {app}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Roadmap */}
        <section className="mb-12 border border-black/10 dark:border-white/10 p-6 sm:p-8 bg-white dark:bg-[#101010]">
          <h2 className="font-mono text-[10px] tracking-[0.12em] uppercase mb-5" style={{ color: model.accentColor }}>
            10 · Research Roadmap
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {model.roadmap.map((step) => (
              <div
                key={step.stage}
                className="p-4 border border-black/10 dark:border-white/10 bg-[#fafafa] dark:bg-[#0d0d0d] flex flex-col gap-2"
                style={{
                  borderTopColor: step.state === "active" ? model.accentColor : undefined,
                  borderTopWidth: step.state === "active" ? 2 : undefined,
                }}
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.08em]">
                  <span style={{ color: step.state === "active" ? model.accentColor : "#71717a" }}>
                    {step.stage}
                  </span>
                  <span className="text-[#71717a] dark:text-[#6f6f68]">
                    {step.state === "active" ? "Active" : "Planned"}
                  </span>
                </div>
                <h3 className="font-serif text-[16px] leading-[1.3] text-[#111111] dark:text-[#FFFFFF]">
                  {step.title}
                </h3>
                <p className="text-[12px] leading-[1.55] text-[#52525b] dark:text-[#9a9a92]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Current Progress vs Planned */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          <section className="border border-black/10 dark:border-white/10 p-6 bg-white dark:bg-[#101010]">
            <h2 className="font-mono text-[10px] tracking-[0.12em] uppercase mb-4 text-[#4d7c0f] dark:text-[#a3e635]">
              11A · Completed to Date
            </h2>
            <ul className="flex flex-col gap-3 text-[13px] leading-[1.58] text-[#27272a] dark:text-[#d6d6ce]">
              {model.completedNotes.map((note) => (
                <li key={note} className="flex items-start gap-2.5">
                  <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#75bf00]" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="border border-black/10 dark:border-white/10 p-6 bg-white dark:bg-[#101010]">
            <h2 className="font-mono text-[10px] tracking-[0.12em] uppercase mb-4 text-[#71717a] dark:text-[#9a9a92]">
              11B · Planned Next Steps
            </h2>
            <ul className="flex flex-col gap-3 text-[13px] leading-[1.58] text-[#3f3f46] dark:text-[#c7c7be]">
              {model.plannedNotes.map((note) => (
                <li key={note} className="flex items-start gap-2.5">
                  <CircleDashed size={15} className="mt-0.5 shrink-0 text-[#71717a]" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Related Models */}
        {related.length > 0 && (
          <section className="border-t border-black/10 dark:border-white/10 pt-10">
            <h2 className="font-mono text-[10px] tracking-[0.12em] uppercase mb-5 text-[#71717a] dark:text-[#8e8e86]">
              12 · Related Research Programs
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {related.map((rm) => (
                <Link
                  key={rm.slug}
                  href={`/models/${rm.slug}`}
                  className="group p-5 border border-black/10 dark:border-white/10 bg-[#fafafa] dark:bg-[#111111] hover:border-black/30 dark:hover:border-white/30 transition-colors flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="font-mono text-[9.5px] tracking-[0.1em] uppercase" style={{ color: rm.accentColor }}>
                      {rm.id} · {rm.statusLabel}
                    </span>
                    <div className="mt-1 font-serif text-[20px] text-[#111111] dark:text-[#FFFFFF]">
                      {rm.title}
                    </div>
                  </div>
                  <ArrowRight size={16} className="text-[#71717a] group-hover:translate-x-1 transition-transform" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
