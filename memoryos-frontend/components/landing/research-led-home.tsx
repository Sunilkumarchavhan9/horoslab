import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Bot,
  Boxes,
  Cpu,
  Database,
  FlaskConical,
  GitBranch,
  Microscope,
  Plane,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { LandingNavbar } from "@/components/landing/landing-navbar";

const programs = [
  {
    id: "manifold",
    number: "01",
    name: "MANIFOLD",
    category: "SPATIAL INTELLIGENCE",
    title: "World models for structured spatial understanding.",
    summary:
      "Research into scene geometry, depth, object relationships, spatial reasoning and persistent representations of changing environments.",
    status: "Research direction",
    topics: ["3D scene representation", "Geometry and depth", "Persistent world state"],
  },
  {
    id: "impulse",
    number: "02",
    name: "IMPULSE",
    category: "EMBODIED INTELLIGENCE",
    title: "General-purpose intelligence for robotic systems.",
    summary:
      "Research into robot task understanding, skill learning, planning and control across tasks and embodiments.",
    status: "Research direction",
    topics: ["Task understanding", "Skill learning", "Planning and control"],
  },
  {
    id: "probe-1",
    number: "03",
    name: "PROBE-1",
    category: "HUMANOID ROBOTICS",
    title: "Predicting physical interaction under changing contact.",
    summary:
      "A humanoid robotics research programme focused on action-conditioned dynamics, contact modes, uncertainty-aware prediction and independent safety boundaries.",
    status: "Research programme",
    topics: ["Contact dynamics", "Future-state prediction", "Safe adaptation"],
    source: "https://github.com/Sunilkumarchavhan9/horoslab/tree/main/research/PROBE-1",
  },
  {
    id: "aeroprobe-1",
    number: "04",
    name: "AEROPROBE-1",
    category: "AEROSPACE ENGINEERING",
    title: "Learning aerodynamic fields from geometry and conditions.",
    summary:
      "A research specification for geometric neural operators that predict aerodynamic fields and support physics-constrained design exploration.",
    status: "Research specification",
    topics: ["Aerodynamic field prediction", "Geometric generalization", "Physics constraints"],
    source: "https://github.com/Sunilkumarchavhan9/horoslab/tree/main/research/AEROPROBE-1",
  },
];

const applications = [
  {
    icon: BrainCircuit,
    number: "A",
    title: "Spatial intelligence",
    detail: "Understand geometry, objects, relationships and how a scene changes over time.",
    programme: "MANIFOLD",
  },
  {
    icon: Bot,
    number: "B",
    title: "Humanoid robotics",
    detail: "Study task execution, physical interaction, contact dynamics and safe recovery.",
    programme: "IMPULSE · PROBE-1",
  },
  {
    icon: Plane,
    number: "C",
    title: "Aerospace engineering",
    detail: "Explore aerodynamic field prediction, geometry generalization and uncertainty.",
    programme: "AEROPROBE-1",
  },
  {
    icon: FlaskConical,
    number: "D",
    title: "Scientific machine learning",
    detail: "Build and evaluate models for systems governed by spatial and physical structure.",
    programme: "SHARED INFRASTRUCTURE",
  },
];

const infrastructure = [
  {
    icon: Database,
    title: "Data and provenance",
    detail: "Validated datasets, manifests, versioning, lineage and data governance.",
  },
  {
    icon: Workflow,
    title: "Experiment orchestration",
    detail: "Versioned configurations, repeatable runs and experiment tracking.",
  },
  {
    icon: Microscope,
    title: "Evaluation and benchmarks",
    detail: "Held-out tests, baselines, uncertainty analysis and explicit failure reporting.",
  },
  {
    icon: Boxes,
    title: "Model development",
    detail: "Training, adaptation and domain-specific model components.",
  },
  {
    icon: ShieldCheck,
    title: "Verification boundaries",
    detail: "Independent checks, safety constraints and auditable model lineage.",
  },
  {
    icon: Cpu,
    title: "Compute and inference",
    detail: "Workload profiling, runtime selection and measured optimization.",
  },
];

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#91c84b] sm:text-[11px]">
      {children}
    </p>
  );
}

