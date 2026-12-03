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
    <section className="group relative w-full bg-[#151515] text-[#F0EFE2] font-sans">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-[120px_1fr] gap-8 lg:gap-12 items-start">
          {/* Left Minimal Rail */}
          <div className="flex lg:flex-col gap-3 font-mono text-[10px] tracking-[0.08em] uppercase pt-1">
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

          {/* Open Borderless Content Area */}
          <div className="flex flex-col gap-12">
            {/* Top Tag + Two-Tone Editorial Statement */}
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#9e9e94] mb-4">
                <span className="inline-flex items-center justify-center w-4 h-4 bg-[#F0EFE2] text-[#151515] font-semibold text-[9px]">
                  {current.index}
                </span>
                <span>MANIFOLD</span>
              </div>

              <p className="font-sans text-[clamp(18px,1.7vw,24px)] leading-[1.35] font-normal text-[#888]">
                <span className="text-[#F0EFE2]">{current.lead}</span>{" "}
                {current.body}
              </p>
            </div>

            {/* Bottom 2-Column Split: Open Capabilities (Left) + Video Viewport (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Capabilities (No Boxes, Clean Hairline Divider) */}
              <div className="lg:col-span-5 flex flex-col gap-8">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-[#F0EFE2]">
                    <Box size={14} className="text-[#8e8e86]" />
                    <span className="font-sans text-[13px] font-normal">
                      3D Scene Reconstruction
                    </span>
                  </div>
                  <p className="font-sans text-[12px] leading-relaxed text-[#7e7e76] max-w-sm">
                    Estimate scene geometry, depth, camera pose, and object
                    locations from multi-view images and video.
                  </p>
                  <Link
                    href="/research#manifold"
                    className="group/link inline-flex items-center gap-1.5 font-sans text-[12px] text-[#F0EFE2] hover:text-white mt-1 w-fit"
                  >
                    <span>Explore Reconstruction</span>
                    <ArrowRight
                      size={11}
                      className="transition-transform group-hover/link:translate-x-0.5"
                    />
                  </Link>
                </div>

                <div className="pt-7 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-7">
                  <div className="flex flex-col gap-2">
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
                      className="group/link inline-flex items-center gap-1.5 font-sans text-[12px] text-[#F0EFE2] hover:text-white mt-1 w-fit cursor-pointer"
                    >
                      <span>View Scene Memory</span>
                      <ArrowRight
                        size={11}
                        className="transition-transform group-hover/link:translate-x-0.5"
                      />
                    </button>
                  </div>

                  <div className="flex flex-col gap-2">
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
                      className="group/link inline-flex items-center gap-1.5 font-sans text-[12px] text-[#F0EFE2] hover:text-white mt-1 w-fit"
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

              {/* Right Video Viewport + Inset Card */}
              <div className="lg:col-span-7 relative">
                <div className="relative aspect-[16/10] w-full bg-[#0b0b0b] overflow-hidden">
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
                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 bg-[#111111]/95 backdrop-blur-md border border-white/15 px-4 py-3.5 min-w-[240px] shadow-2xl">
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
          </div>
        </div>
      </div>
    </section>
  );
}
