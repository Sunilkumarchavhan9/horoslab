"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

/** Exact HOROS heatmap rainbow palette reused from landing-navbar.tsx */
export const HEATMAP_COLORS = [
  "#2563eb",
  "#06b6d4",
  "#75bf00",
  "#eab308",
  "#f97316",
  "#ec4899",
  "#8b5cf6",
] as const;

export const HEATMAP_COLORS_LIGHT = [
  "#60a5fa",
  "#2dd4bf",
  "#a3e635",
  "#facc15",
  "#fb923c",
  "#f472b6",
  "#a78bfa",
] as const;

/** Stepped pixel-block horizontal divider strip (inspired by reference diagram header). */
export function HeatmapPixelStrip({
  segments = 42,
  height = 8,
  className = "",
}: {
  segments?: number;
  height?: number;
  className?: string;
}) {
  return (
    <div
      className={`w-full overflow-hidden flex ${className}`}
      style={{ height }}
      aria-hidden="true"
    >
      {Array.from({ length: segments }).map((_, i) => {
        const color = HEATMAP_COLORS[i % HEATMAP_COLORS.length];
        const shade = i % 3 === 0 ? 1 : i % 3 === 1 ? 0.72 : 0.48;
        return (
          <span
            key={i}
            className="flex-1 h-full transition-opacity duration-700"
            style={{
              backgroundColor: color,
              opacity: shade,
            }}
          />
        );
      })}
    </div>
  );
}

