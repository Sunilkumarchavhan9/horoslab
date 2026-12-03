"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Box, Compass, Layers } from "lucide-react";

type SpatialViewId = "reconstruct" | "reason";

const SPATIAL_VIEWS: Record<
  SpatialViewId,
  {
    index: string;
    tab: string;
    title: string;
    videoSrc: string;
    metricLabel: string;
    metricValue: string;
  }
> = {
  reconstruct: {
    index: "01",
    tab: "RECONSTRUCT",
    title: "Multi-view 3D scene & geometry reconstruction",
    videoSrc: "/video/spatial.mp4",
    metricLabel: "Experiment",
    metricValue: "MANIFOLD-001",
  },
  reason: {
    index: "02",
    tab: "REASON",
    title: "Persistent spatial memory & novel-view prediction",
    videoSrc: "/video/spatial2.mp4",
    metricLabel: "Generalization",
    metricValue: "Held-out scenes",
  },
};

export function ManifoldShowcaseSection() {
  const [activeView, setActiveView] = useState<SpatialViewId>("reconstruct");
  const current = SPATIAL_VIEWS[activeView];

  return (
    <section className="group relative w-full bg-[#151515] text-[#F0EFE2] font-sans border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        {/* Top Bar (Filament-inspired header) */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-8 border-b border-white/10">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68]">
              01 · Spatial World Model
            </span>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h2 className="font-sans text-2xl sm:text-3xl font-normal tracking-tight text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                MANIFOLD
              </h2>
              <span className="font-sans text-base sm:text-lg font-normal text-[#888]">
                Large World Model for spatial intelligence
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/research#manifold"
              className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.06em] uppercase text-[#C8C7BA] hover:text-white transition-colors px-3 h-8 border border-white/15 bg-[#1b1b1b]"
            >
              <span>MANIFOLD-001</span>
              <ArrowUpRight size={12} />
            </Link>
            <Link
              href="/research"
              className="inline-flex items-center gap-1.5 bg-[#F0EFE2] hover:bg-white text-[#151515] font-mono text-[10px] tracking-[0.06em] uppercase px-4 h-8 transition-colors"
            >
              <span>Learn More</span>
              <ArrowRight size={11} strokeWidth={2.2} />
            </Link>
          </div>
        </div>

        {/* Main Showcase Panel (Left Rail + 2-Column Content & Video Frame) */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-[120px_1fr] gap-8 items-start">
          {/* Left Index Rail */}
          <div className="flex lg:flex-col gap-3 font-mono text-[10px] tracking-[0.08em] uppercase">
            {(Object.keys(SPATIAL_VIEWS) as SpatialViewId[]).map((id) => {
              const view = SPATIAL_VIEWS[id];
              const isActive = activeView === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveView(id)}
                  className={`text-left pl-3 py-1 border-l transition-colors cursor-pointer ${
                    isActive
                      ? "border-[#75bf00] text-[#F0EFE2]"
                      : "border-white/10 text-[#6f6f68] hover:text-[#b8b7a9]"
                  }`}
                >
                  {view.tab}
                </button>
              );
            })}
          </div>

          {/* Bordered Main Content Box */}
          <div className="border border-white/10 bg-[#111111]/70 p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Column: Statement + Capability Grid */}
              <div className="lg:col-span-6 flex flex-col gap-8">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#8e8e86] mb-3">
                    <span className="px-1.5 py-0.5 bg-[#202020] text-[#F0EFE2]">
                      {current.index}
                    </span>
                    <span>{current.tab}</span>
                  </div>

                  <p className="font-sans text-[clamp(15px,1.25vw,19px)] leading-[1.55] font-normal text-[#888]">
                    <span className="text-[#F0EFE2]">
                      Reconstruct, represent, and reason about 3D spatial
                      environments.
                    </span>{" "}
                    From calibrated multi-view images, video, depth, and camera
                    poses—preserving geometry, object identity, and persistent
                    scene memory.
                  </p>
                </div>

                <div className="pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2 text-[#F0EFE2]">
                      <Box size={14} className="text-[#7e7e76]" />
                      <span className="font-sans text-[13px] font-normal">
                        3D Reconstruction
                      </span>
                    </div>
                    <p className="font-sans text-[12px] leading-relaxed text-[#7e7e76]">
                      Estimate scene geometry, depth, camera pose, and object
                      locations across viewpoints.
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2 text-[#F0EFE2]">
                      <Compass size={14} className="text-[#7e7e76]" />
                      <span className="font-sans text-[13px] font-normal">
                        Persistent Scene Memory
                      </span>
                    </div>
                    <p className="font-sans text-[12px] leading-relaxed text-[#7e7e76]">
                      Support persistent scene updates, object relationships, and
                      uncertainty-aware completion.
                    </p>
                  </div>

                  <div className="sm:col-span-2 flex flex-col gap-1.5 pt-2 border-t border-white/5">
                    <div className="flex items-center gap-2 text-[#F0EFE2]">
                      <Layers size={14} className="text-[#7e7e76]" />
                      <span className="font-sans text-[13px] font-normal">
                        Hybrid Spatial Representation
                      </span>
                    </div>
                    <p className="font-sans text-[12px] leading-relaxed text-[#7e7e76]">
                      Gaussian splats for rendering, meshes or SDFs for explicit
                      geometry queries, scene graphs, and learned reasoning tokens.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Spatial Video Frame + Inset Telemetry Card */}
              <div className="lg:col-span-6 relative">
                <div className="border border-white/15 bg-[#0b0b0b] overflow-hidden">
                  {/* Top Bar of Video Frame */}
                  <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/10 bg-[#141414]">
                    <span className="font-mono text-[10px] tracking-[0.06em] uppercase text-[#8e8e86] truncate">
                      {current.title}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      {(Object.keys(SPATIAL_VIEWS) as SpatialViewId[]).map((id) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setActiveView(id)}
                          className={`px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider transition-colors cursor-pointer ${
                            activeView === id
                              ? "bg-[#262626] text-[#F0EFE2]"
                              : "text-[#6f6f68] hover:text-[#b8b7a9]"
                          }`}
                        >
                          {SPATIAL_VIEWS[id].index}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Video Viewport */}
                  <div className="relative aspect-[16/10] w-full bg-black">
                    <video
                      key={current.videoSrc}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="auto"
                      className="w-full h-full object-cover object-center"
                    >
                      <source src={current.videoSrc} type="video/mp4" />
                    </video>
                  </div>
                </div>

                {/* Inset Corner Status Card (matching reference screenshot) */}
                <div className="mt-3 sm:mt-0 sm:absolute sm:-bottom-4 sm:-left-4 border border-white/15 bg-[#121212]/95 backdrop-blur-md px-4 py-3 min-w-[230px] shadow-2xl">
                  <div className="grid grid-cols-2 gap-4 font-mono text-[10px]">
                    <div>
                      <div className="text-[#6f6f68] uppercase tracking-wider mb-0.5">
                        Status
                      </div>
                      <div className="text-[#75bf00] uppercase tracking-wider">
                        Research
                      </div>
                    </div>
                    <div>
                      <div className="text-[#6f6f68] uppercase tracking-wider mb-0.5">
                        {current.metricLabel}
                      </div>
                      <div className="text-[#F0EFE2] tracking-wider">
                        {current.metricValue}
                      </div>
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
