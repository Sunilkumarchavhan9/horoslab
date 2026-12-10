"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LandingNavbar } from "@/components/landing/landing-navbar";
import { LandingFooter } from "@/components/landing/landing-footer";
import { LAB_LOG_ENTRIES } from "@/content/research/research-data";

export default function ChangelogPage() {
  return (
    <div className="horos-landing-root min-h-screen bg-[#151515] text-[#F0EFE2] font-sans selection:bg-white selection:text-[#151515] flex flex-col">
      <div className="relative z-[100]">
        <LandingNavbar dark />
      </div>

      <main className="horos-research-article flex-grow w-full pt-28 sm:pt-32 pb-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:pl-[152px]">
            <div className="lg:px-10">
              {/* Split Header */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end pb-12">
                <div>
                  <div className="font-mono text-[10.5px] tracking-[0.1em] uppercase text-[#6f6f68] mb-2">
                    RESOURCES /
                  </div>
                  <h1 className="text-4xl sm:text-5xl font-medium tracking-tight text-[#FFFFFF]">
                    Changelog
                  </h1>
                </div>
                <p className="text-[16px] sm:text-[18px] leading-snug text-[#d6d6ce] md:max-w-md md:justify-self-end">
                  What&apos;s new at HOROS Lab.{" "}
                  <span className="text-[#888]">
                    Releases across evaluations, training runs, governance, and world models.
                  </span>
                </p>
              </div>

              {/* Timeline Entries */}
              <div className="border-y border-white/10 divide-y divide-white/10">
                {LAB_LOG_ENTRIES.map((entry) => (
                  <article
                    key={entry.id}
                    className="py-10 sm:py-12 grid grid-cols-1 md:grid-cols-[200px_minmax(0,680px)] gap-4 md:gap-8"
                  >
                    {/* Left Date & Marker */}
                    <div className="flex items-start gap-3 pt-1.5 font-mono text-[10.5px] tracking-[0.08em] uppercase text-[#6f6f68]">
                      <span
                        className="mt-1 inline-block w-1.5 h-1.5 shrink-0 bg-current"
                        aria-hidden="true"
                      />
                      <div>
                        <div>{entry.date}</div>
                        <div className="mt-1 text-[9.5px] text-[#888]">{entry.tag}</div>
                      </div>
                    </div>

                    {/* Right Release Content */}
                    <div>
                      <h2 className="text-xl sm:text-[23px] font-medium tracking-tight text-[#FFFFFF] leading-snug">
                        {entry.title}
                      </h2>
                      <p className="mt-3.5 text-[14.5px] leading-[1.75] text-[#d6d6ce]">
                        {entry.summary}
                      </p>

                      {entry.metrics && entry.metrics.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {entry.metrics.map((m) => (
                            <span
                              key={m}
                              className="px-2 py-0.5 border border-white/10 font-mono text-[10.5px] text-[#888]"
                            >
                              {m}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="mt-5 flex flex-col items-start gap-2">
                        {entry.href && (
                          <Link
                            href={entry.href}
                            className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#FFFFFF] hover:text-white/75 transition-colors"
                          >
                            <span>{entry.linkLabel || "Read release note"}</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                          </Link>
                        )}
                        <Link
                          href="/blog/hctt256-stage3-benchmarks"
                          className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#888] hover:text-[#FFFFFF] transition-colors"
                        >
                          <span>View Stage 3 benchmarks</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
