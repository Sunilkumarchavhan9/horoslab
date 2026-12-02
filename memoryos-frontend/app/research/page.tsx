import Link from "next/link";
import { ArrowUpRight, BookOpen, ExternalLink, FileText, Microscope, ShieldCheck } from "lucide-react";
import { LandingNavbar } from "@/components/landing/landing-navbar";

const programmes = [
  {
    id: "manifold",
    number: "01",
    name: "MANIFOLD",
    domain: "Spatial intelligence",
    description:
      "Research direction focused on 3D scene understanding, geometry, object relationships and persistent spatial representations.",
    status: "Research direction",
  },
  {
    id: "impulse",
    number: "02",
    name: "IMPULSE",
    domain: "Embodied intelligence",
    description:
      "Research direction focused on robotic task understanding, skill learning, planning and control across embodiments.",
    status: "Research direction",
  },
  {
    id: "probe-1",
    number: "03",
    name: "PROBE-1",
    domain: "Humanoid robotics",
    description:
      "Research programme exploring action-conditioned physical dynamics, contact-mode modelling, uncertainty-aware prediction and independent safety boundaries.",
    status: "Research dossier and experiment suite in repository",
    repository:
      "https://github.com/Sunilkumarchavhan9/horoslab/tree/main/research/PROBE-1",
  },
  {
    id: "aeroprobe-1",
    number: "04",
    name: "AEROPROBE-1",
    domain: "Aerospace engineering",
    description:
      "Research specification for geometric neural operators, aerodynamic field prediction, physics constraints and benchmark design.",
    status: "Research specification in repository",
    repository:
      "https://github.com/Sunilkumarchavhan9/horoslab/tree/main/research/AEROPROBE-1",
  },
];

export default function ResearchPage() {
  return (
    <div className="min-h-screen bg-[#151515] text-[#F0EFE2] selection:bg-[#75bf00] selection:text-black">
      <LandingNavbar dark />
      <main className="mx-auto max-w-7xl px-5 pb-24 pt-40 sm:px-8 sm:pt-44 lg:px-12">
        <header className="max-w-4xl border-b border-dashed border-[#383838] pb-9">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#91c84b]">
            HOROS / RESEARCH
          </p>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
            Research programmes and artifacts.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-[#aaa99e]">
            HOROS studies spatial intelligence, embodied intelligence and predictive
            models of physical systems. The programmes below have different levels of
            public documentation; their status is stated explicitly.
          </p>
        </header>

        <section className="mt-12">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#85857c]">
                01 / PROGRAMMES
              </p>
              <h2 className="mt-2 text-2xl font-semibold">Research directions</h2>
            </div>
            <Link href="/" className="hidden items-center gap-2 text-xs text-[#91c84b] hover:text-[#b0e876] sm:inline-flex">
              HOROS home <ArrowUpRight size={13} />
            </Link>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {programmes.map((programme) => (
              <article
                id={programme.id}
                key={programme.id}
                className="scroll-mt-32 border border-dashed border-[#3c3c3c] bg-[#1a1a1a] p-5 sm:p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#77776f]">
                    {programme.number} / {programme.domain.toUpperCase()}
                  </span>
                  <span className="border border-[#464646] px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-[#aaa99e]">
                    {programme.status}
                  </span>
                </div>
                <h3 className="mt-7 font-mono text-2xl font-semibold tracking-[0.04em] text-[#91c84b]">
                  {programme.name}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-6 text-[#aaa99e]">
                  {programme.description}
                </p>
                {programme.repository ? (
                  <a
                    href={programme.repository}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-xs font-medium text-[#91c84b] hover:text-[#b0e876]"
                  >
                    Open research repository <ArrowUpRight size={13} />
                  </a>
                ) : (
                  <p className="mt-6 text-xs text-[#77776f]">
                    Dedicated public research materials are not linked from this repository yet.
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="evidence" className="mt-16 border-t border-dashed border-[#383838] pt-12">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#85857c]">
            02 / PUBLICATION
          </p>
          <div className="mt-5 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <div className="flex items-center gap-2 text-[#91c84b]">
                <BookOpen size={17} />
                <span className="font-mono text-[10px] uppercase tracking-[0.16em]">PROBE-1 / Research-001</span>
              </div>
              <h2 className="mt-4 text-2xl font-semibold leading-snug">
                HOROS PROBE-1: Uncertainty-Aware Safe Adaptation for Multifingered
                Grasping Under Nonstationary Contacts
              </h2>
              <p className="mt-4 text-sm leading-6 text-[#aaa99e]">
                A research paper on uncertainty-aware adaptation for multifingered
                grasping under changing contact conditions.
              </p>
              <a
                href="https://arxiv.org/abs/2611.05810"
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#91c84b] hover:text-[#b0e876]"
              >
                arXiv:2611.05810 <ExternalLink size={14} />
              </a>
            </div>

            <div className="border border-dashed border-[#3c3c3c] bg-[#1a1a1a] p-5 sm:p-7">
              <div className="flex items-center gap-2 text-[#91c84b]">
                <FileText size={17} />
                <span className="font-mono text-[10px] uppercase tracking-[0.16em]">Research materials</span>
              </div>
              <div className="mt-5 space-y-3">
                <a
                  href="https://github.com/Sunilkumarchavhan9/horoslab/tree/main/research/PROBE-1"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between border border-[#414141] px-4 py-3 text-sm hover:border-[#777]"
                >
                  <span>PROBE-1 dossier and experiments</span>
                  <ArrowUpRight size={14} className="text-[#91c84b]" />
                </a>
                <a
                  href="https://github.com/Sunilkumarchavhan9/horoslab/tree/main/research/AEROPROBE-1"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between border border-[#414141] px-4 py-3 text-sm hover:border-[#777]"
                >
                  <span>AEROPROBE-1 specifications and benchmarks</span>
                  <ArrowUpRight size={14} className="text-[#91c84b]" />
                </a>
                <a
                  href="https://github.com/Sunilkumarchavhan9/horoslab"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between border border-[#414141] px-4 py-3 text-sm hover:border-[#777]"
                >
                  <span>Complete HOROS repository</span>
                  <ArrowUpRight size={14} className="text-[#91c84b]" />
                </a>
              </div>
              <p className="mt-5 text-xs leading-5 text-[#85857c]">
                The repository's PROBE-1 benchmark specification requires simulation
                and physical-hardware results to be reported separately. It explicitly
                rejects treating simulation performance as real-world equivalence.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-16 border-l-2 border-[#75bf00] bg-[#1c1c1c] px-5 py-5">
          <div className="flex items-center gap-2">
            <ShieldCheck size={17} className="text-[#91c84b]" />
            <h2 className="text-sm font-semibold">How to read research status</h2>
          </div>
          <p className="mt-3 max-w-4xl text-xs leading-6 text-[#aaa99e]">
            Research directions and specifications describe intended work. Performance
            targets are hypotheses until supported by completed experiments. Published
            results should state the dataset, split, baseline, hardware, sample count and
            whether the evaluation was simulated or performed on physical hardware.
          </p>
        </section>
      </main>

      <footer className="border-t border-dashed border-[#333] px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-xs text-[#85857c] sm:flex-row sm:items-center">
          <span>HOROS / Research</span>
          <div className="flex gap-5">
            <Link href="/" className="hover:text-[#F0EFE2]">Home</Link>
            <a href="https://github.com/Sunilkumarchavhan9/horoslab" target="_blank" rel="noreferrer" className="hover:text-[#F0EFE2]">GitHub</a>
          </div>
          <span>© HOROS Lab</span>
        </div>
      </footer>
    </div>
  );
}
