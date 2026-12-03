"use client";

import React from "react";

interface LandingHeroProps {
  onLaunchPrompt?: (params: unknown) => void;
  dark?: boolean;
}

export function LandingHero({}: LandingHeroProps) {
  return (
    <section className="relative w-full min-h-[calc(100vh-84px)] mt-[84px] flex items-center overflow-hidden bg-[#151515] text-white font-sans">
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

      {/* Balanced Dark Gradient Scrim for Crisp White Text */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/70 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/15 to-black/75 pointer-events-none"
      />

      {/* Left Heading + Right Subheading Split */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Short 2-Line Editorial Headline */}
          <div className="lg:col-span-6">
            <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl xl:text-[68px] font-normal tracking-[-0.03em] leading-[1.02] text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.65)]">
              World Models.
              <br />
              Physical Reality.
            </h1>
          </div>

          {/* Right: Crisp, Concise Lab Thesis */}
          <div className="lg:col-span-5 lg:col-start-8 space-y-4 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
            <p className="font-sans text-[15px] sm:text-[16px] leading-[1.6] text-white font-normal">
              We&apos;re building frontier world models for the physical world—from
              spatial intelligence and embodied robotics to humanoid dynamics
              and aircraft aerodynamics.
            </p>
            <p className="font-sans text-[15px] sm:text-[16px] leading-[1.6] text-white/85 font-normal">
              Understand space. Act in reality. Predict physics—powered by
              shared, reproducible research infrastructure.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
