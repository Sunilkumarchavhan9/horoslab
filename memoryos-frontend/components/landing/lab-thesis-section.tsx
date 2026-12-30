"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NvidiaInceptionBadge } from "@/components/landing/nvidia-inception-badge";
import { PixelMatrixBackdrop } from "@/components/editorial/heatmap-primitives";

export function LabThesisSection() {
  return (
    <section className="group relative w-full bg-[#151515] text-[#FFFFFF] font-sans border-t border-white/10 overflow-hidden">
      <PixelMatrixBackdrop tone="auto" className="opacity-55" />
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-12">
        {/* Top Split Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Label */}
          <div className="lg:col-span-3 pt-0.5">
            <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68]">
              Build Beyond
            </span>
          </div>

          {/* Right Editorial Thesis with Hairline */}
          <div className="lg:col-span-8 lg:col-start-4 border-l border-white/10 pl-6 sm:pl-8 space-y-4">
            <p className="font-sans text-[clamp(14px,1.15vw,17px)] leading-[1.6] text-[#888] font-normal">
              <span className="text-[#FFFFFF]">
                Physical intelligence has always been constrained by how little of
                the real world AI systems can actually represent, predict, and
                verify.
              </span>{" "}
              Incremental scaling alone cannot bridge geometry, contact physics,
              and aerodynamic reality.
            </p>

            <p className="font-sans text-[clamp(14px,1.15vw,17px)] leading-[1.6] text-[#888] font-normal">
              <span className="text-[#FFFFFF]">
                HOROS is building specialized world models
              </span>{" "}
              for spatial environments, embodied robotics, humanoid dynamics, and
              aircraft aerodynamics, grounded in reproducible science and real
              physical evidence.
            </p>

            <p className="group font-sans text-[clamp(14px,1.15vw,17px)] leading-[1.6] text-[#FFFFFF] font-normal cursor-default">
              <span className="horos-heatmap-hover-text transition-colors duration-300">
                Build the science before scaling.
              </span>
            </p>
          </div>
        </div>

        {/* Bottom Ecosystem & Partner Strip */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] shrink-0">
              Supported By &amp; Ecosystem
            </span>
            <div className="flex flex-wrap items-center gap-4">
              <NvidiaInceptionBadge className="!rounded-none bg-[#1b1b1b] border-white/15 hover:border-white/30" />
              <div className="h-5 w-[1px] bg-white/10 hidden sm:block" />
              <span className="font-sans text-[12px] font-normal text-[#7e7e76]">
                Open to robotics &amp; aerospace research partners
              </span>
            </div>
          </div>

          <Link
            href="/research"
            className="group/link inline-flex items-center gap-1.5 font-sans text-[12px] font-normal text-[#FFFFFF] hover:text-white transition-colors shrink-0"
          >
            <span>Read Research Thesis</span>
            <ArrowRight
              size={12}
              className="transition-transform group-hover/link:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
