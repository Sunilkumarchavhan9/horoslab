"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";

interface LandingHeroProps {
  onLaunchPrompt?: (params: unknown) => void;
  dark?: boolean;
}

const RESEARCH_PROGRAMS = [
  {
    index: "01",
    experiment: "MANIFOLD-001",
    name: "MANIFOLD",
    subtitle: "Spatial World Model",
    desc: "Persistent 3D world representations, geometry, and spatial reasoning.",
    href: "/research#manifold",
  },
  {
    index: "02",
    experiment: "IMPULSE-001",
    name: "IMPULSE",
    subtitle: "Robotic Intelligence",
    desc: "General-purpose robot skills, task planning, and cross-embodiment control.",
    href: "/research#impulse",
  },
  {
    index: "03",
    experiment: "PROBE-1-001",
    name: "PROBE-1",
    subtitle: "Humanoid Physical Model",
    desc: "Action-conditioned physical prediction, contact, forces, and failure risk.",
    href: "/research#probe-1",
  },
  {
    index: "04",
    experiment: "AEROPROBE-1-001",
    name: "AEROPROBE-1",
    subtitle: "Aerodynamics World Model",
    desc: "Aerodynamic field prediction, pressure, velocity, lift/drag, and uncertainty.",
    href: "/research#aeroprobe-1",
  },
];

export function LandingHero({}: LandingHeroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPaused(false);
    } else {
      video.pause();
      setIsPaused(true);
    }
  };

  return (
    <section className="relative w-full min-h-[92vh] pt-[84px] flex flex-col justify-between overflow-hidden bg-[#151515] text-[#F0EFE2]">
      {/* Full-Width Background Video */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
      >
        <source src="/herosection.video.mp4" type="video/mp4" />
        <source src="/video/humanoidrobo.mp4" type="video/mp4" />
      </video>

      {/* Dark Cinematic Scrim for Contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#151515]/80 via-[#151515]/45 to-[#151515] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#151515]/85 via-[#151515]/35 to-transparent pointer-events-none"
      />

      {/* Main Hero Content */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 lg:pt-28 pb-12 flex-1 flex flex-col justify-center">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#C8C7BA] mb-5">
            <span className="w-1.5 h-1.5 rounded-full horos-heatmap-line shrink-0" />
            <span>Frontier AI Research Lab &amp; Research Infrastructure</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[68px] font-medium tracking-tight leading-[1.04] text-[#F0EFE2] mb-6">
            Specialized World Models for the Physical World.
          </h1>

          <p className="text-base sm:text-lg text-[#C8C7BA] max-w-2xl leading-relaxed mb-8">
            HOROS is a frontier AI research lab developing spatial intelligence (MANIFOLD),
            embodied robotics (IMPULSE), humanoid physical prediction (PROBE-1), and
            aircraft aerodynamics (AEROPROBE-1)—backed by shared, reproducible research
            infrastructure.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/research"
              className="inline-flex items-center justify-center gap-2 bg-[#F0EFE2] hover:bg-white text-[#151515] font-mono font-semibold px-5 h-10 rounded-none transition-colors text-[11px] tracking-[0.06em] uppercase whitespace-nowrap"
            >
              <span>Explore Research</span>
              <ArrowRight size={13} strokeWidth={2.2} />
            </Link>

            <a
              href="https://cal.com/vegito"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-white/25 bg-[#151515]/60 backdrop-blur-md hover:bg-[#222222] text-[#F0EFE2] font-mono font-medium px-5 h-10 rounded-none transition-colors text-[11px] tracking-[0.06em] uppercase whitespace-nowrap"
            >
              <span>Partner With Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom 4-Program Research Index Bar */}
      <div className="relative z-10 w-full border-t border-white/15 bg-[#151515]/80 backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-2.5 border-b border-white/10">
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#888]">
              Active Research Programs
            </span>
            <button
              type="button"
              onClick={togglePlayback}
              aria-label={isPaused ? "Play background video" : "Pause background video"}
              className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#9a9a92] hover:text-[#F0EFE2] transition-colors cursor-pointer"
            >
              {isPaused ? <Play size={11} /> : <Pause size={11} />}
              <span>{isPaused ? "Play" : "Pause"}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {RESEARCH_PROGRAMS.map((program) => (
              <Link
                key={program.name}
                href={program.href}
                className="group py-5 sm:px-5 first:pl-0 last:pr-0 flex flex-col justify-between gap-2.5 hover:bg-white/[0.03] transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#7e7e76]">
                    {program.index} / {program.experiment}
                  </span>
                  <ArrowUpRight
                    size={14}
                    className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[15px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                      {program.name}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#9a9a92]">
                      {program.subtitle}
                    </span>
                  </div>
                  <p className="text-[12px] text-[#8e8e86] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                    {program.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
