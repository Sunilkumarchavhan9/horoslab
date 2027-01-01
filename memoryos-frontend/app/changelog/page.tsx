"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, ChevronUp, Volume2, VolumeX } from "lucide-react";
import { LandingNavbar } from "@/components/landing/landing-navbar";
import { LandingFooter } from "@/components/landing/landing-footer";
import { LAB_LOG_ENTRIES } from "@/content/research/research-data";
import {
  HEATMAP_COLORS,
  HeatmapPixelStrip,
  PixelMatrixBackdrop,
  SplitPixelButton,
} from "@/components/editorial/heatmap-primitives";

const VISIBLE_TICK_HALF_WINDOW = 4; // up to 9 ticks visible at once

function formatTag(tag: string) {
  return tag.replaceAll("_", " ");
}

export default function ChangelogPage() {
  const [selectedTag, setSelectedTag] = useState<string>("ALL");
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const wheelRef = useRef<HTMLDivElement | null>(null);
  const wheelSyncingRef = useRef(false);
  const lastSnappedIdxRef = useRef(0);

  const availableTags = useMemo(() => {
    const uniq = Array.from(new Set(LAB_LOG_ENTRIES.map((e) => e.tag)));
    return ["ALL", ...uniq.slice(0, 6)];
  }, []);

  const filteredEntries = useMemo(
    () =>
      selectedTag === "ALL"
        ? LAB_LOG_ENTRIES
        : LAB_LOG_ENTRIES.filter((e) => e.tag === selectedTag),
    [selectedTag]
  );

  const playTick = useCallback(
    (kind: "hover" | "select") => {
      if (!soundEnabled || typeof window === "undefined") return;
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return;
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioCtx();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === "suspended") {
          ctx.resume().catch(() => {});
        }
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        if (kind === "hover") {
          osc.type = "triangle";
          osc.frequency.setValueAtTime(1180, now);
          osc.frequency.exponentialRampToValueAtTime(640, now + 0.012);
          gain.gain.setValueAtTime(0.03, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.014);
          osc.start(now);
          osc.stop(now + 0.016);
        } else {
          osc.type = "sine";
          osc.frequency.setValueAtTime(520, now);
          osc.frequency.exponentialRampToValueAtTime(240, now + 0.026);
          gain.gain.setValueAtTime(0.07, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);
          osc.start(now);
          osc.stop(now + 0.034);
        }
      } catch {
        // Ignore audio errors when autoplay is blocked
      }
    },
    [soundEnabled]
  );

  useEffect(() => {
    setActiveIdx(0);
    setHoveredIdx(null);
  }, [selectedTag]);

  useEffect(() => {
    const elements = filteredEntries
      .map((e) => document.getElementById(`changelog-entry-${e.id}`))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const idx = elements.indexOf(visible[0].target as HTMLElement);
          if (idx !== -1) setActiveIdx(idx);
        }
      },
      { rootMargin: "-22% 0px -52% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [filteredEntries]);

  const ITEM_H = 36;

  // Keep Apple wheel smoothly synced when page scrolls to a new entry
  useEffect(() => {
    const el = wheelRef.current;
    if (!el || wheelSyncingRef.current) return;
    const targetTop = activeIdx * ITEM_H;
    if (Math.abs(el.scrollTop - targetTop) > 2) {
      el.scrollTo({ top: targetTop, behavior: "smooth" });
    }
  }, [activeIdx]);

  const scrollToEntry = (idx: number) => {
    if (filteredEntries.length === 0) return;
    const clamped = Math.max(0, Math.min(filteredEntries.length - 1, idx));
    playTick("select");
    setActiveIdx(clamped);
    lastSnappedIdxRef.current = clamped;
    if (wheelRef.current) {
      wheelRef.current.scrollTo({ top: clamped * ITEM_H, behavior: "smooth" });
    }
    const el = document.getElementById(
      `changelog-entry-${filteredEntries[clamped].id}`
    );
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleWheelScroll = () => {
    const el = wheelRef.current;
    if (!el || filteredEntries.length === 0) return;
    const idx = Math.max(
      0,
      Math.min(filteredEntries.length - 1, Math.round(el.scrollTop / ITEM_H))
    );
    if (idx !== lastSnappedIdxRef.current) {
      lastSnappedIdxRef.current = idx;
      wheelSyncingRef.current = true;
      playTick("hover");
      setActiveIdx(idx);
      const target = document.getElementById(
        `changelog-entry-${filteredEntries[idx].id}`
      );
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      window.setTimeout(() => {
        wheelSyncingRef.current = false;
      }, 420);
    }
  };

  const focusIdx = hoveredIdx !== null ? hoveredIdx : activeIdx;
  const total = filteredEntries.length;

  return (
    <div className="horos-landing-root min-h-screen bg-[#f6f6f3] text-[#151515] dark:bg-[#151515] dark:text-[#F0EFE2] font-sans selection:bg-[#151515] selection:text-white dark:selection:bg-white dark:selection:text-[#151515] flex flex-col">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes horos-square-ripple {
              0% { transform: scale(1); opacity: 0.7; }
              70% { transform: scale(2.4); opacity: 0; }
              100% { transform: scale(2.4); opacity: 0; }
            }
            .horos-node-ring {
              animation: horos-square-ripple 2.4s cubic-bezier(0.22, 1, 0.36, 1) infinite;
            }
            .horos-dial-tick {
              transition:
                transform 320ms cubic-bezier(0.22, 1, 0.36, 1),
                opacity 320ms cubic-bezier(0.22, 1, 0.36, 1),
                filter 320ms cubic-bezier(0.22, 1, 0.36, 1),
                width 320ms cubic-bezier(0.22, 1, 0.36, 1);
              will-change: transform, opacity, filter;
            }
          `,
        }}
      />

      <div className="relative z-[100]">
        <LandingNavbar />
      </div>

      <main className="horos-research-article flex-grow w-full pt-28 sm:pt-32 pb-24">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-8 lg:px-10">
          {/* Header block aligned cleanly with the right content column */}
          <div className="lg:pl-[148px]">
            <div className="relative bg-[#fafafa] dark:bg-[#101010] px-6 sm:px-10 py-12 overflow-hidden">
              <PixelMatrixBackdrop tone="auto" className="opacity-70" />
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#71717a] dark:text-[#888] mb-3">
                    HOROS Lab Chronicle
                  </div>
                  <h1 className="text-[38px] sm:text-[46px] font-serif font-normal tracking-tight text-[#111111] dark:text-[#FFFFFF] leading-none">
                    Changelog
                  </h1>
                </div>
                <div className="md:max-w-md md:justify-self-end">
                  <p className="text-[15px] leading-[1.65] text-[#27272a] dark:text-[#d6d6ce] font-normal">
                    A calm chronological record of engineering milestones across simulation, control, safety verification, and world models.
                  </p>
                  <div className="mt-5">
                    <SplitPixelButton
                      href="/research/probe-1#qualification-appendix"
                      label="Open Probe One Equations"
                      variant="edge-bar"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Clean single-row category filter */}
            <div className="flex flex-wrap items-center gap-1.5 pt-6 pb-2 font-mono text-[10px] tracking-[0.08em] uppercase">
              {availableTags.map((tag) => {
                const selected = selectedTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      playTick("select");
                      setSelectedTag(tag);
                    }}
                    className={`px-2.5 py-1 transition-colors cursor-pointer whitespace-nowrap ${
                      selected
                        ? "bg-[#151515] text-[#F0EFE2] dark:bg-[#F0EFE2] dark:text-[#151515] font-medium"
                        : "text-[#71717a] dark:text-[#888] hover:text-[#111111] dark:hover:text-white"
                    }`}
                  >
                    {tag === "ALL" ? "ALL" : formatTag(tag)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Left sliding Apple-style dial + Monochrome editorial timeline */}
          <div className="mt-4 grid grid-cols-1 lg:grid-cols-[128px_1fr] items-start gap-5">
            {/* Minimal floating Apple Scroll-Snap Scale Scroller */}
            <aside
              aria-label="Changelog Apple wheel scroller"
              onMouseLeave={() => setHoveredIdx(null)}
              className="hidden lg:flex lg:sticky lg:top-32 pt-8 flex-col items-end pr-4 gap-2 select-none"
            >
              <div
                className="relative w-[108px] h-[252px] overflow-hidden"
                style={{
                  maskImage:
                    "linear-gradient(to bottom, transparent 0%, black 24%, black 76%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, transparent 0%, black 24%, black 76%, transparent 100%)",
                }}
              >
                {/* Native momentum scroll-snap wheel with ruler scale ticks & minor points */}
                <div
                  ref={wheelRef}
                  onScroll={handleWheelScroll}
                  className="h-full overflow-y-auto snap-y snap-mandatory no-scrollbar"
                  style={{
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                    paddingTop: "108px",
                    paddingBottom: "108px",
                  }}
                >
                  {filteredEntries.map((entry, realIdx) => {
                    const accent = HEATMAP_COLORS[realIdx % HEATMAP_COLORS.length];
                    const offset = realIdx - focusIdx;
                    const dist = Math.abs(offset);
                    const isFocused = dist === 0;
                    const chapterNum = String(realIdx + 1).padStart(2, "0");

                    const scale =
                      dist === 0 ? 1.24 : dist === 1 ? 1.0 : dist === 2 ? 0.88 : 0.78;
                    const opacity =
                      dist === 0 ? 1 : dist === 1 ? 0.58 : dist === 2 ? 0.32 : 0.16;
                    const blurPx =
                      dist === 0 ? 0 : dist === 1 ? 0.4 : dist === 2 ? 0.85 : 1.25;
                    const barWidth =
                      dist === 0 ? 28 : dist === 1 ? 16 : dist === 2 ? 10 : 6;

                    return (
                      <div key={entry.id} className="snap-center h-[36px] flex flex-col items-end justify-center pr-2 relative">
                        <button
                          type="button"
                          onClick={() => scrollToEntry(realIdx)}
                          onMouseEnter={() => {
                            if (hoveredIdx !== realIdx) setHoveredIdx(realIdx);
                          }}
                          title={`${chapterNum} · ${entry.title}`}
                          aria-label={`Jump to changelog ${chapterNum}: ${entry.title}`}
                          className="horos-dial-tick w-full flex items-center justify-end gap-2 cursor-pointer origin-right"
                          style={{
                            transform: `scale(${scale})`,
                            opacity,
                            filter: blurPx > 0 ? `blur(${blurPx}px)` : "none",
                          }}
                        >
                          <span
                            className={`font-mono text-[12px] tracking-[0.06em] tabular-nums ${
                              isFocused
                                ? "text-[#111111] dark:text-white font-semibold"
                                : "text-[#71717a] dark:text-[#888]"
                            }`}
                          >
                            {chapterNum}
                          </span>
                          {/* Major ruler tick bar */}
                          <span
                            className="horos-dial-tick h-[2px]"
                            style={{
                              width: `${barWidth}px`,
                              backgroundColor: isFocused ? accent : "currentColor",
                            }}
                          />
                        </button>
                        {/* Minor scale ticks between numbered items */}
                        {realIdx < filteredEntries.length - 1 && (
                          <div
                            className="pointer-events-none absolute -bottom-[7px] right-2 flex flex-col items-end gap-[3px]"
                            style={{ opacity: Math.max(0.08, opacity * 0.35) }}
                            aria-hidden="true"
                          >
                            <span className="w-[5px] h-[1px] bg-current" />
                            <span className="w-[5px] h-[1px] bg-current" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Subtle sound toggle below the Apple wheel */}
              <button
                type="button"
                onClick={() => setSoundEnabled((s) => !s)}
                aria-label={soundEnabled ? "Mute tick sounds" : "Enable tick sounds"}
                title={soundEnabled ? "Mute tick sound" : "Enable tick sound"}
                className="mt-1 inline-flex items-center gap-1.5 px-2 py-1 font-mono text-[9px] tracking-[0.08em] uppercase text-[#71717a] dark:text-[#888] hover:text-[#111111] dark:hover:text-white transition-colors cursor-pointer"
              >
                {soundEnabled ? (
                  <Volume2 size={11} strokeWidth={1.8} />
                ) : (
                  <VolumeX size={11} strokeWidth={1.8} />
                )}
                <span>{soundEnabled ? "SFX" : "MUTE"}</span>
              </button>
            </aside>

            {/* Open monochrome editorial timeline — only the active entry lights up */}
            <div className="relative divide-y divide-black/10 dark:divide-white/10 min-w-0">
              {filteredEntries.map((entry, idx) => {
                const accent = HEATMAP_COLORS[idx % HEATMAP_COLORS.length];
                const isActive = idx === activeIdx;
                const isLast = idx === filteredEntries.length - 1;

                return (
                  <article
                    key={entry.id}
                    id={`changelog-entry-${entry.id}`}
                    className={`scroll-mt-28 relative py-11 sm:py-12 pl-8 sm:pl-12 pr-2 sm:pr-4 grid grid-cols-1 md:grid-cols-[150px_minmax(0,660px)] gap-4 md:gap-10 bg-transparent transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-80 hover:opacity-100"
                    }`}
                  >
                    {/* Crisp monochrome vertical hairline rail */}
                    {!isLast && (
                      <div
                        className="pointer-events-none absolute left-[3px] top-[58px] bottom-[-58px] w-[1px] bg-black/12 dark:bg-white/12"
                        aria-hidden="true"
                      />
                    )}

                    {/* Sharp square pixel node — only active entry lights up in accent color */}
                    <span
                      className="pointer-events-none absolute left-[0px] top-[53px] w-[7px] h-[7px]"
                      aria-hidden="true"
                    >
                      {isActive && (
                        <span
                          className="horos-node-ring absolute inset-0 border"
                          style={{ borderColor: accent }}
                        />
                      )}
                      <span
                        className="block w-full h-full transition-colors duration-300"
                        style={{
                          backgroundColor: isActive ? accent : "currentColor",
                          opacity: isActive ? 1 : 0.28,
                        }}
                      />
                    </span>

                    {/* Calm monochrome date & tag metadata */}
                    <div className="pt-0.5 flex flex-col gap-1.5">
                      <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#71717a] dark:text-[#888]">
                        {entry.date}
                      </div>
                      <div className="font-mono text-[9.5px] tracking-[0.08em] uppercase text-[#a1a1aa] dark:text-[#6f6f68]">
                        {formatTag(entry.tag)}
                      </div>
                    </div>

                    {/* Editorial prose column */}
                    <div>
                      <h2 className="text-[22px] sm:text-[24px] font-semibold tracking-[-0.015em] text-[#111111] dark:text-[#FFFFFF] leading-[1.3]">
                        {entry.title}
                      </h2>
                      <p className="mt-3.5 text-[15.5px] leading-[1.8] text-[#3f3f46] dark:text-[#a1a1aa]">
                        {entry.summary}
                      </p>

                      {entry.metrics && entry.metrics.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {entry.metrics.map((metric) => (
                            <span
                              key={metric}
                              className="inline-flex items-center gap-1.5 bg-black/[0.04] dark:bg-white/[0.05] px-2.5 py-1 font-mono text-[10px] text-[#27272a] dark:text-[#d6d6ce]"
                            >
                              {metric.replaceAll("_", " ")}
                            </span>
                          ))}
                        </div>
                      )}

                      {entry.href && (
                        <div className="mt-6">
                          <SplitPixelButton
                            href={entry.href}
                            label={entry.linkLabel || "Read research note"}
                            variant="chevron"
                          />
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
