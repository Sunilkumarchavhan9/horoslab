"use client";

import React from "react";

interface LandingHeroProps {
  onLaunchPrompt?: (params: unknown) => void;
  dark?: boolean;
}

export function LandingHero({}: LandingHeroProps) {
  return (
    <section className="relative w-full min-h-[calc(100vh-84px)] mt-[84px] flex items-center overflow-hidden bg-[#151515] text-[#F0EFE2] font-sans">
      {/* Full-Width Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
      >
        <source src="/video/areo-probe001.mp4" type="video/mp4" />
      </video>

      {/* Subtle Scrim Keeping Center Subject Clear */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/15 to-black/65 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/55 via-transparent to-black/50 pointer-events-none"
      />

      {/* Left Heading + Right Subheading Split */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Short 2-Line Editorial Headline */}
          <div className="lg:col-span-6">
            <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl xl:text-[68px] font-normal tracking-[-0.03em] leading-[1.02] text-white">
              World Models.
              <br />
              Physical Reality.
            </h1>
          </div>

          {/* Right: Clean 2-Paragraph Lab Thesis */}
          <div className="lg:col-span-5 lg:col-start-8 space-y-4">
            <p className="font-sans text-[14px] sm:text-[15px] leading-[1.6] text-[#F0EFE2]/95 font-normal">
              HOROS is a frontier AI research lab building spatial intelligence
              (MANIFOLD), embodied robotics (IMPULSE), humanoid physical
              prediction (PROBE-1), and aircraft aerodynamics (AEROPROBE-1).
            </p>
            <p className="font-sans text-[14px] sm:text-[15px] leading-[1.6] text-[#F0EFE2]/85 font-normal">
              Understand space. Act in reality. Predict physics—powered by
              shared, reproducible research infrastructure.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
