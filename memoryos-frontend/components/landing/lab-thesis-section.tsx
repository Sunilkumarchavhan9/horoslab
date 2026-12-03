"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NvidiaInceptionBadge } from "@/components/landing/nvidia-inception-badge";

export function LabThesisSection() {
  return (
    <section className="relative w-full bg-[#151515] text-[#F0EFE2] font-sans border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 pt-20 sm:pt-24 lg:pt-28 pb-14">
        {/* Top Split Statement (PhysicsX-inspired editorial layout on #151515) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Label */}
          <div className="lg:col-span-3 flex items-center gap-2.5 pt-1">
            <span className="h-3 w-[1px] bg-[#75bf00]" aria-hidden="true" />
            <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#8e8e86]">
              Build Beyond
            </span>
          </div>

          {/* Right Editorial Thesis with Vertical Hairline */}
          <div className="lg:col-span-7 lg:col-start-4 border-l border-white/15 pl-6 sm:pl-10 space-y-6">
            <p className="font-sans text-xl sm:text-2xl lg:text-[26px] font-normal tracking-[-0.015em] leading-[1.38] text-[#F0EFE2]">
              Physical intelligence has always been constrained by how little of
              the real world AI systems can actually represent, predict, and
              verify.
            </p>

            <p className="font-sans text-xl sm:text-2xl lg:text-[26px] font-normal tracking-[-0.015em] leading-[1.38] text-[#C8C7BA]">
              HOROS is building specialized world models for spatial
              environments, embodied robotics, humanoid dynamics, and aircraft
              aerodynamics—grounded in reproducible science and real physical
              evidence.
            </p>

            <p className="font-sans text-xl sm:text-2xl lg:text-[26px] font-normal tracking-[-0.015em] leading-[1.38] text-white">
              Build the science before scaling.
            </p>
          </div>
        </div>

        {/* Bottom Ecosystem & Partner Strip */}
        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
            <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#6f6f68]">
              Supported By &amp; Ecosystem
            </span>
            <div className="flex flex-wrap items-center gap-6">
              <NvidiaInceptionBadge />
              <div className="h-6 w-[1px] bg-white/10 hidden sm:block" />
              <span className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#9e9e94]">
                Open to Robotics &amp; Aerospace Research Partners
              </span>
            </div>
          </div>

          <Link
            href="/research"
            className="group inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.06em] uppercase text-[#F0EFE2] hover:text-white transition-colors shrink-0"
          >
            <span>Read Research Thesis</span>
            <ArrowRight
              size={12}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
