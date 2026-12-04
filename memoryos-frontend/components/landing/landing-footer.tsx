"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const FOOTER_COLUMNS = [
  {
    num: "01",
    heading: "MODELS",
    links: [
      { label: "MANIFOLD", href: "/research#manifold" },
      { label: "IMPULSE", href: "/research#impulse" },
      { label: "PROBE-1", href: "/research#probe-1" },
      { label: "AEROPROBE-1", href: "/research#aeroprobe-1" },
      { label: "ALL PROGRAMS", href: "/research" },
    ],
  },
  {
    num: "02",
    heading: "INFRASTRUCTURE",
    links: [
      { label: "DATA & GROUND TRUTH", href: "/research#data" },
      { label: "TRAINING & RL", href: "/horos#training" },
      { label: "SIMULATION", href: "/research#simulation" },
      { label: "ORCHESTRATION", href: "/horos#orchestration" },
      { label: "INFERENCE HARNESS", href: "/economics" },
    ],
  },
  {
    num: "03",
    heading: "RESEARCH",
    links: [
      { label: "RESEARCH THESIS", href: "/research" },
      { label: "EVALUATION PRINCIPLES", href: "/research#evaluation" },
      { label: "REPRODUCIBILITY", href: "/horos" },
      { label: "GOVERNANCE & SAFETY", href: "/security" },
    ],
  },
  {
    num: "04",
    heading: "LAB",
    links: [
      { label: "HOROS LAB", href: "/" },
      { label: "EARLY ACCESS", href: "#partner-with-horos" },
      { label: "PARTNER WITH US", href: "#partner-with-horos" },
      {
        label: "GITHUB",
        href: "https://github.com/Sunilkumarchavhan9/horoslab",
        external: true,
      },
    ],
  },
  {
    num: "05",
    heading: "LEGAL",
    links: [
      { label: "SECURITY", href: "/security" },
      { label: "PRIVACY POLICY", href: "/privacy" },
      { label: "TERMS OF SERVICE", href: "/terms" },
      { label: "DATA PROVENANCE", href: "/horos#lineage" },
    ],
  },
];

export function LandingFooter() {
  return (
    <footer className="relative w-full bg-[#151515] text-[#FFFFFF] font-sans overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10">
        <div className="lg:pl-[152px]">
          <div className="lg:px-10 flex flex-col gap-16">
            {/* Top Two-Column Action Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 border-y border-white/10 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
              <a
                href="#partner-with-horos"
                className="group py-6 sm:pr-8 flex items-center justify-between gap-4 transition-colors"
              >
                <span className="font-sans text-[18px] sm:text-[20px] font-normal text-[#FFFFFF] horos-heatmap-hover-text transition-colors duration-300">
                  Talk to our team
                </span>
                <ArrowRight
                  size={16}
                  className="text-[#FFFFFF] group-hover:translate-x-1 transition-transform"
                />
              </a>

              <Link
                href="/research"
                className="group py-6 sm:pl-8 flex items-center justify-between gap-4 transition-colors"
              >
                <span className="font-sans text-[18px] sm:text-[20px] font-normal text-[#FFFFFF] horos-heatmap-hover-text transition-colors duration-300">
                  Explore research
                </span>
                <ArrowRight
                  size={16}
                  className="text-[#FFFFFF] group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </div>

            {/* 5-Column Directory */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-10">
              {FOOTER_COLUMNS.map((col) => (
                <div
                  key={col.num}
                  className="flex flex-col justify-between gap-10"
                >
                  <div className="flex flex-col gap-4">
                    <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68]">
                      {col.heading}
                    </span>
                    <ul className="flex flex-col gap-2">
                      {col.links.map((item) => (
                        <li key={item.label}>
                          {item.external ? (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-mono text-[10px] tracking-[0.06em] uppercase text-[#d6d6ce] hover:text-[#FFFFFF] transition-colors"
                            >
                              {item.label}
                            </a>
                          ) : (
                            <Link
                              href={item.href}
                              className="font-mono text-[10px] tracking-[0.06em] uppercase text-[#d6d6ce] hover:text-[#FFFFFF] transition-colors"
                            >
                              {item.label}
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <span className="font-mono text-[10px] text-[#555550]">
                    {col.num}
                  </span>
                </div>
              ))}
            </div>

            {/* Oversized Subtle HOROS Wordmark */}
            <div className="group pt-4 select-none">
              <div className="font-sans font-semibold tracking-[0.14em] uppercase text-[clamp(64px,13vw,180px)] leading-[0.88] text-white/[0.08] horos-heatmap-hover-text transition-colors duration-500 cursor-default">
                HOROS
              </div>
            </div>

            {/* Bottom Legal Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68]">
              <span>
                © 2026 HOROS LAB. FRONTIER AI RESEARCH &amp; INFRASTRUCTURE.
              </span>
              <span>ALL RIGHTS RESERVED.</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
