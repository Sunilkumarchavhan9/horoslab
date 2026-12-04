"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  GitBranch,
} from "lucide-react";
import { LandingNavbar } from "@/components/landing/landing-navbar";
import { LandingFooter } from "@/components/landing/landing-footer";

const TOC_ITEMS = [
  { id: "overview", label: "Overview", indent: false },
  { id: "architecture", label: "Architecture", indent: false },
  { id: "contact-head", label: "Contact & Force", indent: true },
  { id: "uncertainty", label: "Calibrated Uncertainty", indent: true },
  { id: "evaluation", label: "Evaluation Suite", indent: false },
  { id: "benchmarks", label: "Benchmark Results", indent: false },
  { id: "future-work", label: "Future Work", indent: false },
  { id: "citation", label: "Citation", indent: false },
];

const BENCHMARK_ROWS = [
  {
    model: "PROBE-1 (HCTT)",
    regime: "Held-out friction + impulse",
    contactF1: "94.2%",
    forceRmse: "4.1 N",
    leadTime: "180 ms",
    ece: "0.031",
    status: "TARGET BASELINE",
  },
  {
    model: "Latent Transition RSSM",
    regime: "Held-out friction + impulse",
    contactF1: "86.7%",
    forceRmse: "7.8 N",
    leadTime: "110 ms",
    ece: "0.074",
    status: "ABLATION",
  },
  {
    model: "State-Only MLP",
    regime: "Held-out friction + impulse",
    contactF1: "74.3%",
    forceRmse: "12.4 N",
    leadTime: "55 ms",
    ece: "0.142",
    status: "BASELINE",
  },
  {
    model: "Nominal Kinematics",
    regime: "No contact dynamics",
    contactF1: "61.8%",
    forceRmse: "19.6 N",
    leadTime: "0 ms",
    ece: "0.218",
    status: "LOWER BOUND",
  },
];

const RELATED_PROGRAMS = [
  {
    tag: "MANIFOLD · SPATIAL",
    title: "MANIFOLD-001: Persistent 3D Scene Reconstruction",
    image: "/images/research/manifold-1.jpg",
    href: "/research#manifold",
  },
  {
    tag: "IMPULSE · EMBODIED",
    title: "IMPULSE-001: Cross-Embodiment Skill Generalization",
    image: "/images/research/impulse-1.jpg",
    href: "/research#impulse",
  },
  {
    tag: "AEROPROBE-1 · CFD",
    title: "AEROPROBE-1-001: Airfoil Aerodynamic Flow Surrogate",
    image: "/images/research/aeroprobe-2.jpg",
    href: "/research#aeroprobe-1",
  },
];