/** Static rotated pixel-cube dither mesh with tilted shimmer + cursor-hover radial fill. */
export function PixelMatrixBackdrop({
  tone = "auto",
  className = "",
}: {
  tone?: "auto" | "dark" | "light";
  className?: string;
}) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const parent = host?.parentElement;
    if (!host || !parent) return;

    const onMove = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      host.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      host.style.setProperty("--my", `${e.clientY - rect.top}px`);
      host.style.setProperty("--mh", "1");
    };
    const onLeave = () => {
      host.style.setProperty("--mh", "0");
    };

    parent.addEventListener("pointermove", onMove);
    parent.addEventListener("pointerleave", onLeave);
    return () => {
      parent.removeEventListener("pointermove", onMove);
      parent.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const lightBaseSvg = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">` +
      `<g fill="#151515" fill-opacity="0.09">` +
      `<rect x="0" y="0" width="3" height="3"/><rect x="6" y="0" width="3" height="3"/>` +
      `<rect x="3" y="3" width="3" height="3"/><rect x="9" y="3" width="3" height="3"/>` +
      `<rect x="0" y="6" width="3" height="3"/><rect x="6" y="6" width="3" height="3"/>` +
      `<rect x="18" y="18" width="3" height="3"/><rect x="24" y="18" width="3" height="3"/>` +
      `<rect x="21" y="21" width="3" height="3"/><rect x="27" y="21" width="3" height="3"/>` +
      `<rect x="18" y="24" width="3" height="3"/><rect x="24" y="24" width="3" height="3"/>` +
      `<rect x="36" y="36" width="3" height="3"/><rect x="42" y="36" width="3" height="3"/>` +
      `<rect x="39" y="39" width="3" height="3"/><rect x="45" y="39" width="3" height="3"/>` +
      `<rect x="36" y="42" width="3" height="3"/><rect x="42" y="42" width="3" height="3"/>` +
      `</g></svg>`
  );
  const darkBaseSvg = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">` +
      `<g fill="#ffffff" fill-opacity="0.08">` +
      `<rect x="0" y="0" width="3" height="3"/><rect x="6" y="0" width="3" height="3"/>` +
      `<rect x="3" y="3" width="3" height="3"/><rect x="9" y="3" width="3" height="3"/>` +
      `<rect x="0" y="6" width="3" height="3"/><rect x="6" y="6" width="3" height="3"/>` +
      `<rect x="18" y="18" width="3" height="3"/><rect x="24" y="18" width="3" height="3"/>` +
      `<rect x="21" y="21" width="3" height="3"/><rect x="27" y="21" width="3" height="3"/>` +
      `<rect x="18" y="24" width="3" height="3"/><rect x="24" y="24" width="3" height="3"/>` +
      `<rect x="36" y="36" width="3" height="3"/><rect x="42" y="36" width="3" height="3"/>` +
      `<rect x="39" y="39" width="3" height="3"/><rect x="45" y="39" width="3" height="3"/>` +
      `<rect x="36" y="42" width="3" height="3"/><rect x="42" y="42" width="3" height="3"/>` +
      `</g></svg>`
  );
  const hoverFillSvg = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">` +
      `<g fill-opacity="0.34">` +
      `<rect x="0" y="0" width="3" height="3" fill="#2563eb"/><rect x="6" y="0" width="3" height="3" fill="#06b6d4"/>` +
      `<rect x="3" y="3" width="3" height="3" fill="#75bf00"/><rect x="9" y="3" width="3" height="3" fill="#eab308"/>` +
      `<rect x="0" y="6" width="3" height="3" fill="#f97316"/><rect x="6" y="6" width="3" height="3" fill="#ec4899"/>` +
      `<rect x="18" y="18" width="3" height="3" fill="#8b5cf6"/><rect x="24" y="18" width="3" height="3" fill="#2563eb"/>` +
      `<rect x="21" y="21" width="3" height="3" fill="#06b6d4"/><rect x="27" y="21" width="3" height="3" fill="#75bf00"/>` +
      `<rect x="18" y="24" width="3" height="3" fill="#eab308"/><rect x="24" y="24" width="3" height="3" fill="#f97316"/>` +
      `<rect x="36" y="36" width="3" height="3" fill="#ec4899"/><rect x="42" y="36" width="3" height="3" fill="#8b5cf6"/>` +
      `<rect x="39" y="39" width="3" height="3" fill="#2563eb"/><rect x="45" y="39" width="3" height="3" fill="#06b6d4"/>` +
      `<rect x="36" y="42" width="3" height="3" fill="#75bf00"/><rect x="42" y="42" width="3" height="3" fill="#f97316"/>` +
      `<rect x="12" y="0" width="3" height="3" fill="#8b5cf6"/><rect x="30" y="12" width="3" height="3" fill="#06b6d4"/>` +
      `<rect x="6" y="30" width="3" height="3" fill="#eab308"/><rect x="27" y="36" width="3" height="3" fill="#ec4899"/>` +
      `</g></svg>`
  );

  return (
    <div
      ref={hostRef}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ ["--mx" as string]: "50%", ["--my" as string]: "50%", ["--mh" as string]: "0" }}
      aria-hidden="true"
    >
      {/* Static rotated pixel-cube base layer with subtle in-place tilted pulse */}
      {tone !== "dark" && (
        <div
          className={`absolute -inset-[25%] rotate-[-12deg] animate-[horos-cube-shimmer_6s_ease-in-out_infinite] ${tone === "auto" ? "dark:hidden" : ""}`}
          style={{
            backgroundImage: `url("data:image/svg+xml,${lightBaseSvg}")`,
            backgroundSize: "48px 48px",
          }}
        />
      )}
      {tone !== "light" && (
        <div
          className={`absolute -inset-[25%] rotate-[-12deg] animate-[horos-cube-shimmer_6s_ease-in-out_infinite] ${tone === "auto" ? "hidden dark:block" : ""}`}
          style={{
            backgroundImage: `url("data:image/svg+xml,${darkBaseSvg}")`,
            backgroundSize: "48px 48px",
          }}
        />
      )}

      {/* Hover radial fill layer — blooms outward from cursor in tilted pixel-cube heatmap colors */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: "var(--mh)",
          backgroundImage: `url("data:image/svg+xml,${hoverFillSvg}")`,
          backgroundSize: "48px 48px",
          transform: "rotate(-12deg) scale(1.35)",
          transformOrigin: "center",
          maskImage:
            "radial-gradient(240px circle at var(--mx) var(--my), rgba(0,0,0,1) 0%, rgba(0,0,0,0.55) 45%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(240px circle at var(--mx) var(--my), rgba(0,0,0,1) 0%, rgba(0,0,0,0.55) 45%, transparent 100%)",
        }}
      />

      <style jsx>{`
        @keyframes horos-cube-shimmer {
          0%,
          100% {
            opacity: 0.72;
          }
          50% {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}

/** Sharp 1px bordered technical card with filled square corner ticks. */
export function CornerNodeBox({
  label,
  badge,
  accentColor = HEATMAP_COLORS[1],
  children,
  className = "",
  withMatrix = false,
}: {
  label?: string;
  badge?: string;
  accentColor?: string;
  children: React.ReactNode;
  className?: string;
  withMatrix?: boolean;
}) {
  return (
    <div
      className={`relative border bg-white dark:bg-[#121212] ${className}`}
      style={{ borderColor: `${accentColor}66` }}
    >
      {withMatrix && <PixelMatrixBackdrop tone="auto" className="opacity-70" />}

      {/* Four sharp corner node ticks */}
      <span
        className="absolute -top-[3px] -left-[3px] w-[5px] h-[5px]"
        style={{ backgroundColor: accentColor }}
        aria-hidden="true"
      />
      <span
        className="absolute -top-[3px] -right-[3px] w-[5px] h-[5px]"
        style={{ backgroundColor: accentColor }}
        aria-hidden="true"
      />
      <span
        className="absolute -bottom-[3px] -left-[3px] w-[5px] h-[5px]"
        style={{ backgroundColor: accentColor }}
        aria-hidden="true"
      />
      <span
        className="absolute -bottom-[3px] -right-[3px] w-[5px] h-[5px]"
        style={{ backgroundColor: accentColor }}
        aria-hidden="true"
      />

      {(label || badge) && (
        <div
          className="relative z-10 flex items-center justify-between gap-3 px-4 py-2 border-b"
          style={{ borderColor: `${accentColor}30` }}
        >
          {label ? (
            <span
              className="font-mono text-[10px] tracking-[0.12em] uppercase"
              style={{ color: accentColor }}
            >
              {label}
            </span>
          ) : (
            <span />
          )}
          {badge && (
            <span
              className="font-mono text-[9.5px] tracking-[0.08em] uppercase px-2 py-0.5 text-[#0a0a0a] font-medium"
              style={{ backgroundColor: accentColor }}
            >
              {badge}
            </span>
          )}
        </div>
      )}

      <div className="relative z-10">{children}</div>
    </div>
  );
}

