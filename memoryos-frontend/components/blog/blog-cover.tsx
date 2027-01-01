import React from "react";
import type { ResearchNote } from "@/content/research/research-data";

const VARIANT_ACCENT: Record<ResearchNote["coverVariant"], string> = {
  r580: "#06b6d4",
  world3d: "#2563eb",
  exp3b: "#75bf00",
  benchmarks: "#eab308",
  scaling: "#f97316",
  governance: "#ec4899",
  probe1: "#8b5cf6",
};

/** Quiet single-accent geometric diagram — zero cluttered dot grids or multi-color noise. */
function QuietMotif({
  variant,
  accent,
}: {
  variant: ResearchNote["coverVariant"];
  accent: string;
}) {
  switch (variant) {
    case "r580":
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <circle cx="264" cy="90" r="42" fill="none" stroke={accent} strokeOpacity="0.28" strokeWidth="1" />
          <circle cx="264" cy="90" r="68" fill="none" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="1" />
          <line x1="210" y1="90" x2="318" y2="90" stroke={accent} strokeOpacity="0.25" strokeWidth="1" />
          <line x1="264" y1="36" x2="264" y2="144" stroke={accent} strokeOpacity="0.25" strokeWidth="1" />
        </svg>
      );

    case "world3d":
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <ellipse cx="260" cy="118" rx="34" ry="11" fill="none" stroke={accent} strokeOpacity="0.4" strokeWidth="1" />
          <line x1="240" y1="44" x2="240" y2="108" stroke={accent} strokeOpacity="0.35" strokeWidth="1" />
          <line x1="280" y1="44" x2="280" y2="108" stroke={accent} strokeOpacity="0.35" strokeWidth="1" />
          <ellipse cx="260" cy="44" rx="20" ry="6" fill="none" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="1" />
        </svg>
      );

    case "exp3b":
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <path d="M 160 116 Q 200 62 240 94 T 320 84" fill="none" stroke={accent} strokeOpacity="0.48" strokeWidth="1.2" />
          <path d="M 160 102 Q 205 128 250 96 T 320 96" fill="none" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1" />
        </svg>
      );

    case "benchmarks":
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          {[32, 54, 42, 74, 62, 88].map((h, i) => (
            <rect
              key={i}
              x={208 + i * 16}
              y={146 - h}
              width="8"
              height={h}
              fill={i === 5 ? accent : "#ffffff"}
              fillOpacity={i === 5 ? 0.55 : 0.1}
            />
          ))}
        </svg>
      );

    case "scaling":
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          {[28, 48, 70, 94].map((r, i) => (
            <rect
              key={r}
              x={260 - r / 2}
              y={90 - r / 2}
              width={r}
              height={r}
              fill="none"
              stroke={i === 0 ? accent : "#ffffff"}
              strokeOpacity={i === 0 ? 0.5 : 0.08}
              strokeWidth="1"
            />
          ))}
        </svg>
      );

    case "governance":
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={224 + c * 22}
                y={58 + r * 22}
                width="14"
                height="14"
                fill={(r + c) % 3 === 0 ? accent : "none"}
                fillOpacity={0.32}
                stroke="#ffffff"
                strokeOpacity={0.14}
                strokeWidth="1"
              />
            ))
          )}
        </svg>
      );

    case "probe1":
      return (
        <svg viewBox="0 0 320 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <line x1="185" y1="156" x2="306" y2="28" stroke={accent} strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="4 4" />
          <circle cx="252" cy="85" r="5" fill={accent} fillOpacity="0.85" />
          <circle cx="252" cy="85" r="18" fill="none" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="1" />
        </svg>
      );
  }
}

export function BlogCover({
  variant,
  title,
  subtitle,
}: {
  variant: ResearchNote["coverVariant"];
  title: string;
  subtitle?: string;
}) {
  if (variant === "r580") {
    return (
      <div
        className="relative aspect-[16/10] w-full overflow-hidden"
        style={{ backgroundColor: "#0e0e10" }}
      >
        <img
          src="/research/r580-runtime-gate-cover.jpg"
          alt={subtitle ? `${title} — ${subtitle}` : title}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  if (variant === "world3d") {
    return (
      <div
        className="relative aspect-[16/10] w-full overflow-hidden"
        style={{ backgroundColor: "#0e0e10" }}
      >
        <img
          src="/research/world3d-benchmark-cover.jpg"
          alt={subtitle ? `${title} — ${subtitle}` : title}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  if (variant === "exp3b") {
    return (
      <div
        className="relative aspect-[16/10] w-full overflow-hidden"
        style={{ backgroundColor: "#0e0e10" }}
      >
        <img
          src="/research/exp3b-cover.jpg"
          alt={subtitle ? `${title} — ${subtitle}` : title}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  if (variant === "benchmarks") {
    return (
      <div
        className="relative aspect-[16/10] w-full overflow-hidden"
        style={{ backgroundColor: "#0e0e10" }}
      >
        <img
          src="/research/hctt256-stage3-cover.jpg"
          alt={subtitle ? `${title} — ${subtitle}` : title}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  if (variant === "governance") {
    return (
      <div
        className="relative aspect-[16/10] w-full overflow-hidden"
        style={{ backgroundColor: "#0e0e10" }}
      >
        <img
          src="/research/governance-cover.jpg"
          alt={subtitle ? `${title} — ${subtitle}` : title}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  if (variant === "probe1") {
    return (
      <div
        className="relative aspect-[16/10] w-full overflow-hidden"
        style={{ backgroundColor: "#0e0e10" }}
      >
        <img
          src="/research/probe1-cover.jpg"
          alt={subtitle ? `${title} — ${subtitle}` : title}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  if (variant === "scaling") {
    return (
      <div
        className="relative aspect-[16/10] w-full overflow-hidden"
        style={{ backgroundColor: "#0e0e10" }}
      >
        <img
          src="/research/unit-invariant-cover.jpg"
          alt={subtitle ? `${title} — ${subtitle}` : title}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  const accent = VARIANT_ACCENT[variant];

  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden border border-black/10 dark:border-white/10"
      style={{ backgroundColor: "#0e0e10" }}
    >
      {/* Subtle single-accent geometric motif on the right */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <QuietMotif variant={variant} accent={accent} />
      </div>

      {/* Clean left-aligned editorial typography */}
      <div className="relative z-10 h-full flex flex-col justify-between p-6">
        <div className="flex items-center gap-2">
          <span
            className="w-5 h-[2px] shrink-0"
            style={{ backgroundColor: accent }}
            aria-hidden="true"
          />
          <span className="horos-on-dark-muted font-mono text-[9px] tracking-[0.14em] uppercase text-[#a8a89f]">
            HOROS Lab
          </span>
        </div>

        <div className="max-w-[78%]">
          <div className="horos-on-dark-text font-serif text-[20px] sm:text-[22px] leading-[1.2] font-normal text-[#FFFFFF] tracking-tight">
            {title}
          </div>
          {subtitle && (
            <div className="horos-on-dark-muted mt-1.5 font-mono text-[9px] tracking-[0.1em] uppercase text-[#9e9e96]">
              {subtitle}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
