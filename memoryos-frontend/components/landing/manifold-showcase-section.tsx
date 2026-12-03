"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Box, Compass, Layers } from "lucide-react";

type SpatialViewId = "reconstruct" | "reason";

const SPATIAL_VIEWS: Record<
  SpatialViewId,
  {
    index: string;
    railLabel: string;
    lead: string;
    body: string;
    videoSrc: string;
    experiment: string;
    generalization: string;
  }
> = {
  reconstruct: {
    index: "1",
    railLabel: "MANIFOLD",
    lead: "Spatial intelligence for persistent 3D worlds.",
    body: "Reconstruct, represent, and reason about 3D environments from calibrated multi-view images, video, depth, and camera poses.",
    videoSrc: "/video/spatial.mp4",
    experiment: "MANIFOLD-001",
    generalization: "Held-out scenes",
  },
  reason: {
    index: "2",
    railLabel: "SCENE MEMORY",
    lead: "Persistent geometry, objects, and novel-view prediction.",
    body: "Preserve object identity, spatial relationships, and consistency across viewpoints and controlled scene edits while tracking uncertainty.",
    videoSrc: "/video/spatial2.mp4",
    experiment: "MANIFOLD-001",
    generalization: "Unseen viewpoints",
  },
};

export function ManifoldShowcaseSection() {
  const [activeView, setActiveView] = useState<SpatialViewId>("reconstruct");
  const current = SPATIAL_VIEWS[activeView];

  return (
    <section className="relative w-full bg-[#151515] text-[#F0EFE2] font-sans">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[152px_1fr] items-stretch">
          {/* Left Gutter Rail (aligned under HOROS logo) */}
          <div className="pt-12 lg:pt-16 pb-6 lg:pb-16 flex lg:flex-col gap-3 font-mono text-[10px] tracking-[0.08em] uppercase">
            {(Object.keys(SPATIAL_VIEWS) as SpatialViewId[]).map((id) => {
              const view = SPATIAL_VIEWS[id];
              const isActive = activeView === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveView(id)}
                  className={`text-left pl-3 py-0.5 border-l transition-colors cursor-pointer ${
                    isActive
                      ? "border-[#F0EFE2] text-[#F0EFE2]"
                      : "border-transparent text-[#5f5f58] hover:text-[#a8a79c]"
                  }`}
                >
                  {view.railLabel}
                </button>
              );
            })}
          </div>

          {/* Framed Main Content Column (aligned under MODELS tab) */}
          <div className="lg:border-x lg:border-white/10 lg:pl-10 lg:pr-0 py-12 lg:py-16 flex flex-col gap-12">
            {/* Top Tag + Two-Tone Editorial Statement */}
            <div className="max-w-[540px]">
              <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#9e9e94] mb-4">
                <span className="inline-flex items-center justify-center w-4 h-4 bg-[#F0EFE2] text-[#151515] font-semibold text-[9px]">
                  {current.index}
                </span>
                <span>MANIFOLD</span>
              </div>

              <p className="font-sans text-[17px] sm:text-[19px] leading-[1.42] font-normal text-[#888]">
                <span className="text-[#F0EFE2]">{current.lead}</span>{" "}
                {current.body}
              </p>
            </div>

            {/* Middle 2-Column Split: Capabilities (Left) + Video Viewport (Right, flush to frame edge) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Capabilities */}
              <div className="lg:col-span-5 flex flex-col gap-7 pt-2">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2 text-[#F0EFE2]">
                    <Box size={14} className="text-[#8e8e86]" />
                    <span className="font-sans text-[13px] font-normal">
                      3D Scene Reconstruction
                    </span>
                  </div>
                  <p className="font-sans text-[12px] leading-relaxed text-[#7e7e76] max-w-xs">
                    Estimate scene geometry, depth, camera pose, and object
                    locations from multi-view images and video.
                  </p>
                  <Link
                    href="/research#manifold"
                    className="group/link inline-flex items-center gap-1.5 font-sans text-[11px] text-[#9e9e94] hover:text-[#F0EFE2] mt-1 w-fit transition-colors"
                  >
                    <span>Explore Reconstruction</span>
                    <ArrowRight
                      size={11}
                      className="transition-transform group-hover/link:translate-x-0.5"
                    />
                  </Link>
                </div>

                <div className="pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2 text-[#F0EFE2]">
                      <Compass size={14} className="text-[#8e8e86]" />
                      <span className="font-sans text-[13px] font-normal">
                        Scene Memory
                      </span>
                    </div>
                    <p className="font-sans text-[12px] leading-relaxed text-[#7e7e76]">
                      Track objects, spatial relations, and controlled scene
                      updates.
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveView("reason")}
                      className="group/link inline-flex items-center gap-1.5 font-sans text-[11px] text-[#9e9e94] hover:text-[#F0EFE2] mt-1 w-fit cursor-pointer transition-colors"
                    >
                      <span>View Scene Memory</span>
                      <ArrowRight
                        size={11}
                        className="transition-transform group-hover/link:translate-x-0.5"
                      />
                    </button>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2 text-[#F0EFE2]">
                      <Layers size={14} className="text-[#8e8e86]" />
                      <span className="font-sans text-[13px] font-normal">
                        Hybrid Geometry
                      </span>
                    </div>
                    <p className="font-sans text-[12px] leading-relaxed text-[#7e7e76]">
                      Gaussian splats, meshes or SDFs, scene graphs, and learned
                      tokens.
                    </p>
                    <Link
                      href="/research#manifold"
                      className="group/link inline-flex items-center gap-1.5 font-sans text-[11px] text-[#9e9e94] hover:text-[#F0EFE2] mt-1 w-fit transition-colors"
                    >
                      <span>Read Spec</span>
                      <ArrowRight
                        size={11}
                        className="transition-transform group-hover/link:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Right Video Viewport + Inset Floating Card */}
              <div className="lg:col-span-7 relative">
                <div className="relative aspect-[16/10] w-full bg-[#0b0b0b] border-y border-l border-white/10 overflow-hidden">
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

                {/* Inset Floating Status Card */}
                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 bg-[#111111]/95 backdrop-blur-md border border-white/15 px-4 py-3.5 min-w-[230px] shadow-2xl">
                  <div className="grid grid-cols-2 gap-5 font-mono text-[10px]">
                    <div>
                      <div className="text-[#6f6f68] uppercase tracking-wider mb-0.5">
                        Benchmark
                      </div>
                      <div className="text-[#75bf00] uppercase tracking-wider">
                        {current.experiment}
                      </div>
                    </div>
                    <div>
                      <div className="text-[#6f6f68] uppercase tracking-wider mb-0.5">
                        Validation
                      </div>
                      <div className="text-[#F0EFE2] tracking-wider">
                        {current.generalization}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Candidate Datasets Strip (matching reference bottom bar) */}
            <div className="pt-8 lg:pr-10 border-t border-white/10">
              <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-5">
                Candidate Spatial Data &amp; Environments
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <div className="font-sans text-[13px] font-normal text-[#F0EFE2] mb-1">
                    ScanNet &amp; ScanNet++
                  </div>
                  <p className="font-sans text-[12px] text-[#7e7e76] leading-relaxed">
                    Multi-view RGB-D indoor scenes and high-resolution geometry
                    for held-out reconstruction benchmarks.
                  </p>
                </div>
                <div>
                  <div className="font-sans text-[13px] font-normal text-[#F0EFE2] mb-1">
                    Objaverse &amp; Habitat Lab
                  </div>
                  <p className="font-sans text-[12px] text-[#7e7e76] leading-relaxed">
                    3D object assets and embodied simulation environments for
                    persistent scene reasoning.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
