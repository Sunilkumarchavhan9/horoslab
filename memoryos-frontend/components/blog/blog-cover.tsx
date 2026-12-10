import React from "react";
import type { ResearchNote } from "@/content/research/research-data";

const COVER_IMAGES: Record<ResearchNote["coverVariant"], string> = {
  benchmarks: "/blog/cover-benchmarks.jpg",
  scaling: "/blog/cover-scaling.jpg",
  governance: "/blog/cover-governance.jpg",
  probe1: "/blog/cover-probe1.jpg",
};

export function BlogCover({
  variant,
  title,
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
    </div>
  );
}
