import React from "react";
import type { ResearchNote } from "@/content/research/research-data";

const COVER_IMAGES: Record<ResearchNote["coverVariant"], string> = {
  benchmarks: "/blog/cover-benchmarks.jpg",
  scaling: "/blog/cover-scaling.jpg",
  governance: "/blog/cover-governance.jpg",
  probe1: "/horos-research-probe1.jpg",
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
      className="probe1-mecha-banner relative aspect-[16/9] w-full overflow-hidden border border-white/10"
      style={{ backgroundColor: "#0a0a0a" }}
    >
      <img
        src={imageSrc}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover object-center opacity-90 transition-transform duration-500 group-hover:scale-[1.03]"
      />

      {/* Rainbow heatmap top hairline */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] opacity-85"
        style={{
          background:
            "linear-gradient(90deg, #3b82f6 0%, #2dd4bf 35%, #facc15 70%, #f43f5e 100%)",
        }}
      />

      {/* Dark scrim + crisp centered typographic mark */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.18) 45%, rgba(0,0,0,0.68) 100%)",
        }}
      >
        <span
          className="font-mono text-[13px] sm:text-[14px] tracking-[0.16em] uppercase font-medium"
          style={{ color: "#FFFFFF", textShadow: "0 1px 10px rgba(0,0,0,0.85)" }}
        >
          {title}
        </span>
        {subtitle && (
          <span
            className="mt-1.5 font-mono text-[9.5px] tracking-[0.12em] uppercase"
            style={{ color: "#d6d6ce", textShadow: "0 1px 8px rgba(0,0,0,0.85)" }}
          >
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}
