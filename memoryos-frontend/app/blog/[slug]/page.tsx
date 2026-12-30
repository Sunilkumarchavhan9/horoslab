"use client";

import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { LandingNavbar } from "@/components/landing/landing-navbar";
import { LandingFooter } from "@/components/landing/landing-footer";
import { BlogCover } from "@/components/blog/blog-cover";
import {
  HeatmapPixelStrip,
  PixelMatrixBackdrop,
} from "@/components/editorial/heatmap-primitives";
import {
  HCTT_STAGE3_BENCHMARKS,
  LAB_LOG_ENTRIES,
  RESEARCH_NOTES,
  type BenchmarkRow,
} from "@/content/research/research-data";

type TaskFilter = BenchmarkRow["task"];

const TASK_LABELS: { id: TaskFilter; label: string }[] = [
  { id: "aggregate", label: "Aggregate (100 ep)" },
  { id: "compliant_prelift", label: "compliant_prelift (50 ep)" },
  { id: "peg_in_hole", label: "peg_in_hole (50 ep)" },
];

export default function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const note = RESEARCH_NOTES.find((n) => n.slug === slug);
  if (!note) notFound();

  const [task, setTask] = useState<TaskFilter>("aggregate");
  const [activeId, setActiveId] = useState<string>("sec-0");
  const [copied, setCopied] = useState(false);

  const tocItems = [
    ...note.sections.map((s, idx) => ({ id: `sec-${idx}`, label: s.heading })),
    ...(note.showBenchmarks
      ? [
          { id: "sec-benchmarks", label: "3. Stage 3 Validation Comparison" },
          { id: "sec-log", label: "4. Milestone Lab Log" },
        ]
      : []),
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );
    for (const item of tocItems) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [slug]);

  const rows = HCTT_STAGE3_BENCHMARKS.filter((r) => r.task === task);
  const related = RESEARCH_NOTES.filter((n) => n.slug !== note.slug).slice(0, 3);

  const handleCopy = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="horos-landing-root min-h-screen bg-white text-[#151515] dark:bg-[#151515] dark:text-[#F0EFE2] font-sans selection:bg-[#151515] selection:text-white dark:selection:bg-white dark:selection:text-[#151515] flex flex-col">
      <div className="relative z-[100]">
        <LandingNavbar />
      </div>

      <main className="horos-research-article flex-grow w-full pt-28 sm:pt-32 pb-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:pl-[152px]">
            <div className="lg:px-10">
              {/* Centered Header & Cover aligned with article column */}
          <div className="max-w-[680px] mx-auto">
            <div className="relative border border-black/10 dark:border-white/10 bg-[#fafafa] dark:bg-[#101010] px-5 py-6 overflow-hidden">
              <PixelMatrixBackdrop tone="auto" className="opacity-65" />
              <div className="relative z-10">
                <div className="font-mono text-[10.5px] tracking-[0.1em] uppercase text-[#71717a] dark:text-[#888] mb-3">
                  BLOG / {note.category}
                </div>

                <h1 className="text-2xl sm:text-4xl font-serif font-normal tracking-tight text-[#111111] dark:text-[#FFFFFF] leading-[1.18]">
                  {note.title}
                </h1>

                <div className="mt-3.5 flex flex-wrap items-center gap-2 font-mono text-[10.5px] tracking-[0.06em] uppercase text-[#71717a] dark:text-[#888]">
                  <span>{note.date}</span>
                  <span>·</span>
                  <span>SUNIL KUMAR CHAVHAN</span>
                  <span>·</span>
                  <span>HOROS LAB</span>
                </div>
              </div>
            </div>
            <HeatmapPixelStrip segments={36} height={6} />

            <div className="mt-6 mb-12">
              <BlogCover
                variant={note.coverVariant}
                title={note.coverTitle}
                subtitle={note.coverSubtitle}
              />
            </div>
          </div>

          {/* Sticky Contents Sidebar + Article Body */}
          <div className="grid grid-cols-1 lg:grid-cols-[190px_minmax(0,680px)] lg:justify-center gap-10 lg:gap-12">
            {/* Left Sticky Contents */}
            <aside className="hidden lg:block">
              <div className="sticky top-28">
                <div className="text-[11px] font-medium text-[#6f6f68] mb-3">
                  Contents
                </div>
                <nav className="flex flex-col space-y-2">
                  {tocItems.map((item) => {
                    const isActive = activeId === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className={`text-[12px] leading-snug transition-colors ${
                          isActive
                            ? "text-[#FFFFFF] font-medium"
                            : "text-[#6f6f68] hover:text-[#d6d6ce]"
                        }`}
                      >
                        {item.label}
                      </a>
                    );
                  })}
                </nav>
              </div>
            </aside>

            {/* Right Article Body */}
            <article className="min-w-0">
              <p className="text-[#d6d6ce] text-[15px] leading-[1.75] mb-10">
                {note.summary}
              </p>

              <div className="space-y-10">
                {note.sections.map((section, idx) => (
                  <section
                    key={section.heading}
                    id={`sec-${idx}`}
                    className="scroll-mt-28 space-y-4"
                  >
                    <h2 className="text-[19px] sm:text-[21px] font-medium text-[#FFFFFF] tracking-tight">
                      {section.heading}
                    </h2>
                    {section.paragraphs.map((p, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-[#d6d6ce] text-[14.5px] leading-[1.75]"
                      >
                        {p}
                      </p>
                    ))}
                    {section.codeBlock && (
                      <pre className="p-4 border border-white/10 bg-[#0b0b0b] text-[#d6d6ce] font-mono text-[12px] overflow-x-auto leading-relaxed">
                        {section.codeBlock}
                      </pre>
                    )}
                    {section.metrics && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                        {section.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="p-4 border border-white/10 bg-[#0b0b0b]"
                          >
                            <div className="font-mono text-[10.5px] text-[#6f6f68] uppercase tracking-wide">
                              {m.label}
                            </div>
                            <div className="mt-1 font-mono text-xl font-medium text-[#FFFFFF]">
                              {m.value}
                            </div>
                            {m.note && (
                              <div className="mt-1 text-[12px] text-[#888]">
                                {m.note}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                ))}

                {note.showBenchmarks && (
                  <>
                    <section id="sec-benchmarks" className="scroll-mt-28 pt-2 space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                        <div>
                          <h2 className="text-[19px] sm:text-[21px] font-medium text-[#FFFFFF]">
                            3. Stage 3 Validation Comparison
                          </h2>
                          <p className="mt-1 text-[11px] font-mono text-[#6f6f68]">
                            SPLIT: STAGE3_VAL (100 EPISODES / 2,500 WINDOWS) · UNCALIBRATED_PRETRAINING
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {TASK_LABELS.map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setTask(item.id)}
                              className={`px-2.5 py-1 border font-mono text-[11px] transition-colors cursor-pointer ${
                                task === item.id
                                  ? "bg-white text-[#151515] border-white"
                                  : "bg-[#151515] border-white/10 text-[#888] hover:text-[#FFFFFF]"
                              }`}
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="border border-white/10 overflow-x-auto bg-[#0b0b0b]">
                        <table className="w-full text-left border-collapse font-mono text-[12px]">
                          <thead>
                            <tr className="border-b border-white/10 text-[#6f6f68] bg-[#121212]">
                              <th className="py-3 px-4">Model / Run</th>
                              <th className="py-3 px-3">H1 MSE</th>
                              <th className="py-3 px-3">H5 MSE</th>
                              <th className="py-3 px-3">H20 MSE</th>
                              <th className="py-3 px-3">Wrench H1</th>
                              <th className="py-3 px-3">Macro-F1</th>
                              <th className="py-3 px-3">Friction R²</th>
                              <th className="py-3 px-3">Mass R²</th>
                              <th className="py-3 px-3">OOD AUROC</th>
                              <th className="py-3 px-3">ECE</th>
                            </tr>
                          </thead>
                          <tbody>
                            {rows.map((r) => (
                              <tr
                                key={`${r.model}-${r.task}`}
                                className="border-b border-white/10 last:border-b-0 hover:bg-white/[0.02]"
                              >
                                <td className="py-3 px-4">
                                  <div className="text-[#FFFFFF] font-medium">{r.model}</div>
                                  <div className="text-[10.5px] text-[#6f6f68]">{r.checkpoint}</div>
                                </td>
                                <td className="py-3 px-3 text-[#d6d6ce]">{r.h1StateMse}</td>
                                <td className="py-3 px-3 text-[#d6d6ce]">{r.h5StateMse}</td>
                                <td className="py-3 px-3 text-[#d6d6ce]">{r.h20StateMse}</td>
                                <td className="py-3 px-3 text-[#d6d6ce]">{r.h1WrenchMse}</td>
                                <td className="py-3 px-3 text-[#d6d6ce]">{r.macroF1}</td>
                                <td className="py-3 px-3 text-[#d6d6ce]">{r.frictionR2}</td>
                                <td className="py-3 px-3 text-[#d6d6ce]">{r.massR2}</td>
                                <td className="py-3 px-3 text-[#2dd4bf]">{r.oodAuroc}</td>
                                <td className="py-3 px-3 text-[#d6d6ce]">{r.ece}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </section>

                    <section id="sec-log" className="scroll-mt-28 pt-2 space-y-4">
                      <h2 className="text-[19px] sm:text-[21px] font-medium text-[#FFFFFF]">
                        4. Milestone Lab Log
                      </h2>
                      <div className="border border-white/10 bg-[#0b0b0b] divide-y divide-white/10">
                        {LAB_LOG_ENTRIES.map((entry) => (
                          <div key={entry.id} className="p-4 sm:p-5">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5 font-mono text-[11px]">
                              <span className="text-[#d6d6ce]">
                                {entry.date} / {entry.tag}
                              </span>
                              <span className="text-[#6f6f68]">{entry.status}</span>
                            </div>
                            <div className="text-[15px] font-medium text-[#FFFFFF]">
                              {entry.title}
                            </div>
                            <p className="mt-1 text-[13px] text-[#888] leading-relaxed">
                              {entry.summary}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>
                  </>
                )}
              </div>

              {/* Authors & Share Footer */}
              <div className="mt-14 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-1">
                    AUTHORS
                  </div>
                  <div className="text-[13.5px] text-[#FFFFFF]">
                    Sunil Kumar Chavhan · HOROS Lab
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {note.externalAction && (
                    <Link
                      href={note.externalAction.href}
                      className="inline-flex items-center gap-1 font-mono text-[11.5px] text-[#FFFFFF] hover:text-white/75"
                    >
                      <span>{note.externalAction.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                  {note.repoRef && (
                    <Link
                      href={note.repoRef.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11.5px] text-[#888] hover:text-[#FFFFFF]"
                    >
                      <span>{note.repoRef.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-white/10 hover:border-white/25 font-mono text-[11px] text-[#888] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-3 h-3 text-[#2dd4bf]" /> : <Copy className="w-3 h-3" />}
                    <span>{copied ? "Copied" : "Copy Link"}</span>
                  </button>
                </div>
              </div>
            </article>
          </div>

          {/* Related Articles */}
          <section className="mt-20 pt-10 border-t border-white/10">
            <div className="font-mono text-[10.5px] tracking-[0.1em] uppercase text-[#6f6f68] mb-5">
              RELATED ARTICLES
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col"
                >
                  <div className="transition-transform duration-300 group-hover:scale-[1.01]">
                    <BlogCover
                      variant={post.coverVariant}
                      title={post.coverTitle}
                      subtitle={post.coverSubtitle}
                    />
                  </div>
                  <div className="mt-3 font-mono text-[10.5px] tracking-[0.06em] uppercase text-[#6f6f68]">
                    {post.date}
                  </div>
                  <h3 className="mt-1 text-[14.5px] font-medium leading-snug text-[#FFFFFF] group-hover:text-white/75 transition-colors">
                    {post.title}
                  </h3>
                </Link>
              ))}
            </div>
          </section>
            </div>
          </div>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
