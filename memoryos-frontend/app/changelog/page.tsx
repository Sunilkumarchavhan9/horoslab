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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end pb-14">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.1em] uppercase text-[#6f6f68] mb-2">
                    RESOURCES /
                  </div>
                  <h1 className="text-[34px] sm:text-[40px] font-normal tracking-tight text-[#FFFFFF] leading-none">
                    Changelog
                  </h1>
                </div>
                <p className="text-[16px] sm:text-[18px] leading-[1.45] text-[#FFFFFF] md:max-w-md md:justify-self-end font-normal">
                  What&apos;s new at HOROS Lab.{" "}
                  <span className="text-[#888]">
                    Releases across evaluations, training runs, governance, and world models.
                  </span>
                </p>
              </div>

              {/* Left-bordered Timeline Entries */}
              <div className="border-t border-l border-white/10 divide-y divide-white/10">
                {LAB_LOG_ENTRIES.map((entry) => (
                  <article
                    key={entry.id}
                    className="relative py-12 sm:py-14 pl-6 sm:pl-8 grid grid-cols-1 md:grid-cols-[170px_minmax(0,560px)] gap-4 md:gap-10"
                  >
                    {/* Square dot sitting directly on the left vertical border */}
                    <span
                      className="absolute -left-[3.5px] top-[54px] sm:top-[62px] w-[6px] h-[6px] bg-current text-[#FFFFFF]"
                      aria-hidden="true"
                    />

                    {/* Left Date */}
                    <div className="pt-1 font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68]">
                      {entry.date}
                    </div>

                    {/* Right Content */}
                    <div>
                      <h2 className="text-[22px] sm:text-[25px] font-normal tracking-tight text-[#FFFFFF] leading-[1.25]">
                        {entry.title}
                      </h2>
                      <p className="mt-4 text-[13.5px] sm:text-[14px] leading-[1.7] text-[#d6d6ce]">
                        {entry.summary}
                      </p>

                      <div className="mt-5 flex flex-col items-start gap-2">
                        {entry.href && (
                          <Link
                            href={entry.href}
                            className="group inline-flex items-center gap-1.5 text-[13px] font-normal text-[#FFFFFF] hover:text-white/75 transition-colors"
                          >
                            <span>{entry.linkLabel || "Read release note"}</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                          </Link>
                        )}
                        <Link
                          href="/blog/hctt256-stage3-benchmarks"
                          className="group inline-flex items-center gap-1.5 text-[13px] font-normal text-[#888] hover:text-[#FFFFFF] transition-colors"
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