export function ResearchLedHome() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#151515] text-[#F0EFE2] selection:bg-[#75bf00] selection:text-black">
      <LandingNavbar dark />

      <main>
        <section className="relative border-b border-dashed border-[#333] px-5 pb-20 pt-40 sm:px-8 sm:pb-28 sm:pt-44 lg:px-12">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute inset-y-0 left-[8%] border-l border-dashed border-[#292929]" />
            <div className="absolute inset-y-0 right-[8%] border-r border-dashed border-[#292929]" />
            <div className="absolute bottom-0 left-0 right-0 border-t border-dashed border-[#292929]" />
          </div>

          <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
            <div>
              <Eyebrow>HOROS / FRONTIER AI RESEARCH LAB</Eyebrow>
              <h1 className="mt-6 max-w-5xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl md:text-6xl lg:text-[68px]">
                Building intelligence that understands and predicts the{" "}
                <span className="text-[#91c84b]">physical world.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-7 text-[#b7b6aa] sm:text-lg sm:leading-8">
                HOROS researches spatial intelligence, embodied intelligence and predictive
                models of physical systems. Our work spans world models, humanoid robotics
                and aerospace engineering.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href="#research-programs"
                  className="inline-flex items-center gap-2 bg-[#75bf00] px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#8bd52a]"
                >
                  Explore research <ArrowRight size={15} />
                </Link>
                <Link
                  href="/research"
                  className="inline-flex items-center gap-2 border border-[#454545] px-5 py-3 text-sm font-medium text-[#F0EFE2] transition hover:border-[#777]"
                >
                  Research artifacts <ArrowUpRight size={15} />
                </Link>
              </div>

              <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-dashed border-[#333] pt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#88887f]">
                <span>Spatial intelligence</span>
                <span>Embodied intelligence</span>
                <span>Physical prediction</span>
              </div>
            </div>

            <aside className="border border-dashed border-[#454545] bg-[#1a1a1a] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4 border-b border-dashed border-[#3c3c3c] pb-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#a5a59b]">
                  Research loop
                </span>
                <span className="font-mono text-[10px] text-[#91c84b]">HOROS / CORE</span>
              </div>
              <div className="mt-5 space-y-3">
                {["OBSERVE", "REPRESENT", "PREDICT", "EVALUATE", "REFINE"].map((step, index) => (
                  <div key={step} className="flex items-center gap-3">
                    <span className="w-6 font-mono text-[10px] text-[#73736b]">0{index + 1}</span>
                    <span className="flex-1 border border-[#353535] bg-[#202020] px-3 py-2.5 font-mono text-xs tracking-[0.12em] text-[#e3e2d8]">
                      {step}
                    </span>
                    {index < 4 ? <span className="font-mono text-[10px] text-[#91c84b]">↓</span> : null}
                  </div>
                ))}
              </div>
              <p className="mt-5 text-sm leading-6 text-[#99998f]">
                Shared research infrastructure supports data, experiments, evaluation,
                reproducibility and model development across programmes.
              </p>
            </aside>
          </div>
        </section>

        <section id="research-programs" className="scroll-mt-28 px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-5 border-b border-dashed border-[#333] pb-7 md:flex-row md:items-end">
              <div>
                <Eyebrow>01 / RESEARCH PROGRAMMES</Eyebrow>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Four questions. One research lab.
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-6 text-[#a5a59b]">
                Each programme addresses a different problem. Shared infrastructure does not
                mean shared datasets, architectures or evaluation criteria.
              </p>
            </div>

            <div className="mt-8 grid gap-3 md:grid-cols-2">
              {programs.map((program) => (
                <article
                  id={program.id}
                  key={program.id}
                  className="scroll-mt-28 border border-dashed border-[#383838] bg-[#191919] p-5 transition-colors hover:border-[#656565] sm:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#77776f]">
                      {program.number} / {program.category}
                    </span>
                    <span className="border border-[#454545] px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#b4b3a8]">
                      {program.status}
                    </span>
                  </div>
                  <h3 className="mt-7 font-mono text-2xl font-semibold tracking-[0.04em] text-[#91c84b]">
                    {program.name}
                  </h3>
                  <h4 className="mt-3 max-w-lg text-xl font-medium leading-snug text-[#F0EFE2]">
                    {program.title}
                  </h4>
                  <p className="mt-4 max-w-xl text-sm leading-6 text-[#aaa99e]">
                    {program.summary}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {program.topics.map((topic) => (
                      <span key={topic} className="border border-[#363636] px-2.5 py-1.5 font-mono text-[10px] text-[#aaa99e]">
                        {topic}
                      </span>
                    ))}
                  </div>
                  <div className="mt-7 border-t border-dashed border-[#353535] pt-4">
                    {program.source ? (
                      <a
                        href={program.source}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-medium text-[#91c84b] hover:text-[#b0e876]"
                      >
                        View repository materials <ArrowUpRight size={13} />
                      </a>
                    ) : (
                      <Link
                        href={"/research#" + program.id}
                        className="inline-flex items-center gap-2 text-xs font-medium text-[#b4b3a8] hover:text-[#F0EFE2]"
                      >
                        Programme overview <ArrowRight size={13} />
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="applications" className="border-y border-dashed border-[#333] bg-[#191919] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <Eyebrow>02 / RESEARCH APPLICATIONS</Eyebrow>
            <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Problems where physical understanding matters.
            </h2>
            <div className="mt-9 grid gap-3 sm:grid-cols-2">
              {applications.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className="border border-[#393939] bg-[#151515] p-5 sm:p-6">
                    <div className="flex items-center justify-between">
                      <Icon size={21} className="text-[#91c84b]" strokeWidth={1.5} />
                      <span className="font-mono text-[10px] text-[#77776f]">{item.number}</span>
                    </div>
                    <h3 className="mt-6 text-lg font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#aaa99e]">{item.detail}</p>
                    <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#91c84b]">
                      {item.programme}
                    </p>
                  </article>
                );
              })}
            </div>
            <p className="mt-6 max-w-3xl text-xs leading-5 text-[#77776f]">
              Industrial systems and autonomous vehicles may be adjacent applications, but are
              not presented here as validated HOROS products.
            </p>
          </div>
        </section>

        <section id="infrastructure" className="scroll-mt-28 px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <Eyebrow>03 / SHARED INFRASTRUCTURE</Eyebrow>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Infrastructure for rigorous research.
                </h2>
                <p className="mt-5 max-w-md text-sm leading-7 text-[#aaa99e]">
                  HOROS is building reusable systems for managing physical-AI research:
                  from data provenance and experiment execution to evaluation, verification
                  and measured deployment.
                </p>
                <Link href="/research" className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-[#91c84b] hover:text-[#b0e876]">
                  See research materials <ArrowRight size={15} />
                </Link>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {infrastructure.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="border border-dashed border-[#393939] bg-[#191919] p-4 sm:p-5">
                      <div className="flex items-center justify-between">
                        <Icon size={18} className="text-[#91c84b]" strokeWidth={1.6} />
                        <span className="font-mono text-[9px] text-[#696961]">0{index + 1}</span>
                      </div>
                      <h3 className="mt-5 text-sm font-semibold">{item.title}</h3>
                      <p className="mt-2 text-xs leading-5 text-[#99998f]">{item.detail}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section id="evidence" className="scroll-mt-28 border-y border-dashed border-[#333] bg-[#191919] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <Eyebrow>04 / EVIDENCE AND REPRODUCIBILITY</Eyebrow>
            <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_0.8fr]">
              <div>
                <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
                  Make every research claim inspectable.
                </h2>
                <p className="mt-5 max-w-2xl text-sm leading-7 text-[#aaa99e]">
                  We organize work around research objectives, benchmark protocols,
                  experiment artifacts and reproducible evaluation. A target is not a result;
                  a simulation result is not a physical-hardware result.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <a href="https://github.com/Sunilkumarchavhan9/horoslab" target="_blank" rel="noreferrer" className="flex items-center justify-between border border-[#424242] px-4 py-4 text-sm transition hover:border-[#777]">
                  <span className="flex items-center gap-3"><GitBranch size={17} className="text-[#91c84b]" /> HOROS research repository</span>
                  <ArrowUpRight size={15} className="text-[#91c84b]" />
                </a>
                <Link href="/research" className="flex items-center justify-between border border-[#424242] px-4 py-4 text-sm transition hover:border-[#777]">
                  <span className="flex items-center gap-3"><Microscope size={17} className="text-[#91c84b]" /> Papers and research artifacts</span>
                  <ArrowRight size={15} className="text-[#91c84b]" />
                </Link>
              </div>
            </div>
            <div className="mt-10 border-l-2 border-[#75bf00] bg-[#202020] px-5 py-4">
              <p className="text-sm font-medium text-[#e7e6dc]">Research status matters.</p>
              <p className="mt-2 max-w-4xl text-xs leading-6 text-[#a5a59b]">
                Programme descriptions include research directions, specifications and
                experiments at different stages. Performance targets are not achieved results.
                Simulation and physical-hardware findings must be reported separately, with
                the dataset, baseline, hardware and evaluation scope stated.
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 border border-dashed border-[#424242] bg-[#1a1a1a] p-6 sm:p-10 lg:flex-row lg:items-center">
            <div>
              <Eyebrow>05 / COLLABORATION</Eyebrow>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                Working on a physical intelligence problem?
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-[#aaa99e]">
                We are interested in research conversations and early design partnerships
                around robotics, spatial intelligence and aerospace modelling.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a href="https://cal.com/vegito" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-[#75bf00] px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#8bd52a]">
                Discuss collaboration <ArrowUpRight size={15} />
              </a>
              <Link href="/research" className="inline-flex items-center gap-2 border border-[#4a4a4a] px-5 py-3 text-sm font-medium text-[#F0EFE2] hover:border-[#777]">
                View research
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-dashed border-[#333] px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-xs text-[#85857c] sm:flex-row sm:items-center">
          <span>HOROS / Frontier AI Research Lab</span>
          <div className="flex flex-wrap gap-5">
            <Link href="/research" className="hover:text-[#F0EFE2]">Research</Link>
            <Link href="/capabilities" className="hover:text-[#F0EFE2]">Infrastructure</Link>
            <a href="https://github.com/Sunilkumarchavhan9/horoslab" target="_blank" rel="noreferrer" className="hover:text-[#F0EFE2]">GitHub</a>
          </div>
          <span>© HOROS Lab</span>
        </div>
      </footer>
    </div>
  );
}
