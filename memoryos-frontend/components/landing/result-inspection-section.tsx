"use client";

import React from "react";
import { SplitPixelButton } from "@/components/editorial/heatmap-primitives";

interface ResultInspectionSectionProps {
  onOpenSignIn?: () => void;
  onOpenSignUp?: () => void;
  dark?: boolean;
}

export function ResultInspectionSection({
  onOpenSignIn,
  onOpenSignUp,
}: ResultInspectionSectionProps) {
  const handleEarlyAccess = onOpenSignUp ?? onOpenSignIn;
  return (
    <section className="horos-media-banner relative w-full overflow-hidden bg-[#151515] text-[#FFFFFF] font-sans">
      {/* Full-Width Spectrum Heatmap Background */}
      <img
        src="/images/horos-models-card-bg.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-black/35 pointer-events-none"
      />

      {/* Centered Split Content */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-24 sm:py-28 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Display Headline */}
          <div className="lg:col-span-5 lg:col-start-2">
            <h2 className="font-sans text-3xl sm:text-4xl lg:text-[44px] font-normal tracking-[-0.025em] leading-[1.08] text-white">
              Frontier World Models.
              <br />
              One Research Vision.
            </h2>
          </div>

          {/* Right: Description + Two Actions */}
          <div className="lg:col-span-5 lg:col-start-8 flex flex-col items-start gap-6">
            <p className="font-sans text-[15px] sm:text-[16px] leading-[1.6] text-white/95 font-normal max-w-md">
              MANIFOLD, IMPULSE, PROBE-1, and AEROPROBE-1 explore spatial
              intelligence, robotic intelligence, and predictive physical
              systems. Each follows a distinct research direction, supported by
              shared research infrastructure.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <SplitPixelButton
                href="/research/probe-1"
                label="Explore Models"
                variant="chevron"
              />

              {handleEarlyAccess ? (
                <SplitPixelButton
                  onClick={handleEarlyAccess}
                  label="Early Access"
                  variant="edge-bar"
                />
              ) : (
                <SplitPixelButton
                  href="https://cal.com/vegito"
                  label="Book Demo"
                  variant="edge-bar"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
