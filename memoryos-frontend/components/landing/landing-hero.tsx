"use client";

import React from "react";

interface LandingHeroProps {
  onLaunchPrompt?: (params: unknown) => void;
  dark?: boolean;
}

export function LandingHero({}: LandingHeroProps) {
  return (
    <section className="horos-media-banner group relative w-full min-h-[calc(100vh-84px)] mt-[84px] flex items-center overflow-hidden bg-[#151515] text-[#FFFFFF] font-sans">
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
              <span className="horos-heatmap-hover-text transition-colors duration-300">
                Physical Reality.
              </span>
            </h1>
          </div>

          {/* Right: Clean Single-Block Lab Thesis */}
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="font-sans text-[15px] sm:text-[16px] leading-[1.65] text-white/95 font-normal">
              HOROS is a frontier AI research lab building specialized world
              models for spatial intelligence, embodied robotics, humanoid
              dynamics, and aircraft aerodynamics, powered by shared,
              reproducible research infrastructure.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
