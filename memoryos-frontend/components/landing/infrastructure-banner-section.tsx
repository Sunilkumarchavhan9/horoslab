"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface InfrastructureBannerSectionProps {
  onOpenSignIn?: () => void;
  onOpenSignUp?: () => void;
}

export function InfrastructureBannerSection({
  onOpenSignIn,
  onOpenSignUp,
}: InfrastructureBannerSectionProps) {
  const handleEarlyAccess = onOpenSignUp ?? onOpenSignIn;
  return (
    <section className="horos-media-banner relative w-full overflow-hidden bg-[#151515] text-[#FFFFFF] font-sans">
      {/* Full-Width Infrastructure Spectrum Background */}
      <img
        src="/images/horos-infra-card-bg.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/25 to-black/40 pointer-events-none"
      />

      {/* Centered Split Content */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-24 sm:py-28 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Display Headline */}
          <div className="lg:col-span-5 lg:col-start-2">
            <h2 className="font-sans text-3xl sm:text-4xl lg:text-[44px] font-normal tracking-[-0.025em] leading-[1.08] text-white">
              Research Infrastructure.
              <br />
              Built for Frontier World Models.
            </h2>
          </div>

          {/* Right: Description + Two Actions */}
          <div className="lg:col-span-5 lg:col-start-8 flex flex-col items-start gap-6">
            <p className="font-sans text-[15px] sm:text-[16px] leading-[1.6] text-white/95 font-normal max-w-md">
              The research systems behind HOROS models. From data acquisition
              and model training to simulation, sandboxed experiments,
              evaluation, and compute, we are building the foundation for
              reproducible frontier AI research.
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/horos"
                className="inline-flex items-center justify-center gap-2 bg-[#FFFFFF] hover:bg-white text-[#151515] font-mono font-semibold px-4 h-9 rounded-none transition-colors text-[10px] tracking-[0.06em] uppercase whitespace-nowrap"
              >
                <span>Explore Research Systems</span>
                <ArrowRight size={12} strokeWidth={2.2} />
              </Link>

              {handleEarlyAccess ? (
                <button
                  type="button"
                  onClick={handleEarlyAccess}
                  className="inline-flex items-center justify-center gap-2 bg-black/30 hover:bg-black/45 border border-white/20 text-[#FFFFFF] font-mono font-medium px-4 h-9 rounded-none transition-colors cursor-pointer text-[10px] tracking-[0.06em] uppercase whitespace-nowrap"
                >
                  <span>Early Access</span>
                </button>
              ) : (
                <Link
                  href="/research#evaluation"
                  className="inline-flex items-center justify-center gap-2 bg-black/30 hover:bg-black/45 border border-white/20 text-[#FFFFFF] font-mono font-medium px-4 h-9 rounded-none transition-colors text-[10px] tracking-[0.06em] uppercase whitespace-nowrap"
                >
                  <span>Research Architecture</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
