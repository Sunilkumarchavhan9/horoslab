"use client";

import React, { use, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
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
  const rows = HCTT_STAGE3_BENCHMARKS.filter((r) => r.task === task);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#F0EFE2] font-sans selection:bg-[#a3e635] selection:text-black flex flex-col">
      <div className="relative z-[100]">
        <LandingNavbar dark />
      </div>

      <main className="flex-grow w-full pt-28 sm:pt-32 pb-24">
        <article className="max-w-4xl mx-auto px-5 sm:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[#7e7e76] hover:text-[#FFFFFF] transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Blog</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.06em] uppercase text-[#7e7e76] mb-4">
            <span className="text-[#a3e635]">{note.category}</span>
            <span>/</span>
            <span>{note.date}</span>
            <span>/</span>
            <span>{note.readTime}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-medium tracking-tight text-[#FFFFFF] leading-tight">
            {note.title}
          </h1>

          <p className="mt-4 text-[#C8C7BA] text-[15px] sm:text-[16px] leading-relaxed">
            {note.summary}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/10">
            <div className="flex flex-wrap gap-1.5">
              {note.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 border border-white/10 font-mono text-[11px] text-[#A0A098]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-4">
              {note.externalAction && (
                <Link
                  href={note.externalAction.href}
                  className="inline-flex items-center gap-1 font-mono text-[12px] text-[#a3e635] hover:text-[#bef264]"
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
                  className="inline-flex items-center gap-1 font-mono text-[12px] text-[#F0EFE2] hover:text-[#a3e635]"
                >
                  <span>{note.repoRef.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>

          <div className="mt-8 mb-10">
            <BlogCover
              variant={note.coverVariant}
              title={note.coverTitle}
              subtitle={note.coverSubtitle}
            />
          </div>

          <div className="space-y-10">
            {note.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-lg sm:text-xl font-medium text-[#FFFFFF] tracking-tight">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-[#C8C7BA] text-[14.5px] sm:text-[15px] leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
                {section.codeBlock && (
                  <pre className="p-4 border border-white/10 bg-[#111111] text-[#a3e635] font-mono text-[12px] overflow-x-auto leading-relaxed">
                    {section.codeBlock}
                  </pre>
                )}
                {section.metrics && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {section.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="p-4 border border-white/10 bg-[#111111]"
                      >
                        <div className="font-mono text-[11px] text-[#7e7e76] uppercase">
                          {m.label}
                        </div>
                        <div className="mt-1 font-mono text-xl font-semibold text-[#a3e635]">
                          {m.value}
                        </div>
                        {m.note && (
                          <div className="mt-1 text-[12px] text-[#9A9A92]">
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
                <section className="pt-4 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                    <div>
                      <h2 className="text-lg sm:text-xl font-medium text-[#FFFFFF]">
                        3. Stage 3 Validation Comparison
                      </h2>
                      <p className="mt-1 text-[11.5px] font-mono text-[#7e7e76]">
                        SPLIT: STAGE3_VAL (100 EPISODES / 2,500 WINDOWS) · STATUS: UNCALIBRATED_PRETRAINING
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {TASK_LABELS.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setTask(item.id)}
                          className={`px-3 py-1 border font-mono text-[11px] transition-colors cursor-pointer ${
                            task === item.id
                              ? "border-[#a3e635] bg-[#a3e635]/10 text-[#a3e635]"
                              : "border-white/10 text-[#A0A098] hover:border-white/25 hover:text-[#FFFFFF]"
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="border border-white/10 overflow-x-auto bg-[#111111]">
                    <table className="w-full text-left border-collapse font-mono text-[12px]">
                      <thead>
                        <tr className="border-b border-white/10 text-[#7e7e76] bg-[#161616]">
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
                            className="border-b border-white/5 last:border-b-0 hover:bg-white/[0.02]"
                          >
                            <td className="py-3 px-4">
                              <div className="text-[#FFFFFF] font-medium">{r.model}</div>
                              <div className="text-[10.5px] text-[#7e7e76]">{r.checkpoint}</div>
                            </td>
                            <td className="py-3 px-3 text-[#C8C7BA]">{r.h1StateMse}</td>
                            <td className="py-3 px-3 text-[#C8C7BA]">{r.h5StateMse}</td>
                            <td className="py-3 px-3 text-[#C8C7BA]">{r.h20StateMse}</td>
                            <td className="py-3 px-3 text-[#C8C7BA]">{r.h1WrenchMse}</td>
                            <td className="py-3 px-3 text-[#C8C7BA]">{r.macroF1}</td>
                            <td className="py-3 px-3 text-[#C8C7BA]">{r.frictionR2}</td>
                            <td className="py-3 px-3 text-[#C8C7BA]">{r.massR2}</td>
                            <td className="py-3 px-3 text-[#a3e635]">{r.oodAuroc}</td>
                            <td className="py-3 px-3 text-[#C8C7BA]">{r.ece}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                <section className="pt-4 space-y-4">
                  <h2 className="text-lg sm:text-xl font-medium text-[#FFFFFF]">
                    4. Milestone Lab Log
                  </h2>
                  <div className="border border-white/10 bg-[#111111] divide-y divide-white/10">
                    {LAB_LOG_ENTRIES.map((entry) => (
                      <div key={entry.id} className="p-4 sm:p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5 font-mono text-[11px]">
                          <span className="text-[#a3e635]">
                            {entry.date} / {entry.tag}
                          </span>
                          <span className="text-[#7e7e76]">{entry.status}</span>
                        </div>
                        <div className="text-[15px] font-medium text-[#FFFFFF]">
                          {entry.title}
                        </div>
                        <p className="mt-1 text-[13px] text-[#A0A098] leading-relaxed">
                          {entry.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </>
            )}
          </div>
        </article>
      </main>

      <LandingFooter />
    </div>
  );
}
