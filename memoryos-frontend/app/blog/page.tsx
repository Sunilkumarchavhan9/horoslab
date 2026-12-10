"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LandingNavbar } from "@/components/landing/landing-navbar";
import { LandingFooter } from "@/components/landing/landing-footer";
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

export default function BlogPage() {
  const [task, setTask] = useState<TaskFilter>("aggregate");
  const rows = HCTT_STAGE3_BENCHMARKS.filter((r) => r.task === task);

  return (
    <div className="min-h-screen bg-[#151515] text-[#F0EFE2] font-sans selection:bg-[#a3e635] selection:text-black flex flex-col">
      <div className="relative z-[100]">
        <LandingNavbar dark />
      </div>

      <main className="flex-grow w-full pt-28 sm:pt-32 pb-24">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="mb-12 pb-8 border-b border-white/10">
            <div className="font-mono text-[11px] tracking-[0.08em] uppercase text-[#7e7e76] mb-3">
              HOROS LAB · BLOG &amp; BENCHMARKS
            </div>
            <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#FFFFFF]">
              Engineering Notes &amp; Lab Log
            </h1>
            <p className="mt-3 text-[#A0A098] text-[14px] sm:text-[15px] max-w-2xl leading-relaxed">
              Technical notes, training diagnostics, and Stage 3 benchmark progression from HOROS Lab. Formal papers are archived under{" "}
              <Link href="/research" className="text-[#F0EFE2] underline underline-offset-4 hover:text-[#a3e635]">
                /research
              </Link>
              .
            </p>
          </div>

          {/* Engineering & Research Notes */}
          <section className="mb-16">
            <div className="mb-5">
              <h2 className="text-lg sm:text-xl font-medium text-[#FFFFFF]">
                Engineering &amp; Research Notes
              </h2>
              <p className="mt-1 text-[12px] font-mono text-[#7e7e76]">
                WORLD MODELS · LOSS SCALING · ML GOVERNANCE
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {RESEARCH_NOTES.map((note) => (
                <article
                  key={note.slug}
                  className="p-6 border border-white/10 bg-[#111111] hover:border-white/25 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#7e7e76] mb-3">
                      <span className="text-[#a3e635]">{note.category.toUpperCase()}</span>
                      <span>{note.date} · {note.readTime}</span>
                    </div>
                    <Link href={`/blog/${note.slug}`} className="group block">
                      <h3 className="text-[#FFFFFF] font-medium text-[17px] leading-snug group-hover:text-[#a3e635] transition-colors">
                        {note.title}
                      </h3>
                    </Link>
                    <p className="mt-2.5 text-[#A0A098] text-[13.5px] leading-relaxed">
                      {note.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
                    <div className="flex flex-wrap gap-1.5">
                      {note.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 border border-white/10 font-mono text-[10.5px] text-[#A0A098]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/blog/${note.slug}`}
                      className="font-mono text-[12px] text-[#F0EFE2] hover:text-[#a3e635] inline-flex items-center gap-1"
                    >
                      <span>Read Post</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Stage 3 Benchmark Registry */}
          <section className="mb-16">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-5">
              <div>
                <h2 className="text-lg sm:text-xl font-medium text-[#FFFFFF]">
                  HCTT-256 Stage 3 Validation Benchmarks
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
                    className={`px-3 py-1 border font-mono text-[11px] transition-colors ${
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

          {/* Chronological Lab Changelog */}
          <section>
            <div className="mb-5">
              <h2 className="text-lg sm:text-xl font-medium text-[#FFFFFF]">
                Chronological Lab Log
              </h2>
              <p className="mt-1 text-[11.5px] font-mono text-[#7e7e76]">
                EXPERIMENT MILESTONES, FORENSIC AUDITS, AND GOVERNANCE RELEASES
              </p>
            </div>

            <div className="border border-white/10 bg-[#111111] divide-y divide-white/10">
              {LAB_LOG_ENTRIES.map((entry) => (
                <article
                  key={entry.id}
                  className="p-5 hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px]">
                      <span className="text-[#a3e635]">{entry.date}</span>
                      <span className="text-[#555]">/</span>
                      <span className="text-[#A0A098]">{entry.tag}</span>
                    </div>
                    <span className="px-2 py-0.5 border border-white/10 font-mono text-[10.5px] text-[#C8C7BA]">
                      {entry.status}
                    </span>
                  </div>

                  <h3 className="text-[16px] sm:text-[17px] font-medium text-[#FFFFFF]">
                    {entry.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] text-[#A0A098] leading-relaxed">
                    {entry.summary}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {entry.metrics?.map((m) => (
                        <span
                          key={m}
                          className="px-2 py-0.5 border border-white/10 font-mono text-[10.5px] text-[#A0A098]"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                    {entry.href && (
                      <Link
                        href={entry.href}
                        className="inline-flex items-center gap-1 font-mono text-[12px] text-[#F0EFE2] hover:text-[#a3e635]"
                      >
                        <span>{entry.linkLabel || "Read Post"}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
