"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LandingNavbar } from "@/components/landing/landing-navbar";
import { FooterCtaSection } from "@/components/landing/footer-cta-section";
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
    <div className="min-h-screen bg-[#151515] text-[#F0EFE2] font-sans selection:bg-[#75bf00] selection:text-black flex flex-col relative overflow-x-hidden">
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="hidden md:block absolute left-[4%] lg:left-[5%] xl:left-[7%] 2xl:left-[10%] top-0 bottom-0 w-[1px] border-l border-dashed border-[#262626]" />
        <div className="absolute left-[3%] md:left-[8%] lg:left-[10%] xl:left-[14%] 2xl:left-[18%] top-0 bottom-0 w-[1px] border-l border-dashed border-[#333]" />
        <div className="absolute right-[3%] md:right-[8%] lg:right-[10%] xl:right-[14%] 2xl:right-[18%] top-0 bottom-0 w-[1px] border-r border-dashed border-[#333]" />
        <div className="hidden md:block absolute right-[4%] lg:right-[5%] xl:right-[7%] 2xl:right-[10%] top-0 bottom-0 w-[1px] border-r border-dashed border-[#262626]" />
      </div>

      <div className="relative z-[100]">
        <LandingNavbar dark />
      </div>

      <main className="flex-grow flex flex-col w-full relative z-10 pt-24 sm:pt-28 md:pt-32 pb-24">
        <div className="w-[94%] md:w-[84%] lg:w-[80%] xl:w-[72%] 2xl:w-[64%] 2xl:max-w-7xl mx-auto">
          <div className="mb-12">
            <h1 className="text-2xl sm:text-3xl lg:text-[36px] font-medium tracking-tight text-[#F0EFE2] leading-tight flex items-center flex-wrap gap-2.5">
              <span className="bg-[#a3e635] text-black font-semibold px-2 py-0.5 inline-block">
                Blog
              </span>
              <span>&amp; Lab Log</span>
            </h1>
            <p className="mt-3 text-[#C8C7BA] text-[13.5px] sm:text-[14px] max-w-2xl leading-relaxed">
              Engineering notes, training diagnostics, and live Stage 3 benchmark progression from HOROS Lab. Formal peer-level papers remain archived separately under{" "}
              <Link href="/research" className="text-[#a3e635] hover:underline">
                /research
              </Link>
              .
            </p>
          </div>

          {/* Engineering & Research Notes */}
          <section className="mb-14">
            <div className="mb-4">
              <h2 className="text-lg sm:text-xl font-medium text-[#F0EFE2]">
                Engineering &amp; Research Notes
              </h2>
              <p className="text-[12px] font-mono text-[#A0A098]">
                TECHNICAL DEEP DIVES · WORLD MODELS &amp; ML INFRASTRUCTURE
              </p>
            </div>

            <div className="border border-dashed border-[#333] bg-[#151515] grid grid-cols-1 md:grid-cols-2">
              {RESEARCH_NOTES.map((note, idx) => (
                <article
                  key={note.slug}
                  className={`p-5 sm:p-6 flex flex-col justify-between hover:bg-[#1a1a1a] transition-colors ${
                    idx === 0 ? "border-b md:border-b-0 md:border-r border-dashed border-[#333]" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#A0A098] mb-3">
                      <span className="text-[#a3e635]">{note.category.toUpperCase()}</span>
                      <span>{note.date} · {note.readTime}</span>
                    </div>
                    <Link href={`/blog/${note.slug}`} className="group/note block">
                      <h3 className="text-[#F0EFE2] font-medium text-[16px] sm:text-[17px] leading-snug group-hover/note:text-[#a3e635] transition-colors">
                        {note.title}
                      </h3>
                    </Link>
                    <p className="mt-2 text-[#A0A098] text-[13px] leading-relaxed">
                      {note.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {note.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-1.5 py-0.5 border border-dashed border-[#3d3d3d] font-mono text-[10.5px] text-[#C8C7BA]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/blog/${note.slug}`}
                      className="font-mono text-[12px] text-[#a3e635] hover:text-[#bef264] inline-flex items-center gap-1"
                    >
                      <span>Read Post</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Stage 3 Benchmark Registry */}
          <section className="mb-14">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
              <div>
                <h2 className="text-lg sm:text-xl font-medium text-[#F0EFE2]">
                  HCTT-256 Stage 3 Validation Benchmarks
                </h2>
                <p className="text-[12px] font-mono text-[#A0A098]">
                  SPLIT: STAGE3_VAL (100 EPISODES / 2,500 WINDOWS) · STATUS: UNCALIBRATED_PRETRAINING
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {TASK_LABELS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTask(item.id)}
                    className={`px-2.5 py-1 border border-dashed font-mono text-[11px] transition-colors ${
                      task === item.id
                        ? "border-[#a3e635] bg-[#a3e635]/10 text-[#a3e635]"
                        : "border-[#333] text-[#A0A098] hover:border-[#555] hover:text-[#F0EFE2]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="border border-dashed border-[#333] overflow-x-auto bg-[#151515]">
              <table className="w-full text-left border-collapse font-mono text-[12px]">
                <thead>
                  <tr className="border-b border-dashed border-[#333] text-[#A0A098] bg-[#181818]">
                    <th className="py-3 px-3.5">Model / Run</th>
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
                      className="border-b border-dashed border-[#2b2b2b] last:border-b-0 hover:bg-[#1a1a1a]"
                    >
                      <td className="py-3 px-3.5">
                        <div className="text-[#F0EFE2] font-medium">{r.model}</div>
                        <div className="text-[10.5px] text-[#777]">{r.checkpoint}</div>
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
            <div className="mb-4">
              <h2 className="text-lg sm:text-xl font-medium text-[#F0EFE2]">
                Chronological Lab Log
              </h2>
              <p className="text-[12px] font-mono text-[#A0A098]">
                DAILY MILESTONES, FORENSIC AUDITS, AND GOVERNANCE RELEASES
              </p>
            </div>

            <div className="border border-dashed border-[#333] bg-[#151515]">
              {LAB_LOG_ENTRIES.map((entry) => (
                <article
                  key={entry.id}
                  className="p-4 sm:p-5 border-b border-dashed border-[#333] last:border-b-0 hover:bg-[#1a1a1a] transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px]">
                      <span className="text-[#a3e635]">{entry.date}</span>
                      <span className="text-[#777]">/</span>
                      <span className="text-[#C8C7BA]">{entry.tag}</span>
                    </div>
                    <span className="px-2 py-0.5 border border-dashed border-[#3d3d3d] font-mono text-[10.5px] text-[#a3e635]">
                      {entry.status}
                    </span>
                  </div>

                  <h3 className="text-[16px] sm:text-[17px] font-medium text-[#F0EFE2]">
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
                          className="px-1.5 py-0.5 border border-dashed border-[#333] font-mono text-[10.5px] text-[#C8C7BA]"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                    {entry.href && (
                      <Link
                        href={entry.href}
                        className="inline-flex items-center gap-1 font-mono text-[12px] text-[#a3e635] hover:text-[#bef264]"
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

      <div className="relative z-10">
        <FooterCtaSection />
      </div>
    </div>
  );
}