/** Split-tile rectangular action button with pixel-rainbow edge bar or pixel chevron. */
export function SplitPixelButton({
  href,
  label,
  variant = "chevron",
  className = "",
  onClick,
  type = "button",
  disabled = false,
}: {
  href?: string;
  label: string;
  variant?: "chevron" | "edge-bar";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const inner =
    variant === "edge-bar" ? (
      <span className="horos-btn-edge group/btn relative inline-flex items-center h-10 border border-[#111111]/25 dark:border-white/20 bg-[#080808] hover:border-white/40 transition-colors duration-300 overflow-hidden select-none">
        {/* Clean subtle heatmap light-beam sweep traveling left -> right behind text (no noisy checkerboard) */}
        <span
          className="horos-btn-edge-beam pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 opacity-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(37,99,235,0.16) 20%, rgba(6,182,212,0.22) 40%, rgba(117,191,0,0.18) 60%, rgba(236,72,153,0.18) 80%, transparent 100%)",
          }}
          aria-hidden="true"
        />

        {/* Hairline 1.5px bottom heatmap scanline — stops cleanly at the right rainbow bar */}
        <span
          className="horos-btn-edge-line pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-0 horos-heatmap-line transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          aria-hidden="true"
        />

        {/* Traveling vertical heatmap rainbow bar: glides left -> right, then flows smoothly top -> bottom */}
        <span
          className="horos-btn-edge-bar pointer-events-none absolute top-0 bottom-0 left-0 w-2.5 flex flex-col z-20 transition-[left] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          aria-hidden="true"
        >
          {HEATMAP_COLORS.slice(0, 5).map((c, idx) => (
            <span
              key={c}
              className="horos-edge-seg flex-1"
              style={{
                backgroundColor: c,
                animationDelay: `${480 + idx * 140}ms`,
              }}
            />
          ))}
        </span>

        {/* Label smoothly shifts to animated heatmap rainbow text on hover, nudging left for balanced right bar */}
        <span className="horos-btn-edge-label horos-on-dark-text relative z-10 pl-6 pr-5 flex items-center font-sans text-[13px] tracking-[0.01em] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
          <span className="horos-on-dark-text horos-heatmap-hover-text transition-colors duration-300" style={{ color: "#FFFFFF" }}>
            {label}
          </span>
        </span>

        <style jsx>{`
          .horos-btn-edge:hover .horos-btn-edge-bar {
            left: calc(100% - 10px);
          }
          .horos-btn-edge:hover .horos-btn-edge-line {
            width: calc(100% - 10px);
          }
          .horos-btn-edge:hover .horos-btn-edge-beam {
            opacity: 1;
            left: 120%;
          }
          .horos-btn-edge:hover .horos-btn-edge-label {
            transform: translateX(-0.625rem);
          }
          .horos-btn-edge:hover .horos-edge-seg {
            animation: horos-edge-waterfall 1.6s ease-in-out infinite;
          }
          @keyframes horos-edge-waterfall {
            0%,
            100% {
              opacity: 0.7;
              filter: brightness(0.95);
            }
            38% {
              opacity: 1;
              filter: brightness(1.45);
            }
          }
        `}</style>
      </span>
    ) : (
      <span className="horos-btn-chevron group/btn relative inline-flex items-center h-10 border border-black/20 dark:border-white/20 bg-white dark:bg-[#151515] hover:border-black/45 dark:hover:border-white/45 transition-colors overflow-hidden">
        {/* 2px heatmap rainbow top progress rail — stops right at the black arrow tile */}
        <span
          className="horos-btn-chevron-rail pointer-events-none absolute top-0 left-0 h-[2px] w-0 horos-heatmap-line z-10 transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          aria-hidden="true"
        />
        <span
          className="horos-btn-chevron-tile pointer-events-none absolute top-[1px] bottom-[1px] left-[1px] w-9 bg-[#050505] flex items-center justify-center z-20 overflow-hidden transition-[left] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          aria-hidden="true"
        >
          <svg
            width="16"
            height="14"
            viewBox="0 0 9 8"
            className="overflow-visible"
          >
            {/* Conveyor fade — chevrons flow smoothly in from the left, pause briefly, and exit right */}
            <g className="horos-chevron-trail">
              <rect x="0" y="0" width="1" height="1" fill="#f97316" />
              <rect x="1" y="1" width="1" height="1" fill="#eab308" />
              <rect x="2" y="2" width="1" height="1" fill="#75bf00" />
              <rect x="3" y="3" width="1" height="1" fill="#06b6d4" />
              <rect x="3" y="4" width="1" height="1" fill="#2563eb" />
              <rect x="2" y="5" width="1" height="1" fill="#8b5cf6" />
              <rect x="1" y="6" width="1" height="1" fill="#ec4899" />
              <rect x="0" y="7" width="1" height="1" fill="#f97316" />
            </g>
            <g className="horos-chevron-lead">
              <rect x="4" y="0" width="1" height="1" fill="#ec4899" />
              <rect x="5" y="1" width="1" height="1" fill="#8b5cf6" />
              <rect x="6" y="2" width="1" height="1" fill="#2563eb" />
              <rect x="7" y="3" width="1" height="1" fill="#06b6d4" />
              <rect x="7" y="4" width="1" height="1" fill="#75bf00" />
              <rect x="6" y="5" width="1" height="1" fill="#eab308" />
              <rect x="5" y="6" width="1" height="1" fill="#f97316" />
              <rect x="4" y="7" width="1" height="1" fill="#ec4899" />
            </g>
          </svg>
        </span>
        <span className="horos-btn-chevron-label pl-[50px] pr-4 flex items-center font-sans text-[13px] text-[#111111] dark:text-[#F0EFE2] group-hover/btn:text-black dark:group-hover/btn:text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
          {label}
        </span>
        <style jsx>{`
          .horos-btn-chevron:hover .horos-btn-chevron-tile {
            left: calc(100% - 37px);
          }
          .horos-btn-chevron:hover .horos-btn-chevron-rail {
            width: calc(100% - 37px);
          }
          .horos-btn-chevron:hover .horos-btn-chevron-label {
            transform: translateX(-2.15rem);
          }
          .horos-btn-chevron:hover .horos-chevron-trail {
            animation: horos-chevron-conveyor 1.4s cubic-bezier(0.22, 1, 0.36, 1) 480ms infinite;
          }
          .horos-btn-chevron:hover .horos-chevron-lead {
            animation: horos-chevron-conveyor 1.4s cubic-bezier(0.22, 1, 0.36, 1) 700ms infinite;
          }
          @keyframes horos-chevron-conveyor {
            0% {
              opacity: 0;
              transform: translateX(-4.5px);
            }
            25% {
              opacity: 1;
              transform: translateX(0);
            }
            55% {
              opacity: 1;
              transform: translateX(0);
            }
            85%,
            100% {
              opacity: 0;
              transform: translateX(4.5px);
            }
          }
        `}</style>
      </span>
    );

  if (href) {
    return (
      <Link href={href} className={`inline-block ${className}`}>
        {inner}
      </Link>
    );
  }
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`inline-block cursor-pointer disabled:opacity-60 disabled:cursor-wait ${className}`}
    >
      {inner}
    </button>
  );
}

