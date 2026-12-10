import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { LandingNavbar } from "@/components/landing/landing-navbar";
import { LandingFooter } from "@/components/landing/landing-footer";
import { RESEARCH_NOTES } from "@/content/research/research-data";

export function generateStaticParams() {
  return RESEARCH_NOTES.map((note) => ({ slug: note.slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = RESEARCH_NOTES.find((n) => n.slug === slug);
  if (!note) notFound();

  return (
    <div className="min-h-screen bg-[#151515] text-[#F0EFE2] font-sans selection:bg-[#a3e635] selection:text-black flex flex-col">
      <div className="relative z-[100]">
        <LandingNavbar dark />
      </div>

      <main className="flex-grow w-full pt-28 sm:pt-32 pb-24">
        <article className="max-w-3xl mx-auto px-5 sm:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[#A0A098] hover:text-[#a3e635] transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to HOROS Blog</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 font-mono text-[11.5px] text-[#7e7e76] mb-4">
            <span className="text-[#a3e635]">{note.category.toUpperCase()}</span>
            <span>/</span>
            <span>{note.date}</span>
            <span>/</span>
            <span>{note.readTime}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-[34px] font-medium tracking-tight text-[#FFFFFF] leading-tight">
            {note.title}
          </h1>

          <p className="mt-4 text-[#C8C7BA] text-[14.5px] sm:text-[15.5px] leading-relaxed">
            {note.summary}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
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

          <div className="mt-8 space-y-10">
            {note.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-lg sm:text-xl font-medium text-[#FFFFFF] tracking-tight">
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
          </div>
        </article>
      </main>

      <LandingFooter />
    </div>
  );
}
