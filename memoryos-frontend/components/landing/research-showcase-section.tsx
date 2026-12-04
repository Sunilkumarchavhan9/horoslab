"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

type ResearchRailId = "highlights" | "latest";
type ResearchCategory =
  | "ALL"
  | "PROGRAMS"
  | "INFRASTRUCTURE"
  | "BENCHMARKS"
  | "SAFETY";

const RESEARCH_RAIL_ITEMS: { id: ResearchRailId; label: string }[] = [
  { id: "highlights", label: "HIGHLIGHTS" },
  { id: "latest", label: "LATEST" },
];

const CATEGORIES: ResearchCategory[] = [
  "ALL",
  "PROGRAMS",
  "INFRASTRUCTURE",
  "BENCHMARKS",
  "SAFETY",
];

interface ResearchNote {
  id: string;
  tag: string;
  category: Exclude<ResearchCategory, "ALL">;
  title: string;
  image: string;
  overlayLabel: string;
  href: string;
}

const LATEST_NOTES: ResearchNote[] = [
  {
    id: "manifold-eval",
    tag: "MANIFOLD · BENCHMARK",
    category: "BENCHMARKS",
    title: "Held-Out Environment Splits for Persistent 3D Reconstruction",
    image: "/images/horos-models-card-bg.jpg",
    overlayLabel: "MANIFOLD-001",
    href: "/research#manifold",
  },
  {
    id: "impulse-sim2real",
    tag: "IMPULSE · EMBODIED",
    category: "PROGRAMS",
    title: "Hierarchical Skill Policies Across Humanoid Embodiments",
    image: "/images/embodied-humanoid-bg.png",
    overlayLabel: "IMPULSE-001",
    href: "/research#impulse",
  },
  {
    id: "aeroprobe-cfd",
    tag: "AEROPROBE-1 · CFD",
    category: "PROGRAMS",
    title: "Solver Provenance Across SU2, OpenFOAM, and Wind-Tunnel Data",
    image: "/images/fighter-jet.png",
    overlayLabel: "AEROPROBE-1",
    href: "/research#aeroprobe-1",
  },
  {
    id: "admission-gate",
    tag: "GOVERNANCE · SAFETY",
    category: "SAFETY",
    title: "Leakage Isolation and Teaching-Data Admission Gates",
    image: "/images/horos-infra-card-bg.jpg",
    overlayLabel: "ADMISSION GATE",
    href: "/research#evaluation",
  },
  {
    id: "probe1-uncertainty",
    tag: "PROBE-1 · SAFETY",
    category: "SAFETY",
    title: "Calibrated Uncertainty for Pre-Execution Contact Risk",
    image: "/images/horos-research-card-bg.jpg",
    overlayLabel: "PROBE-1-001",
    href: "/research#probe-1",
  },
  {
    id: "inference-harness",
    tag: "HARNESS · INFRA",
    category: "INFRASTRUCTURE",
    title: "Controlled Latency and Numerical Parity in the Inference Harness",
    image: "/images/horos-infra-card-bg.jpg",
    overlayLabel: "HARNESS",
    href: "/economics",
  },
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
      ? LATEST_NOTES
      : LATEST_NOTES.filter((n) => n.category === activeCategory);

  const visibleNotes = filteredNotes.slice(pageOffset, pageOffset + 4);
  const canPrev = pageOffset > 0;
  const canNext = pageOffset + 4 < filteredNotes.length;

  return (
    <section
      id="research-contributions"
      className="relative w-full bg-[#151515] text-[#FFFFFF] font-sans border-t border-white/10"
    >
      {/* Top Section Intro */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="lg:pl-[152px]">
          <div className="lg:px-10 max-w-[540px] flex flex-col items-start gap-5">
            <h2 className="font-sans text-[22px] sm:text-[26px] leading-[1.3] font-normal text-[#888]">
              <span className="text-[#FFFFFF]">Research.</span> Reproducible
              science for spatial, embodied, and physical world models.
            </h2>

            <Link
              href="/research"
              className="inline-flex items-center justify-center gap-2 bg-[#FFFFFF] hover:bg-[#e5e5e5] text-[#151515] font-mono font-semibold px-4 h-8 rounded-none transition-colors text-[10px] tracking-[0.06em] uppercase"
            >
              <span>Discover</span>
              <ArrowRight size={11} strokeWidth={2.2} />
            </Link>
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

          {/* Framed Main Content Column */}
          <div className="lg:border-x lg:border-white/10 divide-y divide-white/10">
            {/* ============================================================
                1. HIGHLIGHTS
               ============================================================ */}
            <div
              id="research-highlights"
              className="scroll-mt-24 lg:px-10 py-14 lg:py-16 flex flex-col gap-8"
            >
              <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#9e9e94]">
                <span className="inline-flex items-center justify-center w-4 h-4 bg-[#FFFFFF] text-[#151515] font-semibold text-[9px]">
                  1
                </span>
                <span>HIGHLIGHTS</span>
              </div>

              {/* Featured Split Card */}
              <div className="border border-white/10 bg-[#0b0b0b]">
                <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
                  <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
                    <div className="flex flex-col gap-3">
                      <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68]">
                        PHASE 0 · RESEARCH THESIS
                      </span>
                      <h3 className="font-sans text-[20px] sm:text-[22px] leading-[1.3] font-normal text-[#FFFFFF]">
                        Build the Science Before Scaling
                      </h3>
                      <p className="font-sans text-[13px] leading-[1.6] text-[#888]">
                        Each HOROS program begins with a precise scientific
                        question, an audited dataset manifest, and held-out
                        generalization tests before scaling compute or model
                        size.
                      </p>
                      <div className="mt-2 px-3 py-2 border border-white/10 bg-[#121212] font-mono text-[10px] text-[#b5b5ac] overflow-x-auto whitespace-nowrap">
                        $ horos verify --tracks manifold,impulse,probe-1,aeroprobe-1
                      </div>
                    </div>

                    <Link
                      href="/research"
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.06em] uppercase text-[#FFFFFF]/85 hover:text-[#FFFFFF]"
                    >
                      <span>Read</span>
                      <ArrowRight size={10} />
                    </Link>
                  </div>

                  <div className="lg:col-span-6 relative min-h-[240px] sm:min-h-[280px] overflow-hidden bg-[#0e0e0e]">
                    <img
                      src="/images/horos-research-card-bg.jpg"
                      alt="HOROS Research Programs"
                      className="absolute inset-0 w-full h-full object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/25"
                    />
                    <div className="relative z-10 h-full w-full p-6 flex flex-col items-center justify-center text-center gap-2">
                      <span className="font-sans text-[22px] sm:text-[26px] tracking-[0.12em] uppercase text-[#FFFFFF] font-normal">
                        HOROS LAB
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-white/80">
                        SPATIAL · EMBODIED · PHYSICAL WORLD MODELS
                      </span>
                    </div>
                  </div>
                </div>

                {/* 3 Secondary Highlight Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 border-t border-white/10">
                  {[
                    {
                      tag: "MANIFOLD-001",
                      title:
                        "Consistent 3D Reconstruction Across Held-Out Environments",
                      href: "/research#manifold",
                    },
                    {
                      tag: "PROBE-1-001",
                      title:
                        "Predicting Humanoid Contact Failure Before Action Execution",
                      href: "/research#probe-1",
                    },
                    {
                      tag: "AEROPROBE-1-001",
                      title:
                        "Generalizing Aerodynamic Flow Fields Across Held-Out Airfoils",
                      href: "/research#aeroprobe-1",
                    },
                  ].map((item) => (
                    <Link
                      key={item.tag}
                      href={item.href}
                      className="p-5 flex flex-col justify-between gap-6 hover:bg-white/[0.02] transition-colors group"
                    >
                      <div className="flex flex-col gap-2">
                        <span className="font-mono text-[10px] tracking-[0.06em] uppercase text-[#6f6f68]">
                          {item.tag}
                        </span>
                        <p className="font-sans text-[13px] leading-[1.45] text-[#FFFFFF]">
                          {item.title}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.06em] uppercase text-[#888] group-hover:text-[#FFFFFF] transition-colors">
                        <span>Read</span>
                        <ArrowRight size={10} />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* ============================================================
                2. LATEST
               ============================================================ */}
            <div
              id="research-latest"
              className="scroll-mt-24 lg:px-10 py-14 lg:py-20 flex flex-col gap-8"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#9e9e94]">
                  <span className="inline-flex items-center justify-center w-4 h-4 bg-[#FFFFFF] text-[#151515] font-semibold text-[9px]">
                    2
                  </span>
                  <span>LATEST</span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={!canPrev}
                    onClick={() => setPageOffset((p) => Math.max(0, p - 1))}
                    aria-label="Previous research notes"
                    className="w-7 h-7 border border-white/15 flex items-center justify-center text-[#FFFFFF] disabled:opacity-30 hover:border-white/45 transition-colors cursor-pointer disabled:cursor-default"
                  >
                    <ChevronLeft size={12} />
                  </button>
                  <button
                    type="button"
                    disabled={!canNext}
                    onClick={() => setPageOffset((p) => p + 1)}
                    aria-label="Next research notes"
                    className="w-7 h-7 bg-[#FFFFFF] text-[#151515] flex items-center justify-center disabled:opacity-30 hover:bg-[#e5e5e5] transition-colors cursor-pointer disabled:cursor-default"
                  >
                    <ChevronRight size={12} />
                  </button>
                </div>
              </div>

              {/* Filter Bar */}
              <div className="flex flex-wrap items-center gap-4 font-mono text-[10px] tracking-[0.08em] uppercase">
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setActiveCategory(cat);
                        setPageOffset(0);
                      }}
                      className={`pl-2 border-l transition-colors cursor-pointer ${
                        isActive
                          ? "border-[#FFFFFF] text-[#FFFFFF]"
                          : "border-transparent text-[#6f6f68] hover:text-[#b5b5ac]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* 4-Card Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {visibleNotes.map((note) => (
                  <Link
                    key={note.id}
                    href={note.href}
                    className="group flex flex-col gap-3"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/10 bg-[#0b0b0b]">
                      <img
                        src={note.image}
                        alt={note.title}
                        className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-black/45"
                      />
                      <div className="relative z-10 h-full w-full p-3 flex items-center justify-center text-center">
                        <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#FFFFFF] border border-white/25 bg-black/50 px-2.5 py-1">
                          {note.overlayLabel}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1">
                      <span className="font-mono text-[10px] tracking-[0.06em] uppercase text-[#6f6f68]">
                        {note.tag}
                      </span>
                      <p className="font-sans text-[13px] leading-[1.45] text-[#FFFFFF] group-hover:text-white/80 transition-colors">
                        {note.title}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>

              <div>
                <Link
                  href="/research"
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.06em] uppercase text-[#888] hover:text-[#FFFFFF] transition-colors"
                >
                  <span>See All</span>
                  <ArrowRight size={10} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
