import React from "react";
import type { ResearchNote } from "@/content/research/research-data";

const COVER_IMAGES: Record<ResearchNote["coverVariant"], string> = {
  benchmarks: "/blog/cover-benchmarks.jpg",
  scaling: "/blog/cover-scaling.jpg",
  governance: "/blog/cover-governance.jpg",
  probe1: "/blog/cover-probe1.jpg",
  world3d: "/blog/cover-3d-world-model.jpg",
  exp3b: "/blog/cover-exp3b.jpg",
  r580: "/blog/cover-r580-gate.jpg",
};

export function BlogCover({
  variant,
  title,
  subtitle,
}: {
  variant: ResearchNote["coverVariant"];
  title: string;
  subtitle?: string;
}) {
  const imageSrc = COVER_IMAGES[variant];

  return (
    <div
      className="relative aspect-[16/9] w-full overflow-hidden border border-white/10"
      style={{ backgroundColor: "#0a0a0a" }}
    >
      <img
        src={imageSrc}
        alt={title}
        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
      />

      {/* Crisp centered title & subtitle with subtle dark scrim for readability on bright regions */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(10,10,10,0.62) 0%, rgba(10,10,10,0.28) 55%, rgba(10,10,10,0.18) 100%)",
        }}
      >
        <span
          className="font-mono text-[13px] sm:text-[15px] tracking-[0.18em] uppercase font-semibold"
          style={{ color: "#FFFFFF", textShadow: "0 2px 12px rgba(0,0,0,0.9)" }}
        >
          {title}
        </span>
        {subtitle && (
          <span
            className="mt-1.5 font-mono text-[9.5px] sm:text-[10px] tracking-[0.14em] uppercase"
            style={{ color: "#e5e5dc", textShadow: "0 1px 10px rgba(0,0,0,0.9)" }}
          >
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}
