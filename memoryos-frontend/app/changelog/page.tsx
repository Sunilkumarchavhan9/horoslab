"use client";

import React from "react";
import { LandingNavbar } from "@/components/landing/landing-navbar";
import { LandingFooter } from "@/components/landing/landing-footer";
import { LAB_LOG_ENTRIES } from "@/content/research/research-data";
import {
  HEATMAP_COLORS,
  HeatmapPixelStrip,
  PixelMatrixBackdrop,
  SplitPixelButton,
} from "@/components/editorial/heatmap-primitives";

export default function ChangelogPage() {
  return (
    <div className="horos-landing-root min-h-screen bg-white text-[#151515] dark:bg-[#151515] dark:text-[#F0EFE2] font-sans selection:bg-[#151515] selection:text-white dark:selection:bg-white dark:selection:text-[#151515] flex flex-col">
      <div className="relative z-[100]">
        <LandingNavbar />
      </div>

      <main className="horos-research-article flex-grow w-full pt-28 sm:pt-32 pb-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:pl-[152px]">
            <div className="lg:px-10">
              {/* Split Header with theme-aware animated diagonal dot-matrix texture */}
              <div className="relative border border-black/10 dark:border-white/10 bg-[#fafafa] dark:bg-[#101010] px-6 sm:px-10 py-12 mb-0 overflow-hidden">
                <PixelMatrixBackdrop tone="auto" className="opacity-70" />
                <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#71717a] dark:text-[#888] mb-3">
                      HOROS Lab Chronicle
                    </div>
                    <h1 className="text-[38px] sm:text-[46px] font-serif font-normal tracking-tight text-[#111111] dark:text-[#FFFFFF] leading-none">
                      Changelog
                    </h1>
                  </div>
                  <div className="md:max-w-md md:justify-self-end">
                    <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#27272a] dark:text-[#e5e5dc] font-normal">
                      A plain language record of engineering milestones across physical simulation, control stability, safety verification, and world model research.
                    </p>
                    <div className="mt-5">
                      <SplitPixelButton
                        href="/research/probe-1#qualification-appendix"
                        label="Open Probe One Equations"
                        variant="edge-bar"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Stepped heatmap rainbow pixel divider strip */}
              <HeatmapPixelStrip segments={48} height={8} />

              {/* Left-bordered editorial timeline entries */}
              <div className="border-x border-b border-black/10 dark:border-white/10 divide-y divide-black/10 dark:divide-white/10 bg-white dark:bg-[#131313]">
                {LAB_LOG_ENTRIES.map((entry, idx) => {
                  const accent = HEATMAP_COLORS[idx % HEATMAP_COLORS.length];
                  const chapterNum = String(idx + 1).padStart(2, "0");
                  return (
                    <article
                      key={entry.id}
                      className="relative py-12 sm:py-14 px-6 sm:px-10 grid grid-cols-1 md:grid-cols-[170px_minmax(0,660px)] gap-5 md:gap-10 transition-colors hover:bg-[#fafafa] dark:hover:bg-[#161616]"
                    >
                      {/* Heatmap square marker sitting directly on left border */}
                      <span
                        className="absolute -left-[3.5px] top-[56px] w-[6px] h-[6px]"
                        style={{ backgroundColor: accent }}
                        aria-hidden="true"
                      />

                      {/* Left index & date column */}
                      <div className="pt-1 flex flex-col gap-2">
                        <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.1em] text-[#111111] dark:text-[#FFFFFF]">
                          <span
                            className="inline-block w-2 h-2"
                            style={{ backgroundColor: accent }}
                            aria-hidden="true"
                          />
                          <span>/{chapterNum}</span>
                        </div>
                        <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#71717a] dark:text-[#888]">
                          {entry.date}
                        </div>
                        <div
                          className="font-mono text-[9.5px] tracking-[0.1em] uppercase"
                          style={{ color: accent }}
                        >
                          {entry.tag.replaceAll("_", " ")}
                        </div>
                      </div>

                      {/* Right narrative column (book-style prose) */}
                      <div>
                        <h2 className="text-[23px] sm:text-[26px] font-serif font-normal tracking-tight text-[#111111] dark:text-[#FFFFFF] leading-[1.28]">
                          {entry.title}
                        </h2>
                        <p className="mt-4 text-[14.5px] sm:text-[15px] leading-[1.82] text-[#3f3f46] dark:text-[#d6d6ce]">
                          {entry.summary}
                        </p>

                        {entry.metrics && entry.metrics.length > 0 && (
                          <div className="mt-6 flex flex-wrap gap-2">
                            {entry.metrics.map((metric) => (
                              <span
                                key={metric}
                                className="inline-flex items-center gap-1.5 border border-black/12 dark:border-white/12 bg-[#f4f4f5] dark:bg-[#0c0c0c] px-2.5 py-1 font-mono text-[10.5px] text-[#27272a] dark:text-[#e5e5dc]"
                              >
                                <span
                                  className="w-1.5 h-1.5"
                                  style={{ backgroundColor: accent }}
                                  aria-hidden="true"
                                />
                                {metric.replaceAll("_", " ")}
                              </span>
                            ))}
                          </div>
                        )}

                        {entry.href && (
                          <div className="mt-6">
                            <SplitPixelButton
                              href={entry.href}
                              label={entry.linkLabel || "Read research note"}
                              variant="chevron"
                            />
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