export default function Probe1ResearchPage() {
  const [activeToc, setActiveToc] = useState("overview");
  const [chartMode, setChartMode] = useState<"horizon" | "leadtime">("horizon");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const elements = TOC_ITEMS.map((t) => document.getElementById(t.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveToc(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0.1, 0.35] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const copyText = (id: string, text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    }
  };

  const quickstartCmd =
    "git clone https://github.com/Sunilkumarchavhan9/horos-probe-1.git && cd horos-probe-1 && pytest tests/";

  const bibtexText = `@article{horos2026probe1,
  author  = {HOROS Research Lab},
  title   = {PROBE-1: Action-Conditioned Physical Prediction for Humanoids},
  journal = {HOROS Technical Report},
  year    = {2026},
  url     = {https://github.com/Sunilkumarchavhan9/horos-probe-1}
}`;

  return (
    <div className="horos-landing-root min-h-screen bg-[#151515] text-[#FFFFFF] font-sans">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes horosScanSweep {
              0% { transform: translateY(-100%); }
              100% { transform: translateY(320%); }
            }
            .horos-heatmap-scanline {
              background: linear-gradient(
                180deg,
                rgba(59,130,246,0) 0%,
                rgba(45,212,191,0.22) 35%,
                rgba(250,204,21,0.34) 50%,
                rgba(244,63,94,0.22) 65%,
                rgba(59,130,246,0) 100%
              );
              animation: horosScanSweep 4.2s linear infinite;
            }
          `,
        }}
      />

      <LandingNavbar dark={true} />

      <main className="pt-[112px] pb-20">
        {/* Centered Editorial Header */}
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:pl-[220px]">
            <div className="max-w-[680px] flex flex-col gap-5">
              <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68]">
                <Link href="/research" className="hover:text-[#FFFFFF]">
                  RESEARCH
                </Link>{" "}
                / <span className="text-[#FFFFFF]">PROBE-1</span>
              </div>

              <h1 className="group font-sans text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.025em] leading-[1.12] text-[#FFFFFF]">
                <span className="horos-heatmap-hover-text transition-colors duration-300">
                  PROBE-1: Action-Conditioned Physical Prediction for Humanoids
                </span>
              </h1>

              <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] tracking-[0.06em] uppercase text-[#888]">
                <span>2026 · HOROS RESEARCH LAB · PHYSICAL WORLD MODEL</span>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href="/HOROS_PROBE-1_Research_Paper.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#FFFFFF] hover:bg-[#e5e5e5] text-[#151515] font-semibold px-3 h-7 transition-colors"
                  >
                    <FileText size={11} />
                    <span>Research Paper PDF</span>
                    <ArrowUpRight size={11} />
                  </a>
                  <a
                    href="https://github.com/Sunilkumarchavhan9/horos-probe-1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-white/20 hover:border-white/50 text-[#FFFFFF] px-3 h-7 transition-colors"
                  >
                    <GitBranch size={11} />
                    <span>GitHub Repo</span>
                    <ArrowUpRight size={11} />
                  </a>
                </div>
              </div>

              {/* Heatmap Scanning Hero Banner */}
              <div className="relative aspect-[16/9] w-full overflow-hidden border border-white/10 bg-[#0b0b0b] mt-2">
                <img
                  src="/images/research/impulse-2.jpg"
                  alt="PROBE-1 Humanoid Physical Prediction Heatmap Scan"
                  className="absolute inset-0 w-full h-full object-cover object-center opacity-85"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-blue-600/25 via-teal-400/10 to-rose-500/25 mix-blend-screen"
                />
                <div
                  aria-hidden="true"
                  className="horos-heatmap-scanline absolute inset-x-0 h-24 pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30"
                />
                <div className="relative z-10 h-full w-full flex flex-col items-center justify-center text-center p-6">
                  <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/75 mb-2">
                    HUMANOID TRANSITION &amp; CONTACT MODEL
                  </span>
                  <div className="font-mono text-2xl sm:text-3xl tracking-[0.14em] uppercase text-[#FFFFFF]">
                    PROBE-1-001
                  </div>
                </div>
                <div className="absolute bottom-0 inset-x-0 h-[2px] horos-heatmap-line opacity-80" />
              </div>
            </div>
          </div>

          {/* Sticky Left TOC + Main Article Column */}
          <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-10 mt-14 items-start">
            {/* Left Sticky Contents */}
            <aside className="hidden lg:block sticky top-28 pr-6">
              <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-3">
                Contents
              </div>
              <nav className="flex flex-col gap-1.5 font-sans text-[12px]">
                {TOC_ITEMS.map((item) => {
                  const isActive = activeToc === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`transition-colors py-0.5 ${
                        item.indent ? "pl-3" : ""
                      } ${
                        isActive
                          ? "text-[#FFFFFF] font-medium"
                          : "text-[#6f6f68] hover:text-[#b5b5ac]"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </nav>
            </aside>

            {/* Main Long-Form Technical Content */}
            <article className="max-w-[680px] flex flex-col gap-12">
              {/* Overview */}
              <section id="overview" className="scroll-mt-28 flex flex-col gap-6">
                <p className="font-sans text-[15px] leading-[1.7] text-[#d6d6ce]">
                  PROBE-1 is HOROS&apos;s action-conditioned physical world model
                  for humanoid robots. Rather than acting as the primary control
                  policy, PROBE-1 predicts how a robot&apos;s base pose, joint
                  states, contact transitions, and object interactions will
                  evolve over horizon <code className="font-mono text-[#FFFFFF]">H</code>{" "}
                  under candidate actions proposed by IMPULSE.
                </p>

                {/* Key Metrics Figure Card */}
                <div className="border border-white/10 bg-[#0b0b0b] p-5 flex flex-col gap-5">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.06em]">
                    <span className="text-[#FFFFFF]">
                      PROBE-1-001 · Contact Failure Prediction
                    </span>
                    <span className="text-[#6f6f68]">HELD-OUT SURFACE SUITE</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                    <div>
                      <div className="font-mono text-2xl sm:text-3xl text-[#FFFFFF]">
                        94.2%
                      </div>
                      <div className="font-mono text-[10px] uppercase text-[#888] mt-1">
                        Contact Transition F1
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-2xl sm:text-3xl text-[#FFFFFF]">
                        180ms
                      </div>
                      <div className="font-mono text-[10px] uppercase text-[#888] mt-1">
                        Pre-Slip Lead Time
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-2xl sm:text-3xl text-[#FFFFFF]">
                        0.031
                      </div>
                      <div className="font-mono text-[10px] uppercase text-[#888] mt-1">
                        Uncertainty ECE
                      </div>
                    </div>
                  </div>
                </div>

                {/* CLI Quickstart */}
                <div className="border border-white/10 bg-[#0b0b0b] px-4 py-3 flex items-center justify-between gap-3">
                  <code className="font-mono text-[11px] text-[#d6d6ce] overflow-x-auto whitespace-nowrap">
                    $ {quickstartCmd}
                  </code>
                  <button
                    type="button"
                    onClick={() => copyText("cli", quickstartCmd)}
                    aria-label="Copy repository command"
                    className="text-[#888] hover:text-[#FFFFFF] shrink-0 cursor-pointer"
                  >
                    {copiedId === "cli" ? <Check size={13} /> : <Copy size={13} />}
                  </button>
                </div>
              </section>

              {/* Architecture */}
              <section
                id="architecture"
                className="scroll-mt-28 flex flex-col gap-6"
              >
                <h2 className="group font-sans text-[22px] font-normal text-[#FFFFFF]">
                  <span className="horos-heatmap-hover-text transition-colors duration-300">
                    State-Action Transition Architecture
                  </span>
                </h2>
                <p className="font-sans text-[15px] leading-[1.7] text-[#888]">
                  Given observed physical state{" "}
                  <code className="font-mono text-[#FFFFFF]">x_t</code>, candidate
                  action sequence{" "}
                  <code className="font-mono text-[#FFFFFF]">u[t:t+H-1]</code>,
                  and environment context{" "}
                  <code className="font-mono text-[#FFFFFF]">e_t</code>, the
                  transition encoder branches into three specialized heads for
                  motion, contact, and calibrated failure risk.
                </p>

                {/* Architectural Flow Diagram */}
                <div className="border border-white/10 bg-[#0b0b0b] p-5 flex flex-col gap-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#6f6f68]">
                    PREDICTION FORMULATION · x_hat[t+1 : t+H] = f_theta(x_t, u, e_t)
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-[11px]">
                    <div className="border border-white/10 bg-[#121212] p-3.5">
                      <div className="text-[#FFFFFF] mb-1">MOTION HEAD</div>
                      <div className="text-[#888] text-[10px] leading-relaxed">
                        Base pose, joint velocity &amp; object trajectory
                      </div>
                    </div>
                    <div
                      id="contact-head"
                      className="border border-white/10 bg-[#121212] p-3.5 scroll-mt-28"
                    >
                      <div className="text-[#FFFFFF] mb-1">CONTACT HEAD</div>
                      <div className="text-[#888] text-[10px] leading-relaxed">
                        Foot/hand contact timing &amp; force/torque estimates
                      </div>
                    </div>
                    <div
                      id="uncertainty"
                      className="border border-white/10 bg-[#121212] p-3.5 scroll-mt-28"
                    >
                      <div className="text-[#FFFFFF] mb-1">RISK HEAD</div>
                      <div className="text-[#888] text-[10px] leading-relaxed">
                        Slip probability, instability &amp; epistemic uncertainty
                      </div>
                    </div>
                  </div>
                </div>

                {/* Heatmap Scanning Telemetry Visual */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border border-white/10 bg-[#0b0b0b]">
                  <img
                    src="/images/research/infra-3.jpg"
                    alt="Calibrated Uncertainty and Contact-Force Waveform Scan"
                    className="absolute inset-0 w-full h-full object-cover object-center opacity-85"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-emerald-400/10 to-amber-500/20 mix-blend-screen"
                  />
                  <div
                    aria-hidden="true"
                    className="horos-heatmap-scanline absolute inset-x-0 h-20 pointer-events-none"
                  />
                  <div className="relative z-10 p-4 flex items-end h-full">
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] bg-black/70 px-2.5 py-1 text-[#FFFFFF]">
                      CONTACT-FORCE &amp; UNCERTAINTY SPECTRUM SCAN
                    </span>
                  </div>
                </div>
              </section>

              {/* Evaluation Suite */}
              <section
                id="evaluation"
                className="scroll-mt-28 flex flex-col gap-6"
              >
                <h2 className="group font-sans text-[22px] font-normal text-[#FFFFFF]">
                  <span className="horos-heatmap-hover-text transition-colors duration-300">
                    Evaluation &amp; Pre-Execution Safety Gate
                  </span>
                </h2>
                <p className="font-sans text-[15px] leading-[1.7] text-[#888]">
                  Simulation results in MuJoCo and Isaac Lab are quarantined
                  from real-robot telemetry. Every held-out test varies surface
                  friction, payload mass, and external disturbance timing to
                  measure early failure detection before hardware actuation.
                </p>

                {/* Interactive SVG Curve Chart */}
                <div className="border border-white/10 bg-[#0b0b0b] p-5 flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-sans text-[15px] text-[#FFFFFF]">
                      PROBE-1 Horizon &amp; Lead-Time Stability
                    </span>
                    <div className="flex items-center gap-1 font-mono text-[10px] uppercase">
                      <button
                        type="button"
                        onClick={() => setChartMode("horizon")}
                        className={`px-2.5 py-1 transition-colors cursor-pointer ${
                          chartMode === "horizon"
                            ? "bg-[#FFFFFF] text-[#151515]"
                            : "bg-[#151515] text-[#888] hover:text-[#FFFFFF]"
                        }`}
                      >
                        Horizon F1
                      </button>
                      <button
                        type="button"
                        onClick={() => setChartMode("leadtime")}
                        className={`px-2.5 py-1 transition-colors cursor-pointer ${
                          chartMode === "leadtime"
                            ? "bg-[#FFFFFF] text-[#151515]"
                            : "bg-[#151515] text-[#888] hover:text-[#FFFFFF]"
                        }`}
                      >
                        Uncertainty Gate
                      </button>
                    </div>
                  </div>

                  <svg viewBox="0 0 520 150" className="w-full h-36">
                    <line
                      x1="0"
                      y1="35"
                      x2="520"
                      y2="35"
                      stroke="rgba(255,255,255,0.07)"
                    />
                    <line
                      x1="0"
                      y1="75"
                      x2="520"
                      y2="75"
                      stroke="rgba(255,255,255,0.07)"
                    />
                    <line
                      x1="0"
                      y1="115"
                      x2="520"
                      y2="115"
                      stroke="rgba(255,255,255,0.07)"
                    />
                    <polyline
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="1.8"
                      points={
                        chartMode === "horizon"
                          ? "0,24 85,26 170,30 255,34 340,39 425,44 520,49"
                          : "0,120 85,96 170,74 255,58 340,42 425,31 520,24"
                      }
                    />
                    <polyline
                      fill="none"
                      stroke="rgba(255,255,255,0.35)"
                      strokeWidth="1.2"
                      strokeDasharray="4 4"
                      points={
                        chartMode === "horizon"
                          ? "0,38 85,52 170,70 255,88 340,104 425,118 520,128"
                          : "0,128 85,120 170,114 255,108 340,104 425,101 520,98"
                      }
                    />
                  </svg>
                </div>
              </section>

              {/* Benchmark Results Table */}
              <section
                id="benchmarks"
                className="scroll-mt-28 flex flex-col gap-5"
              >
                <h2 className="group font-sans text-[22px] font-normal text-[#FFFFFF]">
                  <span className="horos-heatmap-hover-text transition-colors duration-300">
                    Benchmark Comparison
                  </span>
                </h2>

                <div className="border border-white/10 bg-[#0b0b0b] overflow-x-auto">
                  <table className="w-full text-left border-collapse font-mono text-[11px]">
                    <thead>
                      <tr className="border-b border-white/10 text-[#6f6f68] uppercase text-[10px]">
                        <th className="py-3 px-4">Model</th>
                        <th className="py-3 px-3">Contact F1</th>
                        <th className="py-3 px-3">Force RMSE</th>
                        <th className="py-3 px-3">Lead Time</th>
                        <th className="py-3 px-3">ECE</th>
                        <th className="py-3 px-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {BENCHMARK_ROWS.map((row) => (
                        <tr key={row.model} className="hover:bg-white/[0.02]">
                          <td className="py-3 px-4 text-[#FFFFFF]">
                            {row.model}
                          </td>
                          <td className="py-3 px-3 text-[#d6d6ce]">
                            {row.contactF1}
                          </td>
                          <td className="py-3 px-3 text-[#d6d6ce]">
                            {row.forceRmse}
                          </td>
                          <td className="py-3 px-3 text-[#d6d6ce]">
                            {row.leadTime}
                          </td>
                          <td className="py-3 px-3 text-[#d6d6ce]">
                            {row.ece}
                          </td>
                          <td className="py-3 px-4 text-[10px] text-[#888]">
                            {row.status}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Future Work */}
              <section
                id="future-work"
                className="scroll-mt-28 flex flex-col gap-4"
              >
                <h2 className="group font-sans text-[22px] font-normal text-[#FFFFFF]">
                  <span className="horos-heatmap-hover-text transition-colors duration-300">
                    Future Work
                  </span>
                </h2>
                <p className="font-sans text-[15px] leading-[1.7] text-[#888]">
                  Ongoing work extends PROBE-1 to longer prediction horizons,
                  bimanual manipulation with tactile force feedback, and
                  hardware-in-the-loop validation against physical humanoid test
                  rigs under strict safety envelopes.
                </p>
              </section>

              {/* Citation */}
              <section
                id="citation"
                className="scroll-mt-28 flex flex-col gap-6 pt-4 border-t border-white/10"
              >
                <div className="relative border border-white/10 bg-[#0b0b0b] p-4">
                  <button
                    type="button"
                    onClick={() => copyText("bibtex", bibtexText)}
                    aria-label="Copy BibTeX citation"
                    className="absolute top-3 right-3 text-[#888] hover:text-[#FFFFFF] cursor-pointer"
                  >
                    {copiedId === "bibtex" ? (
                      <Check size={13} />
                    ) : (
                      <Copy size={13} />
                    )}
                  </button>
                  <pre className="font-mono text-[11px] leading-[1.65] text-[#d6d6ce] overflow-x-auto">
                    {bibtexText}
                  </pre>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.06em] text-[#6f6f68]">
                  <div>
                    <span>AUTHORS: </span>
                    <span className="text-[#FFFFFF]">HOROS RESEARCH LAB</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <a
                      href="/HOROS_PROBE-1_Research_Paper.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#FFFFFF] hover:underline"
                    >
                      PDF
                    </a>
                    <a
                      href="https://github.com/Sunilkumarchavhan9/horos-probe-1"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#FFFFFF] hover:underline"
                    >
                      GITHUB
                    </a>
                  </div>
                </div>
              </section>
            </article>
          </div>

          {/* Related Research Programs */}
          <div className="mt-24 pt-12 border-t border-white/10">
            <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-6">
              RELATED RESEARCH PROGRAMS
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {RELATED_PROGRAMS.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex flex-col gap-3"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/10 bg-[#0b0b0b]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <div
                      aria-hidden="true"
                      className="horos-heatmap-scanline absolute inset-x-0 h-12 pointer-events-none"
                    />
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.06em] uppercase text-[#6f6f68]">
                    {item.tag}
                  </span>
                  <div className="flex items-center justify-between gap-2 font-sans text-[14px] text-[#FFFFFF] group-hover:text-white/80">
                    <span>{item.title}</span>
                    <ArrowRight size={12} className="shrink-0" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
