"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import {
  CornerNodeBox,
  HEATMAP_COLORS,
  PixelMatrixBackdrop,
  SplitPixelButton,
} from "@/components/editorial/heatmap-primitives";
import { RESEARCH_PRINCIPLES } from "@/content/research/models-catalogue";
import {
  RESEARCH_NOTES,
  type BlogCategory,
} from "@/content/research/research-data";
import { BlogCover } from "@/components/blog/blog-cover";

type ResearchRailId = "highlights" | "latest";
type ResearchCategory = "ALL" | BlogCategory;

const RESEARCH_RAIL_ITEMS: { id: ResearchRailId; label: string }[] = [
  { id: "highlights", label: "HIGHLIGHTS" },
  { id: "latest", label: "LATEST BLOGS" },
];

const CATEGORIES: ResearchCategory[] = [
  "ALL",
  "BENCHMARKS",
  "RESEARCH",
  "ENGINEERING",
  "ANNOUNCEMENTS",
];

export function ResearchShowcaseSection() {
  const [activeRail, setActiveRail] = useState<ResearchRailId>("highlights");
  const [activeCategory, setActiveCategory] = useState<ResearchCategory>("ALL");
  const [pageOffset, setPageOffset] = useState(0);

  useEffect(() => {
    const ids: ResearchRailId[] = ["highlights", "latest"];
    const elements = ids
      .map((id) => document.getElementById(`research-${id}`))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id.replace(
            "research-",
            "",
          ) as ResearchRailId;
          setActiveRail(id);
        }
      },
      { rootMargin: "-25% 0px -50% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToBlock = (id: ResearchRailId) => {
    const el = document.getElementById(`research-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const filteredNotes =
    activeCategory === "ALL"
      ? RESEARCH_NOTES
      : RESEARCH_NOTES.filter((n) => n.category === activeCategory);

  const visibleNotes = filteredNotes.slice(pageOffset, pageOffset + 4);
  const canPrev = pageOffset > 0;
  const canNext = pageOffset + 4 < filteredNotes.length;

  return (
    <section
      id="research-contributions"
      className="relative w-full bg-[#151515] text-[#FFFFFF] font-sans"
    >
      {/* Top Section Intro */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="lg:pl-[152px]">
          <div className="lg:px-10 max-w-[560px] flex flex-col items-start gap-5">
            <h2 className="font-serif text-[32px] sm:text-[40px] leading-[1.12] font-normal tracking-tight text-[#111111] dark:text-[#FFFFFF]">
              Research.
            </h2>
            <p className="text-[15px] leading-[1.68] text-[#52525b] dark:text-[#888] -mt-2">
              Reproducible science for spatial, embodied, and physical world models.
            </p>

            <SplitPixelButton
              href="/research"
              label="Discover"
              variant="chevron"
            />
          </div>
        </div>
      </div>

      {/* Main Sticky Rail + Framed Content */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[152px_1fr] items-start">
          {/* Left Sticky Gutter Rail */}
          <div className="lg:sticky lg:top-28 pt-12 lg:pt-16 pb-6 flex lg:flex-col gap-3 font-mono text-[10px] tracking-[0.08em] uppercase">
            {RESEARCH_RAIL_ITEMS.map((item) => {
              const isActive = activeRail === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToBlock(item.id)}
                  className={`text-left py-0.5 transition-colors cursor-pointer ${isActive
                    ? "text-[#FFFFFF]"
                    : "text-[#5f5f58] hover:text-[#a8a79c]"
                    }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Main Content Column (no border lines) */}
          <div className="flex flex-col">
            {/* ============================================================
                1. HIGHLIGHTS
               ============================================================ */}
            <div
              id="research-highlights"
              className="scroll-mt-24 lg:px-10 py-14 lg:py-16 flex flex-col gap-6"
            >
              <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] uppercase text-[#71717a] dark:text-[#9e9e94]">
                <span className="inline-flex items-center justify-center w-4 h-4 horos-heatmap-line text-[#0a0a0a] font-semibold text-[9px]">
                  1
                </span>
                <span>HIGHLIGHTS</span>
              </div>

              {/* Dome Hero + 3-Column Schematic Card Deck (inspired by reference compliance dome) */}
              <div className="border border-black/10 dark:border-white/10 bg-white dark:bg-[#0d0d0d] overflow-hidden">
                {/* Sweeping Architectural Arch with crisp flat Pixelated HOROS Heatmap Blocks (zero glow) */}
                <div className="relative pt-14 sm:pt-20 pb-14 sm:pb-18 px-6 sm:px-10 overflow-hidden bg-white dark:bg-[#0a0a0c] border-b border-black/10 dark:border-white/10">
                  {/* Subtle rotated pixel-cube mesh */}
                  <PixelMatrixBackdrop tone="auto" className="opacity-70" />

                  {/* Crisp flat discrete pixel arch blocks (no radial blur or glow) */}
                  <svg
                    viewBox="0 0 800 420"
                    className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-full opacity-90"
                    preserveAspectRatio="xMidYMax slice"
                    aria-hidden="true"
                  >
                    {Array.from({ length: 42 }).map((_, i) => {
                      const angle = Math.PI + (i / 41) * Math.PI;
                      const rx = 265 + ((i * 19) % 34);
                      const ry = 198 + ((i * 13) % 24);
                      const px = Number((400 + Math.cos(angle) * rx).toFixed(2));
                      const py = Number((290 + Math.sin(angle) * ry).toFixed(2));
                      const color = HEATMAP_COLORS[i % HEATMAP_COLORS.length];
                      const opacity = Number((0.32 + ((i * 7) % 5) * 0.08).toFixed(2));
                      return (
                        <rect
                          key={i}
                          x={Number((px - 7).toFixed(2))}
                          y={Number((py - 7).toFixed(2))}
                          width="14"
                          height="14"
                          fill={color}
                          fillOpacity={opacity}
                        />
                      );
                    })}
                    {Array.from({ length: 34 }).map((_, i) => {
                      const angle = Math.PI + (i / 33) * Math.PI;
                      const rx = 302 + ((i * 11) % 30);
                      const ry = 228 + ((i * 17) % 22);
                      const px = Number((400 + Math.cos(angle) * rx).toFixed(2));
                      const py = Number((290 + Math.sin(angle) * ry).toFixed(2));
                      const color = HEATMAP_COLORS[(i + 3) % HEATMAP_COLORS.length];
                      const opacity = Number((0.26 + ((i * 5) % 4) * 0.08).toFixed(2));
                      return (
                        <rect
                          key={`o-${i}`}
                          x={Number((px - 5).toFixed(2))}
                          y={Number((py - 5).toFixed(2))}
                          width="10"
                          height="10"
                          fill={color}
                          fillOpacity={opacity}
                        />
                      );
                    })}
                  </svg>

                  {/* Centered serene sanctuary typography */}
                  <div className="relative z-10 max-w-[580px] mx-auto text-center flex flex-col items-center gap-4 pt-6 sm:pt-10 pb-2">
                    <span className="font-mono text-[9.5px] tracking-[0.14em] uppercase text-[#71717a] dark:text-[#888]">
                      Phase 0 · Research Thesis
                    </span>
                    <h3 className="font-serif text-[30px] sm:text-[40px] leading-[1.12] font-normal tracking-tight text-[#111111] dark:text-[#FFFFFF]">
                      Build the Science Before Scaling
                    </h3>
                    <p className="font-sans text-[13.5px] sm:text-[14.5px] leading-[1.68] text-[#3f3f46] dark:text-[#d6d6ce] max-w-[520px]">
                      Every HOROS research program starts with a measurable scientific question. We establish reproducible datasets, controlled experiments, independent evaluation, and held-out generalisation tests before scaling compute or model complexity.
                    </p>
                    <div className="mt-1 px-3.5 py-2 border border-black/15 dark:border-white/15 bg-[#fafafa] dark:bg-[#121212] font-mono text-[10px] text-[#18181b] dark:text-[#d6d6ce] overflow-x-auto max-w-full whitespace-nowrap">
                      $ horos verify --tracks manifold,impulse,probe-1,aeroprobe-1
                    </div>
                    {/* Compact 4-model + shared infrastructure pill ribbon */}
                    <div className="mt-1 flex flex-wrap justify-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.08em]">
                      {[
                        { label: "Manifold", color: HEATMAP_COLORS[0] },
                        { label: "Impulse", color: HEATMAP_COLORS[1] },
                        { label: "Probe-1", color: HEATMAP_COLORS[2] },
                        { label: "AeroProbe-1", color: HEATMAP_COLORS[5] },
                        { label: "Shared Infra · Verifier & Provenance", color: HEATMAP_COLORS[6] },
                      ].map((pill) => (
                        <span
                          key={pill.label}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-black/12 dark:border-white/15 bg-white/90 dark:bg-[#121212]/90 text-[#18181b] dark:text-[#e5e5dc]"
                        >
                          <span className="w-1.5 h-1.5" style={{ backgroundColor: pill.color }} aria-hidden="true" />
                          <span>{pill.label}</span>
                        </span>
                      ))}
                    </div>
                    <div className="mt-2">
                      <SplitPixelButton
                        href="/models"
                        label="Browse Model Catalogue"
                        variant="edge-bar"
                      />
                    </div>
                  </div>
                </div>

                {/* Compact 4-Principle Research Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-black/10 dark:divide-white/10 border-b border-black/10 dark:border-white/10 bg-[#fafafa] dark:bg-[#0f0f0f]">
                  {RESEARCH_PRINCIPLES.map((principle) => (
                    <div key={principle.title} className="px-5 py-4 flex items-start gap-3">
                      <span
                        className="mt-1.5 w-1.5 h-1.5 shrink-0"
                        style={{ backgroundColor: principle.color }}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#111111] dark:text-[#FFFFFF]">
                          {principle.title}
                        </div>
                        <p className="mt-0.5 text-[11.5px] leading-[1.45] text-[#52525b] dark:text-[#8e8e86]">
                          {principle.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* 4 Flagship Model Columns with Hover Slide-Down Index Bars, Accurate Statuses & Research Questions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-black/10 dark:divide-white/10 bg-white dark:bg-[#101010]">
                  {/* /01 MANIFOLD-001 */}
                  <div className="group/card relative flex flex-col justify-between overflow-hidden">
                    <div className="pointer-events-none absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 h-8 bg-[#050505] border-b border-white/10 font-mono text-[9.5px] tracking-[0.1em] -translate-y-full opacity-0 group-hover/card:translate-y-0 group-hover/card:opacity-100 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
                      <span className="horos-on-dark-text" style={{ color: "#FFFFFF" }}>/01</span>
                      <span className="w-2 h-2" style={{ backgroundColor: HEATMAP_COLORS[0] }} aria-hidden="true" />
                    </div>
                    <div className="relative h-[205px] p-5 flex flex-col items-center justify-center gap-3 overflow-hidden bg-[#fafafa] dark:bg-[#0c0c0c]">
                      <PixelMatrixBackdrop tone="auto" className="opacity-65" />
                      <div className="relative z-10 w-full max-w-[195px] transition-transform duration-300 group-hover/card:-translate-y-1">
                        <CornerNodeBox label="MANIFOLD" badge="RESEARCH" accentColor={HEATMAP_COLORS[0]}>
                          <div className="px-3 py-2.5 text-center font-mono text-[10.5px] text-[#111111] dark:text-[#FFFFFF]">
                            3D World Model
                          </div>
                        </CornerNodeBox>
                      </div>
                      <div className="relative z-10 flex flex-wrap justify-center gap-1 font-mono text-[8px] uppercase">
                        {["Camera", "Points", "Splats", "Mesh"].map((t, i) => (
                          <span
                            key={t}
                            className="px-1.5 py-0.5 border border-black/12 dark:border-white/15 bg-white dark:bg-[#121212] text-[#52525b] dark:text-[#a8a89f]"
                            style={{ borderTopColor: HEATMAP_COLORS[i % HEATMAP_COLORS.length], borderTopWidth: 2 }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="p-5 border-t border-black/10 dark:border-white/10 flex flex-col justify-between gap-4 flex-1">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[9.5px] tracking-[0.1em] uppercase" style={{ color: HEATMAP_COLORS[0] }}>
                            MANIFOLD-001
                          </span>
                          <span className="font-mono text-[8.5px] tracking-[0.08em] uppercase px-1.5 py-0.5 border border-black/12 dark:border-white/15 text-[#52525b] dark:text-[#a8a89f]">
                            Research
                          </span>
                        </div>
                        <h4 className="mt-2 font-serif text-[18px] font-normal leading-[1.28] text-[#111111] dark:text-[#FFFFFF]">
                          Spatial Intelligence
                        </h4>
                        <p className="mt-1.5 text-[12px] leading-[1.55] text-[#52525b] dark:text-[#9a9a92]">
                          Can we construct persistent, spatially consistent and explorable 3D worlds?
                        </p>
                      </div>
                      <SplitPixelButton href="/models/manifold-001" label="Explore Model" variant="chevron" />
                    </div>
                  </div>

                  {/* /02 IMPULSE-001 */}
                  <div className="group/card relative flex flex-col justify-between overflow-hidden">
                    <div className="pointer-events-none absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 h-8 bg-[#050505] border-b border-white/10 font-mono text-[9.5px] tracking-[0.1em] -translate-y-full opacity-0 group-hover/card:translate-y-0 group-hover/card:opacity-100 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
                      <span className="horos-on-dark-text" style={{ color: "#FFFFFF" }}>/02</span>
                      <span className="w-2 h-2" style={{ backgroundColor: HEATMAP_COLORS[1] }} aria-hidden="true" />
                    </div>
                    <div className="relative h-[205px] p-5 flex flex-col items-center justify-center gap-3 overflow-hidden bg-[#fafafa] dark:bg-[#0c0c0c]">
                      <PixelMatrixBackdrop tone="auto" className="opacity-65" />
                      <div className="relative z-10 w-full max-w-[205px] transition-transform duration-300 group-hover/card:-translate-y-1">
                        <CornerNodeBox label="IMPULSE" badge="RESEARCH" accentColor={HEATMAP_COLORS[1]}>
                          <div className="p-2.5 flex flex-col gap-1.5 font-mono text-[9.5px]">
                            {[
                              { k: "Input", v: "Vision + Text" },
                              { k: "Plan", v: "Multi-Step" },
                              { k: "Action", v: "Robot Adapter" },
                            ].map((r) => (
                              <div key={r.k} className="flex items-center justify-between text-[#27272a] dark:text-[#d6d6ce]">
                                <span>{r.k}</span>
                                <span style={{ color: HEATMAP_COLORS[1] }}>{r.v}</span>
                              </div>
                            ))}
                          </div>
                        </CornerNodeBox>
                      </div>
                    </div>
                    <div className="p-5 border-t border-black/10 dark:border-white/10 flex flex-col justify-between gap-4 flex-1">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[9.5px] tracking-[0.1em] uppercase" style={{ color: HEATMAP_COLORS[1] }}>
                            IMPULSE-001
                          </span>
                          <span className="font-mono text-[8.5px] tracking-[0.08em] uppercase px-1.5 py-0.5 border border-black/12 dark:border-white/15 text-[#52525b] dark:text-[#a8a89f]">
                            Research
                          </span>
                        </div>
                        <h4 className="mt-2 font-serif text-[18px] font-normal leading-[1.28] text-[#111111] dark:text-[#FFFFFF]">
                          Robot Intelligence
                        </h4>
                        <p className="mt-1.5 text-[12px] leading-[1.55] text-[#52525b] dark:text-[#9a9a92]">
                          Can robots understand, plan and execute complex physical tasks?
                        </p>
                      </div>
                      <SplitPixelButton href="/models/impulse-001" label="Explore Model" variant="chevron" />
                    </div>
                  </div>

                  {/* /03 PROBE-1-001 */}
                  <div className="group/card relative flex flex-col justify-between overflow-hidden">
                    <div className="pointer-events-none absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 h-8 bg-[#050505] border-b border-white/10 font-mono text-[9.5px] tracking-[0.1em] -translate-y-full opacity-0 group-hover/card:translate-y-0 group-hover/card:opacity-100 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
                      <span className="horos-on-dark-text" style={{ color: "#FFFFFF" }}>/03</span>
                      <span className="w-2 h-2" style={{ backgroundColor: HEATMAP_COLORS[2] }} aria-hidden="true" />
                    </div>
                    <div className="relative h-[205px] p-5 flex items-center justify-center overflow-hidden bg-[#fafafa] dark:bg-[#0c0c0c]">
                      <PixelMatrixBackdrop tone="auto" className="opacity-65" />
                      <div className="relative z-10 w-full max-w-[205px] transition-transform duration-300 group-hover/card:-translate-y-1">
                        <CornerNodeBox label="PROBE-1" badge="SIMULATION" accentColor={HEATMAP_COLORS[2]}>
                          <div className="p-2.5 flex flex-col gap-1.5 font-mono text-[9.5px]">
                            {[
                              { k: "Predict", v: "Next State" },
                              { k: "Detect", v: "Failure Risk" },
                              { k: "Recover", v: "Closed-Loop" },
                            ].map((r) => (
                              <div key={r.k} className="flex items-center justify-between text-[#27272a] dark:text-[#d6d6ce]">
                                <span>{r.k}</span>
                                <span style={{ color: HEATMAP_COLORS[2] }}>{r.v}</span>
                              </div>
                            ))}
                          </div>
                        </CornerNodeBox>
                      </div>
                    </div>
                    <div className="p-5 border-t border-black/10 dark:border-white/10 flex flex-col justify-between gap-4 flex-1">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[9.5px] tracking-[0.1em] uppercase" style={{ color: HEATMAP_COLORS[2] }}>
                            PROBE-1-001
                          </span>
                          <span className="font-mono text-[8.5px] tracking-[0.08em] uppercase px-1.5 py-0.5 border border-[#75bf00]/40 text-[#4d7c0f] dark:text-[#a3e635]">
                            Simulation
                          </span>
                        </div>
                        <h4 className="mt-2 font-serif text-[18px] font-normal leading-[1.28] text-[#111111] dark:text-[#FFFFFF]">
                          Humanoid Intelligence
                        </h4>
                        <p className="mt-1.5 text-[12px] leading-[1.55] text-[#52525b] dark:text-[#9a9a92]">
                          Can humanoid robots predict physical failures and recover from them?
                        </p>
                      </div>
                      <SplitPixelButton href="/models/probe-1-001" label="Read Research" variant="chevron" />
                    </div>
                  </div>

                  {/* /04 AEROPROBE-1-001 */}
                  <div className="group/card relative flex flex-col justify-between overflow-hidden">
                    <div className="pointer-events-none absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 h-8 bg-[#050505] border-b border-white/10 font-mono text-[9.5px] tracking-[0.1em] -translate-y-full opacity-0 group-hover/card:translate-y-0 group-hover/card:opacity-100 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
                      <span className="horos-on-dark-text" style={{ color: "#FFFFFF" }}>/04</span>
                      <span className="w-2 h-2" style={{ backgroundColor: HEATMAP_COLORS[5] }} aria-hidden="true" />
                    </div>
                    <div className="relative h-[205px] p-5 flex flex-col items-center justify-center gap-2 overflow-hidden bg-[#fafafa] dark:bg-[#0c0c0c]">
                      <PixelMatrixBackdrop tone="auto" className="opacity-65" />
                      <div className="relative z-10 w-full max-w-[205px] transition-transform duration-300 group-hover/card:-translate-y-1">
                        <CornerNodeBox label="AEROPROBE-1" badge="RESEARCH" accentColor={HEATMAP_COLORS[5]}>
                          <div className="p-2.5 flex flex-col gap-1.5 font-mono text-[9.5px]">
                            {[
                              { k: "Flow", v: "Velocity" },
                              { k: "Surface", v: "Pressure" },
                              { k: "Target", v: "Unseen Shapes" },
                            ].map((r) => (
                              <div key={r.k} className="flex items-center justify-between text-[#27272a] dark:text-[#d6d6ce]">
                                <span>{r.k}</span>
                                <span style={{ color: HEATMAP_COLORS[5] }}>{r.v}</span>
                              </div>
                            ))}
                          </div>
                        </CornerNodeBox>
                      </div>
                    </div>
                    <div className="p-5 border-t border-black/10 dark:border-white/10 flex flex-col justify-between gap-4 flex-1">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[9.5px] tracking-[0.1em] uppercase" style={{ color: HEATMAP_COLORS[5] }}>
                            AEROPROBE-1-001
                          </span>
                          <span className="font-mono text-[8.5px] tracking-[0.08em] uppercase px-1.5 py-0.5 border border-black/12 dark:border-white/15 text-[#52525b] dark:text-[#a8a89f]">
                            Research
                          </span>
                        </div>
                        <h4 className="mt-2 font-serif text-[18px] font-normal leading-[1.28] text-[#111111] dark:text-[#FFFFFF]">
                          Aerospace Intelligence
                        </h4>
                        <p className="mt-1.5 text-[12px] leading-[1.55] text-[#52525b] dark:text-[#9a9a92]">
                          Can aerodynamic models generalise across unseen aircraft geometries?
                        </p>
                      </div>
                      <SplitPixelButton href="/models/aeroprobe-1-001" label="Explore Model" variant="chevron" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ============================================================
                2. LATEST
               ============================================================ */}
            <div
              id="research-latest"
              className="scroll-mt-24 lg:px-10 py-14 lg:py-20 flex flex-col gap-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.12em] uppercase text-[#71717a] dark:text-[#9e9e94]">
                  <span className="inline-flex items-center justify-center w-4 h-4 horos-heatmap-line text-[#0a0a0a] font-semibold text-[9px]">
                    2
                  </span>
                  <span>LATEST</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={!canPrev}
                    onClick={() => setPageOffset((p) => Math.max(0, p - 1))}
                    aria-label="Previous research notes"
                    className="w-8 h-8 border border-black/15 dark:border-white/15 bg-white dark:bg-[#0d0d0d] flex items-center justify-center text-[#111111] dark:text-[#FFFFFF] disabled:opacity-30 hover:border-black/40 dark:hover:border-white/40 transition-colors cursor-pointer disabled:cursor-default"
                  >
                    <ChevronLeft size={13} />
                  </button>
                  <button
                    type="button"
                    disabled={!canNext}
                    onClick={() => setPageOffset((p) => p + 1)}
                    aria-label="Next research notes"
                    className="w-8 h-8 border border-black/15 dark:border-white/15 bg-[#050505] flex items-center justify-center horos-on-dark-text disabled:opacity-30 hover:border-[#06b6d4] transition-colors cursor-pointer disabled:cursor-default"
                    style={{ color: "#FFFFFF" }}
                  >
                    <ChevronRight size={13} />
                  </button>
                </div>
              </div>

              {/* Filter Bar with HOROS Heatmap Category Dots */}
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase border-b border-black/10 dark:border-white/10 pb-3">
                {CATEGORIES.map((cat, i) => {
                  const isActive = activeCategory === cat;
                  const dotColor = HEATMAP_COLORS[i % HEATMAP_COLORS.length];
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setActiveCategory(cat);
                        setPageOffset(0);
                      }}
                      className={`relative inline-flex items-center gap-2 px-3 py-1.5 border transition-colors cursor-pointer ${isActive
                        ? "border-black/25 dark:border-white/30 bg-[#fafafa] dark:bg-[#141414] text-[#111111] dark:text-[#FFFFFF]"
                        : "border-transparent text-[#71717a] dark:text-[#7e7e76] hover:text-[#111111] dark:hover:text-[#FFFFFF] hover:border-black/10 dark:hover:border-white/10"
                        }`}
                    >
                      <span
                        className="w-1.5 h-1.5 shrink-0"
                        style={{ backgroundColor: dotColor, opacity: isActive ? 1 : 0.45 }}
                        aria-hidden="true"
                      />
                      <span>{cat}</span>
                      {isActive && (
                        <span
                          className="absolute bottom-0 left-0 right-0 h-[2px] horos-heatmap-line"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* 4-Card Framed Blog Posts Grid (real posts from RESEARCH_NOTES) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-black/10 dark:border-white/10 divide-y sm:divide-y-0 sm:divide-x divide-black/10 dark:divide-white/10 bg-white dark:bg-[#0f0f0f]">
                {visibleNotes.map((post, idx) => {
                  const accent = HEATMAP_COLORS[(idx + pageOffset) % HEATMAP_COLORS.length];
                  return (
                    <Link
                      key={post.slug}
                      href={`/blog/${post.slug}`}
                      className="group/note relative flex flex-col justify-between overflow-hidden bg-white dark:bg-[#0f0f0f] hover:bg-[#fafafa] dark:hover:bg-[#141414] transition-colors"
                    >
                      {/* Hover slide-down index bar scoped to this card only */}
                      <div className="pointer-events-none absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-3.5 h-7 bg-[#050505] border-b border-white/10 font-mono text-[9px] tracking-[0.1em] -translate-y-full opacity-0 group-hover/note:translate-y-0 group-hover/note:opacity-100 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
                        <span className="horos-on-dark-text" style={{ color: "#FFFFFF" }}>
                          /{String(pageOffset + idx + 1).padStart(2, "0")}
                        </span>
                        <span className="w-1.5 h-1.5" style={{ backgroundColor: accent }} aria-hidden="true" />
                      </div>

                      <div className="relative border-b border-black/10 dark:border-white/10">
                        <div className="h-[2px] w-full" style={{ backgroundColor: accent }} aria-hidden="true" />
                        <BlogCover
                          variant={post.coverVariant}
                          title={post.coverTitle}
                          subtitle={post.coverSubtitle}
                        />
                      </div>

                      <div className="p-4 sm:p-5 flex flex-col justify-between gap-4 flex-1">
                        <div className="flex flex-col gap-2">
                          <span
                            className="inline-flex items-center gap-1.5 font-mono text-[9.5px] tracking-[0.08em] uppercase"
                            style={{ color: accent }}
                          >
                            <span className="w-1.5 h-1.5 shrink-0" style={{ backgroundColor: accent }} aria-hidden="true" />
                            <span>{post.category}</span>
                            <span className="text-[#71717a] dark:text-[#6f6f68]">· {post.date}</span>
                          </span>
                          <p className="font-serif text-[16.5px] leading-[1.32] text-[#111111] dark:text-[#FFFFFF]">
                            {post.title}
                          </p>
                          <p className="text-[12px] leading-[1.55] text-[#52525b] dark:text-[#8e8e86] line-clamp-2">
                            {post.summary}
                          </p>
                        </div>

                        <div className="inline-flex items-center gap-1.5 font-mono text-[9.5px] tracking-[0.08em] uppercase text-[#71717a] dark:text-[#8e8e86] group-hover/note:text-[#111111] dark:group-hover/note:text-[#FFFFFF] transition-colors">
                          <span>Read Post</span>
                          <ArrowRight size={10} className="transition-transform duration-200 group-hover/note:translate-x-0.5" />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <SplitPixelButton
                    href="/blog"
                    label="See All Blogs"
                    variant="chevron"
                  />
                  <SplitPixelButton
                    href="/changelog"
                    label="View Changelog"
                    variant="edge-bar"
                  />
                </div>
                <span className="font-mono text-[9.5px] tracking-[0.08em] uppercase text-[#71717a] dark:text-[#6f6f68]">
                  Showing {visibleNotes.length} of {filteredNotes.length} Posts
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
