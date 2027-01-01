"use client";

import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { LandingNavbar } from "@/components/landing/landing-navbar";
import { LandingFooter } from "@/components/landing/landing-footer";
import { BlogCover } from "@/components/blog/blog-cover";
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
    <div className="horos-landing-root min-h-screen bg-[#f6f6f3] text-[#151515] dark:bg-[#151515] dark:text-[#FFFFFF] font-sans selection:bg-[#151515] selection:text-white dark:selection:bg-white dark:selection:text-[#151515] flex flex-col">
      <div className="relative z-[100]">
        <LandingNavbar />
      </div>

      <main className="horos-research-article flex-grow w-full pt-28 sm:pt-36 pb-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Centered Editorial Hero + Full-Bleed Cover (no boxes, no offset) */}
          <div className="max-w-[740px] mx-auto">
            <div className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#71717a] dark:text-[#737373] mb-4">
              <Link
                href="/blog"
                className="hover:text-[#111111] dark:hover:text-white transition-colors"
              >
                BLOG
              </Link>{" "}
              <span className="mx-1.5 opacity-50">/</span>
              <span>{note.category}</span>
            </div>

            <h1 className="text-[32px] sm:text-[42px] font-medium tracking-[-0.02em] text-[#111111] dark:text-[#FFFFFF] leading-[1.15]">
              {note.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-2.5 font-mono text-[11px] tracking-[0.06em] uppercase text-[#71717a] dark:text-[#737373]">
              <span>{note.date}</span>
              <span className="opacity-40">·</span>
              <span className="text-[#27272a] dark:text-[#d4d4d8]">
                SUNIL KUMAR CHAVHAN
              </span>
              <span className="opacity-40">·</span>
              <span>HOROS LAB</span>
            </div>

            {/* Clean centered cover image — zero border */}
            <div className="mt-8 mb-14">
              <BlogCover
                variant={note.coverVariant}
                title={note.coverTitle}
                subtitle={note.coverSubtitle}
              />
            </div>
          </div>

          {/* Sticky Left Contents + Centered Prose Body */}
          <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,740px)] lg:justify-center gap-10 lg:gap-14">
            <aside className="hidden lg:block">
              <div className="sticky top-28">
                <div className="text-[12px] font-medium text-[#111111] dark:text-[#FFFFFF] mb-3.5">
                  Contents
                </div>
                <nav className="flex flex-col space-y-2.5">
                  {tocItems.map((item) => {
                    const isActive = activeId === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className={`text-[12.5px] leading-snug transition-colors ${
                          isActive
                            ? "text-[#111111] dark:text-[#FFFFFF] font-medium"
                            : "text-[#71717a] dark:text-[#6b6b6b] hover:text-[#111111] dark:hover:text-[#d4d4d8]"
                        }`}
                      >
                        {item.label}
                      </a>
                    );
                  })}
                </nav>
              </div>
            </aside>

            <article className="min-w-0">
              <p className="text-[#3f3f46] dark:text-[#a1a1aa] text-[15.5px] leading-[1.8] mb-11">
                {note.summary}
              </p>

              <div className="space-y-12">
                {note.sections.map((section, idx) => (
                  <section
                    key={section.heading}
                    id={`sec-${idx}`}
                    className="scroll-mt-28 space-y-4"
                  >
                    <h2 className="text-[21px] sm:text-[24px] font-semibold text-[#111111] dark:text-[#FFFFFF] tracking-[-0.015em] leading-[1.3]">
                      {section.heading}
                    </h2>
                    {section.paragraphs.map((p, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-[#3f3f46] dark:text-[#a1a1aa] text-[15.5px] leading-[1.8]"
                      >
                        {p}
                      </p>
                    ))}
                    {section.codeBlock && (
                      <pre className="p-4 border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.04] text-[#27272a] dark:text-[#e4e4e7] font-mono text-[12.5px] overflow-x-auto leading-relaxed">
                        {section.codeBlock}
                      </pre>
                    )}
                    {section.metrics && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                        {section.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="p-4 border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.02]"
                          >
                            <div className="font-mono text-[10.5px] text-[#71717a] dark:text-[#737373] uppercase tracking-wide">
                              {m.label}
                            </div>
                            <div className="mt-1 font-mono text-xl font-medium text-[#111111] dark:text-[#FFFFFF]">
                              {m.value}
                            </div>
                            {m.note && (
                              <div className="mt-1 text-[12px] text-[#52525b] dark:text-[#888]">
                                {m.note}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                ))}

                {note.showBenchmarks && (() => {
                  const metricDefs: {
                    label: string;
                    key: keyof BenchmarkRow;
                    higherIsBetter: boolean;
                  }[] = [
                    { label: "H1 State MSE", key: "h1StateMse", higherIsBetter: false },
                    { label: "H5 State MSE", key: "h5StateMse", higherIsBetter: false },
                    { label: "H20 State MSE", key: "h20StateMse", higherIsBetter: false },
                    { label: "Wrench H1 MSE", key: "h1WrenchMse", higherIsBetter: false },
                    { label: "Contact Macro-F1", key: "macroF1", higherIsBetter: true },
                    { label: "Friction R²", key: "frictionR2", higherIsBetter: true },
                    { label: "Mass R²", key: "massR2", higherIsBetter: true },
                    { label: "OOD AUROC", key: "oodAuroc", higherIsBetter: true },
                    { label: "ECE", key: "ece", higherIsBetter: false },
                  ];

                  const parseNum = (v: string) => {
                    const n = Number(v);
                    return Number.isFinite(n) ? n : null;
                  };

                  return (
                    <>
                      <section id="sec-benchmarks" className="scroll-mt-28 pt-2 space-y-5">
                        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                          <div>
                            <h2 className="text-[21px] sm:text-[24px] font-semibold text-[#111111] dark:text-[#FFFFFF] tracking-[-0.015em]">
                              3. Stage 3 Validation Comparison
                            </h2>
                            <p className="mt-1 text-[11px] font-mono text-[#71717a] dark:text-[#737373]">
                              SPLIT: STAGE3_VAL (100 EPISODES / 2,500 WINDOWS) · UNCALIBRATED_PRETRAINING
                            </p>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {TASK_LABELS.map((item) => {
                              const active = task === item.id;
                              return (
                                <button
                                  key={item.id}
                                  type="button"
                                  onClick={() => setTask(item.id)}
                                  style={
                                    active
                                      ? {
                                          background:
                                            "linear-gradient(135deg, #ecfccb 0%, #a3e635 100%)",
                                          color: "#0b0b0b",
                                          borderColor: "rgba(255,255,255,0.8)",
                                          boxShadow:
                                            "0 0 12px rgba(163,230,53,0.28), inset 0 0 0 1px rgba(255,255,255,0.5)",
                                        }
                                      : undefined
                                  }
                                  className={`px-2.5 py-1 border font-mono text-[11px] transition-colors cursor-pointer whitespace-nowrap ${
                                    active
                                      ? "font-semibold"
                                      : "border-black/15 dark:border-white/15 text-[#52525b] dark:text-[#d4d4d8] hover:text-[#111111] dark:hover:text-[#FFFFFF]"
                                  }`}
                                >
                                  {item.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Best / Second best legend (crystal white + light green matching HCTT-256 Stage 3 cover) */}
                        <div className="flex items-center gap-3 font-mono text-[11px]">
                          <span
                            className="px-2 py-0.5 font-semibold"
                            style={{
                              background:
                                "linear-gradient(135deg, #ecfccb 0%, #a3e635 100%)",
                              color: "#0b0b0b",
                              boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.65)",
                            }}
                          >
                            Best
                          </span>
                          <span className="underline underline-offset-4 decoration-[#bef264] text-[#111111] dark:text-white">
                            Second best
                          </span>
                        </div>

                        {/* Prime Intellect–style wide transposed table (metrics as rows, PROBE-1 HCTT-256 checkpoints as columns) */}
                        <div className="overflow-x-auto -mx-2 px-2">
                          <table className="w-full min-w-[660px] text-left border-collapse font-mono text-[12.5px]">
                            <thead>
                              <tr className="border-b border-black/15 dark:border-white/15">
                                <th className="py-3.5 pr-4 font-medium text-[#111111] dark:text-white w-[220px]">
                                  Benchmark / Metric
                                </th>
                                {rows.map((r) => {
                                  const isPrimary = r.model.includes("Exp 3B");
                                  const shortLabel = r.model.includes("Exp 3B")
                                    ? "PROBE-1 (Exp 3B)"
                                    : r.model.includes("Exp 3A")
                                    ? "HCTT-256 Exp 3A"
                                    : r.model.includes("Exp 2")
                                    ? "HCTT-256 Exp 2"
                                    : "HCTT-256 v1";
                                  return (
                                    <th
                                      key={`${r.model}-${r.task}`}
                                      style={
                                        isPrimary
                                          ? {
                                              background:
                                                "linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(163,230,53,0.16) 100%)",
                                              borderTop: "1px solid rgba(236,252,203,0.65)",
                                            }
                                          : undefined
                                      }
                                      className="py-3.5 px-3 text-center font-semibold tracking-tight text-[#111111] dark:text-white"
                                    >
                                      {shortLabel}
                                    </th>
                                  );
                                })}
                              </tr>
                              {/* Sub-row matching Prime Intellect's "Active / total parameters" row */}
                              <tr className="border-b border-black/12 dark:border-white/12 bg-black/[0.02] dark:bg-white/[0.02]">
                                <td className="py-2 pr-4 font-sans text-[11.5px] text-[#71717a] dark:text-[#a1a1aa]">
                                  Checkpoint / Epoch
                                </td>
                                {rows.map((r) => {
                                  const isPrimary = r.model.includes("Exp 3B");
                                  return (
                                    <td
                                      key={`cp-${r.model}-${r.task}`}
                                      style={
                                        isPrimary
                                          ? {
                                              background:
                                                "linear-gradient(90deg, rgba(255,255,255,0.05) 0%, rgba(163,230,53,0.08) 50%, rgba(255,255,255,0.05) 100%)",
                                            }
                                          : undefined
                                      }
                                      className="py-2 px-3 text-center text-[10.5px] text-[#71717a] dark:text-[#a1a1aa]"
                                    >
                                      {r.checkpoint}
                                    </td>
                                  );
                                })}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-black/10 dark:divide-white/12">
                              {metricDefs.map((m) => {
                                const vals = rows.map((r) => parseNum(String(r[m.key])));
                                const validNums = vals
                                  .filter((v): v is number => v !== null)
                                  .sort((a, b) => (m.higherIsBetter ? b - a : a - b));
                                const bestVal = validNums[0] ?? null;
                                const secondVal =
                                  validNums.find((v) => v !== bestVal) ?? null;

                                return (
                                  <tr key={m.key}>
                                    <td className="py-3 pr-4 font-sans text-[13px] font-medium text-[#111111] dark:text-white">
                                      {m.label}
                                    </td>
                                    {rows.map((r, cIdx) => {
                                      const raw = String(r[m.key]);
                                      const num = vals[cIdx];
                                      const isPrimary = r.model.includes("Exp 3B");
                                      const isBest = num !== null && bestVal !== null && num === bestVal;
                                      const isSecond =
                                        !isBest &&
                                        num !== null &&
                                        secondVal !== null &&
                                        num === secondVal;

                                      return (
                                        <td
                                          key={`${m.key}-${r.model}`}
                                          style={
                                            isPrimary
                                              ? {
                                                  background:
                                                    "linear-gradient(90deg, rgba(255,255,255,0.04) 0%, rgba(163,230,53,0.07) 50%, rgba(255,255,255,0.04) 100%)",
                                                }
                                              : undefined
                                          }
                                          className="py-3 px-3 text-center tabular-nums"
                                        >
                                          {isBest ? (
                                            <span
                                              className="inline-block px-2 py-0.5 font-semibold"
                                              style={{
                                                background:
                                                  "linear-gradient(135deg, #ecfccb 0%, #a3e635 100%)",
                                                color: "#0b0b0b",
                                                boxShadow:
                                                  "inset 0 0 0 1px rgba(255,255,255,0.65)",
                                              }}
                                            >
                                              {raw}
                                            </span>
                                          ) : isSecond ? (
                                            <span className="underline underline-offset-4 decoration-[#bef264] text-[#111111] dark:text-white">
                                              {raw}
                                            </span>
                                          ) : (
                                            <span className="text-[#52525b] dark:text-[#d4d4d8]">
                                              {raw}
                                            </span>
                                          )}
                                        </td>
                                      );
                                    })}
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </section>

                      <section id="sec-log" className="scroll-mt-28 pt-2 space-y-4">
                        <h2 className="text-[21px] sm:text-[24px] font-semibold text-[#111111] dark:text-[#FFFFFF] tracking-[-0.015em]">
                          4. Milestone Lab Log
                        </h2>
                        <div className="divide-y divide-black/10 dark:divide-white/10">
                          {LAB_LOG_ENTRIES.map((entry) => (
                            <div key={entry.id} className="py-5">
                              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5 font-mono text-[11px]">
                                <span className="text-[#52525b] dark:text-[#a1a1aa]">
                                  {entry.date} / {entry.tag}
                                </span>
                                <span className="text-[#71717a] dark:text-[#737373]">
                                  {entry.status}
                                </span>
                              </div>
                              <div className="text-[16px] font-semibold text-[#111111] dark:text-[#FFFFFF]">
                                {entry.title}
                              </div>
                              <p className="mt-1.5 text-[14.5px] text-[#3f3f46] dark:text-[#a1a1aa] leading-[1.75]">
                                {entry.summary}
                              </p>
                            </div>
                          ))}
                        </div>
                      </section>
                    </>
                  );
                })()}
              </div>

              {/* Authors & Share Footer */}
              <div className="mt-16 pt-6 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#71717a] dark:text-[#737373] mb-1">
                    AUTHORS
                  </div>
                  <div className="text-[14px] text-[#111111] dark:text-[#FFFFFF]">
                    Sunil Kumar Chavhan · HOROS Lab
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {note.externalAction && (
                    <Link
                      href={note.externalAction.href}
                      className="inline-flex items-center gap-1 font-mono text-[11.5px] text-[#111111] dark:text-[#FFFFFF] hover:opacity-75"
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
                      className="inline-flex items-center gap-1 font-mono text-[11.5px] text-[#52525b] dark:text-[#888] hover:text-[#111111] dark:hover:text-[#FFFFFF]"
                    >
                      <span>{note.repoRef.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-black/15 dark:border-white/10 hover:border-black/30 dark:hover:border-white/25 font-mono text-[11px] text-[#52525b] dark:text-[#888] hover:text-[#111111] dark:hover:text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <Check className="w-3 h-3 text-[#0d9488] dark:text-[#2dd4bf]" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                    <span>{copied ? "Copied" : "Copy Link"}</span>
                  </button>
                </div>
              </div>
            </article>
          </div>

          {/* Related Articles */}
          <section className="mt-24 pt-10 border-t border-black/10 dark:border-white/10 max-w-[1000px] mx-auto">
            <div className="font-mono text-[10.5px] tracking-[0.1em] uppercase text-[#71717a] dark:text-[#737373] mb-6">
              RELATED ARTICLES
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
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
                  <div className="mt-3 font-mono text-[10.5px] tracking-[0.06em] uppercase text-[#71717a] dark:text-[#737373]">
                    {post.date}
                  </div>
                  <h3 className="mt-1 text-[14.5px] font-medium leading-snug text-[#111111] dark:text-[#FFFFFF] group-hover:opacity-75 transition-opacity">
                    {post.title}
                  </h3>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
