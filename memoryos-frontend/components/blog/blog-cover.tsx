import React from "react";
import type { ResearchNote } from "@/content/research/research-data";

const COVER_IMAGES: Record<ResearchNote["coverVariant"], string> = {
  benchmarks: "/horos-capabilities-grid.jpg",
  scaling: "/horos-intelligence-optimization.jpg",
  governance: "/auth-datacenter.png",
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
    <div className="probe1-mecha-banner relative aspect-[16/9] w-full overflow-hidden border border-white/10 bg-[#0b0b0b]">
      <img
        src={imageSrc}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover object-center opacity-75 transition-transform duration-500 group-hover:scale-[1.03]"
      />

      {/* Rainbow heatmap top hairline */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] opacity-80"
        style={{
          background:
            "linear-gradient(90deg, #3b82f6 0%, #2dd4bf 35%, #facc15 70%, #f43f5e 100%)",
        }}
      />

      {/* Dark scrim + crisp centered typographic mark */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/45 flex flex-col items-center justify-center px-4 text-center">
        <span className="font-mono text-[13px] sm:text-[14px] tracking-[0.16em] uppercase text-[#FFFFFF] font-medium drop-shadow">
          {title}
        </span>
        {subtitle && (
          <span className="mt-1.5 font-mono text-[9.5px] tracking-[0.12em] uppercase text-[#d6d6ce]">
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}
