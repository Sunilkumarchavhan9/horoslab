import React from "react";
import { LandingNavbar } from "@/components/landing/landing-navbar";
import {
  CornerNodeBox,
  HeatmapPixelStrip,
  PixelMatrixBackdrop,
  SplitPixelButton,
} from "@/components/editorial/heatmap-primitives";
import {
  RESEARCH_MODELS,
  RESEARCH_PRINCIPLES,
} from "@/content/research/models-catalogue";

export default function ModelsCataloguePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0d0d0d] text-[#111111] dark:text-[#FFFFFF] font-sans">
      <LandingNavbar />

      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24">
        {/* Header */}
        <div className="relative border border-black/10 dark:border-white/10 bg-[#fafafa] dark:bg-[#0a0a0c] overflow-hidden mb-12">
          <PixelMatrixBackdrop tone="auto" className="opacity-65" />
          <HeatmapPixelStrip segments={48} height={4} />
          <div className="relative z-10 p-6 sm:p-10 max-w-[740px]">
            <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#71717a] dark:text-[#8e8e86] mb-3">
              HOROS Research Catalogue
            </div>
            <h1 className="font-serif text-[36px] sm:text-[48px] leading-[1.08] font-normal tracking-tight text-[#111111] dark:text-[#FFFFFF]">
              Four Distinct Research Programs
            </h1>
            <p className="mt-4 text-[15px] leading-[1.68] text-[#3f3f46] dark:text-[#d6d6ce]">
              Each HOROS program addresses a separate scientific problem across spatial intelligence, generalist robotics, humanoid prediction, and aerospace engineering. Development statuses reflect actual current maturity rather than future targets.
            </p>
          </div>
        </div>

        {/* Principles Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-black/10 dark:border-white/10 divide-y sm:divide-y-0 sm:divide-x divide-black/10 dark:divide-white/10 bg-[#fafafa] dark:bg-[#0f0f0f] mb-12">
          {RESEARCH_PRINCIPLES.map((p) => (
            <div key={p.title} className="p-5 flex items-start gap-3">
              <span className="mt-1.5 w-1.5 h-1.5 shrink-0" style={{ backgroundColor: p.color }} />
              <div>
                <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#111111] dark:text-[#FFFFFF]">
                  {p.title}
                </div>
                <p className="mt-1 text-[12px] leading-[1.5] text-[#52525b] dark:text-[#8e8e86]">
                  {p.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 4-Model Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {RESEARCH_MODELS.map((model) => (
            <CornerNodeBox
              key={model.id}
              label={`${model.id} · ${model.category}`}
              badge={model.statusLabel}
              accentColor={model.accentColor}
              withMatrix
            >
              <div className="p-6 sm:p-7 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-3">
                  <h2 className="font-serif text-[26px] leading-[1.18] font-normal text-[#111111] dark:text-[#FFFFFF]">
                    {model.title}
                  </h2>
                  <p className="text-[13.5px] leading-[1.65] text-[#3f3f46] dark:text-[#d6d6ce]">
                    {model.summary}
                  </p>
                  <div className="pt-2 border-t border-black/10 dark:border-white/10">
                    <div className="font-mono text-[9.5px] tracking-[0.08em] uppercase text-[#71717a] dark:text-[#8e8e86] mb-1">
                      Central Research Question
                    </div>
                    <p className="font-serif text-[16px] leading-[1.4] text-[#111111] dark:text-[#FFFFFF]">
                      {model.centralQuestion}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {model.cardCapabilities.map((cap) => (
                      <span
                        key={cap}
                        className="px-2 py-0.5 border border-black/12 dark:border-white/15 bg-[#fafafa] dark:bg-[#141414] font-mono text-[9.5px] text-[#52525b] dark:text-[#b5b5ac]"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <SplitPixelButton
                    href={`/models/${model.slug}`}
                    label={model.slug === "probe-1-001" ? "Read Research" : "Explore Model"}
                    variant="chevron"
                  />
                </div>
              </div>
            </CornerNodeBox>
          ))}
        </div>

        {/* How the four programs fit together */}
        <section className="border border-black/10 dark:border-white/10 bg-white dark:bg-[#101010] overflow-x-auto">
          <div className="px-6 py-4 border-b border-black/10 dark:border-white/10 font-mono text-[10px] tracking-[0.12em] uppercase text-[#71717a] dark:text-[#8e8e86]">
            How the Four Programs Fit Together
          </div>
          <table className="w-full text-left font-mono text-[12px]">
            <thead className="border-b border-black/10 dark:border-white/10 text-[10px] uppercase tracking-[0.08em] text-[#71717a] dark:text-[#8e8e86]">
              <tr>
                <th className="px-6 py-3 font-medium">Model</th>
                <th className="px-6 py-3 font-medium">Research Domain</th>
                <th className="px-6 py-3 font-medium">Primary Intelligence</th>
                <th className="px-6 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 dark:divide-white/10">
              {RESEARCH_MODELS.map((m) => (
                <tr key={m.id}>
                  <td className="px-6 py-3.5 font-semibold" style={{ color: m.accentColor }}>
                    {m.name}
                  </td>
                  <td className="px-6 py-3.5 text-[#27272a] dark:text-[#d6d6ce]">{m.category}</td>
                  <td className="px-6 py-3.5 text-[#52525b] dark:text-[#a8a89f]">{m.centralQuestion}</td>
                  <td className="px-6 py-3.5 text-[#27272a] dark:text-[#d6d6ce]">{m.statusLabel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}