/** Bordered math equation frame with corner ticks, animated dot backdrop, and clean legend. */
export function FormulaBox({
  title,
  tag,
  equation,
  description,
  variables,
  accentColor = HEATMAP_COLORS[0],
  children,
}: {
  title: string;
  tag?: string;
  equation: string;
  description?: string;
  variables?: { symbol: string; meaning: string }[];
  accentColor?: string;
  children?: React.ReactNode;
}) {
  return (
    <CornerNodeBox
      label={title}
      badge={tag}
      accentColor={accentColor}
      withMatrix
      className="my-7"
    >
      <div className="px-5 py-6 sm:px-7">
        <div
          className="border px-4 py-5 sm:px-6 text-center bg-[#f8f9fa] dark:bg-[#090909]/90 font-serif text-[19px] sm:text-[23px] tracking-[0.02em] text-[#111111] dark:text-[#FFFFFF] leading-relaxed"
          style={{ borderColor: `${accentColor}50` }}
        >
          {equation}
        </div>

        {description && (
          <p className="mt-4 text-[13.5px] leading-[1.7] text-[#3f3f46] dark:text-[#d6d6ce]">
            {description}
          </p>
        )}

        {variables && variables.length > 0 && (
          <div className="mt-4 pt-3 border-t border-black/10 dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-[12.5px]">
            {variables.map((v) => (
              <div key={v.symbol} className="flex items-baseline gap-2.5">
                <span
                  className="font-serif italic text-[14px] shrink-0"
                  style={{ color: accentColor }}
                >
                  {v.symbol}
                </span>
                <span className="text-[#52525b] dark:text-[#a8a89f]">{v.meaning}</span>
              </div>
            ))}
          </div>
        )}

        {children && <div className="mt-5 pt-4 border-t border-black/10 dark:border-white/10">{children}</div>}
      </div>
    </CornerNodeBox>
  );
}

