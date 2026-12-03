"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NvidiaInceptionBadge } from "@/components/landing/nvidia-inception-badge";

export function LabThesisSection() {
  return (
    <section className="group relative w-full bg-[#151515] text-[#F0EFE2] font-sans border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 pt-16 sm:pt-20 lg:pt-24 pb-12">
        {/* Top Split Statement — matching dropdown editorial font & two-tone contrast */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Label */}
          <div className="lg:col-span-3 pt-1">
            <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68]">
              Build Beyond
            </span>
          </div>

          {/* Right Editorial Thesis with Hairline */}
          <div className="lg:col-span-7 lg:col-start-4 border-l border-white/10 pl-6 sm:pl-10 space-y-5">
            <p className="font-sans text-[17px] sm:text-[19px] leading-[1.6] text-[#888] font-normal">
              <span className="text-[#F0EFE2] font-medium">
                Physical intelligence has always been constrained by how little of
                the real world AI systems can actually represent, predict, and
                verify.
              </span>{" "}
              Incremental scaling alone cannot bridge geometry, contact physics,
              and aerodynamic reality.
            </p>

            <p className="font-sans text-[17px] sm:text-[19px] leading-[1.6] text-[#888] font-normal">
              <span className="text-[#F0EFE2] font-medium">
                HOROS is building specialized world models
              </span>{" "}
              for spatial environments, embodied robotics, humanoid dynamics, and
              aircraft aerodynamics—grounded in reproducible science and real
              physical evidence.
            </p>

            <p className="font-sans text-[17px] sm:text-[19px] leading-[1.6] font-medium text-[#F0EFE2]">
              <span className="horos-heatmap-hover-text transition-colors duration-300">
                Build the science before scaling.
              </span>
            </p>
          </div>
        </div>

        {/* Bottom Ecosystem & Partner Strip */}
        <div className="mt-16 pt-7 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7">
            <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68]">
              Supported By &amp; Ecosystem
            </span>
            <div className="flex flex-wrap items-center gap-5">
              <NvidiaInceptionBadge className="!rounded-none bg-[#1b1b1b] border-white/15 hover:border-white/30" />
              <div className="h-5 w-[1px] bg-white/10 hidden sm:block" />
              <span className="font-sans text-[12px] text-[#7e7e76]">
                Open to robotics &amp; aerospace research partners
              </span>
            </div>
          </div>

          <Link
            href="/research"
            className="group/link inline-flex items-center gap-1.5 font-sans text-[12px] font-medium text-[#F0EFE2] hover:text-white transition-colors shrink-0"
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
