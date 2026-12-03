"use client";

import React from "react";

interface LandingHeroProps {
  onLaunchPrompt?: (params: unknown) => void;
  dark?: boolean;
}

export function LandingHero({}: LandingHeroProps) {
  return (
    <section className="relative w-full min-h-[88vh] pt-[84px] flex items-center overflow-hidden bg-[#151515] text-[#F0EFE2]">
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

      {/* Dark Gradient Scrim for Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#151515]/70 via-[#151515]/45 to-[#151515]/90 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#151515]/80 via-[#151515]/30 to-transparent pointer-events-none"
      />

      {/* Heading & Subheading */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[64px] font-medium tracking-tight leading-[1.05] text-[#F0EFE2] mb-6">
            Specialized World Models for the Physical World.
          </h1>

          <p className="text-base sm:text-lg text-[#C8C7BA] max-w-2xl leading-relaxed">
            HOROS is a frontier AI research lab building spatial intelligence (MANIFOLD),
            embodied robotics (IMPULSE), humanoid physical prediction (PROBE-1), and
            aircraft aerodynamics (AEROPROBE-1)—backed by shared research infrastructure.
          </p>
        </div>
      </div>
    </section>
  );
}