/** Real-time interactive calculator for Probe-1 qualification gates. */
export function InteractiveSafetyGateCalc() {
  const [pegTipZMm, setPegTipZMm] = useState(17.5);
  const [radialMm, setRadialMm] = useState(0.28);
  const [forceN, setForceN] = useState(12.0);
  const [durationMs, setDurationMs] = useState(10);

  const metrics = useMemo(() => {
    const mouthZMm = 35.0;
    const depthMm = mouthZMm - pegTipZMm;
    const overPen = depthMm > 35.1;
    const depthPass = !overPen && depthMm >= 17.5;
    const radialPass = radialMm <= 0.45;
    const peakPass = forceN <= 50.0;
    const sustainedFail = forceN > 25.0 && durationMs >= 20;
    const impulseNs = (forceN * durationMs) / 1000;
    const overall =
      overPen || !peakPass || sustainedFail
        ? { label: "Fail", color: "#ec4899" }
        : depthPass && radialPass
          ? { label: "Clear", color: "#75bf00" }
          : { label: "Approach Only", color: "#eab308" };
    return { depthMm, overPen, depthPass, radialPass, peakPass, sustainedFail, impulseNs, overall };
  }, [pegTipZMm, radialMm, forceN, durationMs]);

  return (
    <CornerNodeBox
      label="Interactive Safety Gate Sandbox"
      badge={metrics.overall.label}
      accentColor={metrics.overall.color}
      withMatrix
      className="my-8"
    >
      <div className="p-5 sm:p-6">
        <p className="text-[13px] leading-[1.65] text-[#3f3f46] dark:text-[#c8c7ba] mb-5">
          Explore the exact geometric and contact rules proposed for full episode qualification. Move each control to observe how insertion depth, radial clearance, peak load, sustained duration, and impulse respond in real time.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <label className="block">
            <div className="flex justify-between text-[12px] mb-1.5">
              <span className="text-[#18181b] dark:text-[#e5e5dc]">Peg tip height</span>
              <span className="font-mono text-[#0891b2] dark:text-[#06b6d4]">{pegTipZMm.toFixed(1)} mm</span>
            </div>
            <input
              type="range"
              min={0}
              max={60}
              step={0.5}
              value={pegTipZMm}
              onChange={(e) => setPegTipZMm(Number(e.target.value))}
              className="w-full accent-[#06b6d4]"
            />
          </label>

          <label className="block">
            <div className="flex justify-between text-[12px] mb-1.5">
              <span className="text-[#18181b] dark:text-[#e5e5dc]">Radial offset from center</span>
              <span className="font-mono text-[#2563eb]">{radialMm.toFixed(2)} mm</span>
            </div>
            <input
              type="range"
              min={0}
              max={2.0}
              step={0.01}
              value={radialMm}
              onChange={(e) => setRadialMm(Number(e.target.value))}
              className="w-full accent-[#2563eb]"
            />
          </label>

          <label className="block">
            <div className="flex justify-between text-[12px] mb-1.5">
              <span className="text-[#18181b] dark:text-[#e5e5dc]">Contact force magnitude</span>
              <span className="font-mono text-[#ea580c] dark:text-[#f97316]">{forceN.toFixed(1)} N</span>
            </div>
            <input
              type="range"
              min={0}
              max={80}
              step={0.5}
              value={forceN}
              onChange={(e) => setForceN(Number(e.target.value))}
              className="w-full accent-[#f97316]"
            />
          </label>

          <label className="block">
            <div className="flex justify-between text-[12px] mb-1.5">
              <span className="text-[#18181b] dark:text-[#e5e5dc]">Contiguous load duration</span>
              <span className="font-mono text-[#7c3aed] dark:text-[#8b5cf6]">{durationMs} ms</span>
            </div>
            <input
              type="range"
              min={10}
              max={100}
              step={10}
              value={durationMs}
              onChange={(e) => setDurationMs(Number(e.target.value))}
              className="w-full accent-[#8b5cf6]"
            />
          </label>
        </div>

        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-black/10 dark:border-white/10">
          <div className="border border-black/10 dark:border-white/10 bg-[#f8f9fa] dark:bg-[#090909] p-3">
            <div className="text-[10px] uppercase tracking-[0.08em] text-[#71717a] dark:text-[#888]">Depth</div>
            <div
              className="mt-1 font-mono text-[15px]"
              style={{ color: metrics.overPen ? "#ec4899" : metrics.depthPass ? "#65a30d" : "#ca8a04" }}
            >
              {metrics.depthMm.toFixed(1)} mm
            </div>
            <div className="text-[10px] text-[#71717a] dark:text-[#777] mt-0.5">Target 17.5 mm</div>
          </div>

          <div className="border border-black/10 dark:border-white/10 bg-[#f8f9fa] dark:bg-[#090909] p-3">
            <div className="text-[10px] uppercase tracking-[0.08em] text-[#71717a] dark:text-[#888]">Clearance</div>
            <div
              className="mt-1 font-mono text-[15px]"
              style={{ color: metrics.radialPass ? "#65a30d" : "#ca8a04" }}
            >
              {metrics.radialPass ? "Inside" : "Outside"}
            </div>
            <div className="text-[10px] text-[#71717a] dark:text-[#777] mt-0.5">Limit 0.45 mm</div>
          </div>

          <div className="border border-black/10 dark:border-white/10 bg-[#f8f9fa] dark:bg-[#090909] p-3">
            <div className="text-[10px] uppercase tracking-[0.08em] text-[#71717a] dark:text-[#888]">Load State</div>
            <div
              className="mt-1 font-mono text-[15px]"
              style={{ color: !metrics.peakPass || metrics.sustainedFail ? "#ec4899" : "#0891b2" }}
            >
              {!metrics.peakPass ? "Peak Trip" : metrics.sustainedFail ? "Sustained" : "Within Limit"}
            </div>
            <div className="text-[10px] text-[#71717a] dark:text-[#777] mt-0.5">25 N / 50 N peak</div>
          </div>

          <div className="border border-black/10 dark:border-white/10 bg-[#f8f9fa] dark:bg-[#090909] p-3">
            <div className="text-[10px] uppercase tracking-[0.08em] text-[#71717a] dark:text-[#888]">Impulse</div>
            <div className="mt-1 font-mono text-[15px] text-[#7c3aed] dark:text-[#a78bfa]">
              {metrics.impulseNs.toFixed(3)} N·s
            </div>
            <div className="text-[10px] text-[#71717a] dark:text-[#777] mt-0.5">Owner pending</div>
          </div>
        </div>
      </div>
    </CornerNodeBox>
  );
}
