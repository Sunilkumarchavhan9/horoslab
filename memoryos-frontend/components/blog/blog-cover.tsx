import React from "react";
import type { ResearchNote } from "@/content/research/research-data";

export function BlogCover({
  variant,
  title,
  subtitle,
}: {
  variant: ResearchNote["coverVariant"];
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden border border-white/10 bg-[#0b0b0b]">
      {/* Subtle coordinate grid */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {variant === "benchmarks" && (
        <svg viewBox="0 0 400 225" className="absolute inset-0 w-full h-full">
          <defs>
            <radialGradient id="bmGlow" cx="50%" cy="55%" r="55%">
              <stop offset="0%" stopColor="#a3e635" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#0b0b0b" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="225" fill="url(#bmGlow)" />
          <path
            d="M 20 175 L 95 140 L 165 48 L 245 150 L 320 118 L 380 96"
            fill="none"
            stroke="#a3e635"
            strokeWidth="1.5"
            strokeOpacity="0.85"
          />
          <path
            d="M 20 190 L 95 162 L 165 110 L 245 165 L 320 142 L 380 128"
            fill="none"
            stroke="#F0EFE2"
            strokeWidth="1"
            strokeOpacity="0.35"
            strokeDasharray="3 3"
          />
          {[95, 165, 245, 320].map((x, idx) => (
            <circle
              key={x}
              cx={x}
              cy={[140, 48, 150, 118][idx]}
              r="3"
              fill="#a3e635"
            />
          ))}
        </svg>
      )}

      {variant === "scaling" && (
        <svg viewBox="0 0 400 225" className="absolute inset-0 w-full h-full">
          <defs>
            <radialGradient id="scGlow" cx="65%" cy="45%" r="60%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.25" />
              <stop offset="60%" stopColor="#a3e635" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#0b0b0b" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="225" fill="url(#scGlow)" />
          {[-40, -20, 0, 20, 40].map((offset, i) => (
            <path
              key={offset}
              d={`M 0 ${115 + offset} Q 120 ${55 - offset} 220 ${115 + offset * 0.5} T 400 ${110 - offset}`}
              fill="none"
              stroke={i === 2 ? "#a3e635" : "#7dd3fc"}
              strokeOpacity={i === 2 ? 0.75 : 0.3}
              strokeWidth={i === 2 ? 1.4 : 0.9}
            />
          ))}
        </svg>
      )}

      {variant === "governance" && (
        <svg viewBox="0 0 400 225" className="absolute inset-0 w-full h-full">
          <defs>
            <radialGradient id="gvGlow" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#a3e635" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0b0b0b" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="225" fill="url(#gvGlow)" />
          {[56, 86, 116].map((r, i) => (
            <rect
              key={r}
              x={200 - r * 1.4}
              y={112.5 - r * 0.7}
              width={r * 2.8}
              height={r * 1.4}
              fill="none"
              stroke={i === 0 ? "#a3e635" : "#F0EFE2"}
              strokeOpacity={i === 0 ? 0.7 : 0.22}
              strokeDasharray={i === 1 ? "4 4" : undefined}
              strokeWidth="1"
            />
          ))}
        </svg>
      )}

      {variant === "probe1" && (
        <svg viewBox="0 0 400 225" className="absolute inset-0 w-full h-full">
          <defs>
            <radialGradient id="prGlow" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#75bf00" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#0b0b0b" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="225" fill="url(#prGlow)" />
          <polygon
            points="200,28 282,58 312,112 282,167 200,197 118,167 88,112 118,58"
            fill="none"
            stroke="#a3e635"
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />
          <polygon
            points="200,56 254,76 274,112 254,149 200,169 146,149 126,112 146,76"
            fill="none"
            stroke="#F0EFE2"
            strokeOpacity="0.28"
            strokeDasharray="3 3"
            strokeWidth="1"
          />
        </svg>
      )}

      {/* Subtle vignette + crisp centered typographic mark */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/35 flex flex-col items-center justify-center px-4 text-center">
        <span className="font-mono text-[13px] sm:text-[14px] tracking-[0.16em] uppercase text-[#FFFFFF] font-medium">
          {title}
        </span>
        {subtitle && (
          <span className="mt-1.5 font-mono text-[9.5px] tracking-[0.12em] uppercase text-[#A0A098]">
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}
