import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { LandingNavbar } from "@/components/landing/landing-navbar";
import { FooterCtaSection } from "@/components/landing/footer-cta-section";
import { RESEARCH_NOTES } from "@/content/research/research-data";

export function generateStaticParams() {
  return RESEARCH_NOTES.map((note) => ({ slug: note.slug }));
}

export default async function ResearchNotePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = RESEARCH_NOTES.find((n) => n.slug === slug);
  if (!note) notFound();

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
        <article className="w-[94%] md:w-[84%] lg:w-[76%] xl:w-[66%] max-w-4xl mx-auto">
          <Link
            href="/research"
            className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[#A0A098] hover:text-[#a3e635] transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to HOROS Research</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 font-mono text-[11.5px] text-[#A0A098] mb-4">
            <span className="text-[#a3e635]">{note.category.toUpperCase()}</span>
            <span>/</span>
            <span>{note.date}</span>
            <span>/</span>
            <span>{note.readTime}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-[34px] font-medium tracking-tight text-[#F0EFE2] leading-tight">
            {note.title}
          </h1>

          <p className="mt-4 text-[#C8C7BA] text-[14.5px] sm:text-[15.5px] leading-relaxed">
            {note.summary}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-dashed border-[#333]">
            <div className="flex flex-wrap gap-1.5">
              {note.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 border border-dashed border-[#3d3d3d] font-mono text-[11px] text-[#C8C7BA]"
                >
                  {tag}
                </span>
              ))}
            </div>
            {note.repoRef && (
              <Link
                href={note.repoRef.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[12px] text-[#a3e635] hover:text-[#bef264]"
              >
                <span>{note.repoRef.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>

          <div className="mt-8 space-y-10">
            {note.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-lg sm:text-xl font-medium text-[#F0EFE2] tracking-tight">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-[#C8C7BA] text-[14px] sm:text-[14.5px] leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
                {section.codeBlock && (
                  <pre className="p-4 border border-dashed border-[#333] bg-[#111] text-[#a3e635] font-mono text-[12px] overflow-x-auto leading-relaxed">
                    {section.codeBlock}
                  </pre>
                )}
                {section.metrics && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {section.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="p-4 border border-dashed border-[#333] bg-[#181818]"
                      >
                        <div className="font-mono text-[11px] text-[#A0A098] uppercase">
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
          </div>
        </article>
      </main>

      <div className="relative z-10">
        <FooterCtaSection />
      </div>
    </div>
  );
}
