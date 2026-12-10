"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Monitor, Moon, Sun } from "lucide-react";
import { useThemePreferenceContext } from "@/components/memoryos/theme-preference-provider";
import {
  applyThemeToDocument,
  saveLabPreferences,
  type ThemePreference,
} from "@/lib/continuity-lab/lab-preferences-storage";

type FooterLinkItem = {
  label: string;
  href: string;
  external?: boolean;
};

const FOOTER_COLUMNS: {
  num: string;
  heading: string;
  links: FooterLinkItem[];
}[] = [
    {
      num: "01",
      heading: "MODELS",
      links: [
        { label: "MANIFOLD", href: "/research#manifold" },
        { label: "IMPULSE", href: "/research#impulse" },
        { label: "PROBE-1", href: "/research#probe-1" },
        { label: "AEROPROBE-1", href: "/research#aeroprobe-1" },
        { label: "ALL PROGRAMS", href: "/research" },
      ],
    },
    {
      num: "02",
      heading: "INFRASTRUCTURE",
      links: [
        { label: "DATA & GROUND TRUTH", href: "/research#data" },
        { label: "TRAINING & RL", href: "/horos#training" },
        { label: "SIMULATION", href: "/research#simulation" },
        { label: "ORCHESTRATION", href: "/horos#orchestration" },
        { label: "INFERENCE HARNESS", href: "/economics" },
      ],
    },
    {
      num: "03",
      heading: "COMMUNITY",
      links: [
        { label: "X", href: "https://x.com/Horoslabs", external: true },
        {
          label: "LINKEDIN",
          href: "https://www.linkedin.com/company/horoslab",
          external: true,
        },
        {
          label: "DISCORD",
          href: "https://discord.gg/horoslab",
          external: true,
        },
        {
          label: "GITHUB",
          href: "https://github.com/Sunilkumarchavhan9/horoslab",
          external: true,
        },
      ],
    },
    {
      num: "04",
      heading: "RESEARCH",
      links: [
        { label: "RESEARCH THESIS", href: "/research" },
        { label: "BLOG & LAB LOG", href: "/blog" },
        { label: "CHANGELOG", href: "/changelog" },
        { label: "EVALUATION PRINCIPLES", href: "/research#evaluation" },
        { label: "REPRODUCIBILITY", href: "/horos" },
        { label: "GOVERNANCE & SAFETY", href: "/security" },
      ],
    },
    {
      num: "05",
      heading: "LEGAL",
      links: [
        { label: "SECURITY", href: "/security" },
        { label: "PRIVACY POLICY", href: "/privacy" },
        { label: "TERMS OF SERVICE", href: "/terms" },
        { label: "DATA PROVENANCE", href: "/horos#lineage" },
      ],
    },
  ];

export function LandingFooter() {
  const themeCtx = useThemePreferenceContext();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const themeMode: ThemePreference = mounted
    ? (themeCtx?.preference ?? "system")
    : "system";

  const setThemeMode = (mode: ThemePreference) => {
    applyThemeToDocument(mode);
    saveLabPreferences({ theme: mode });
    themeCtx?.setThemePreference(mode);
  };
  return (
    <footer className="relative w-full bg-[#151515] text-[#FFFFFF] font-sans overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10">
        <div className="lg:pl-[152px]">
          <div className="lg:px-10 flex flex-col gap-16">
            {/* Top Two-Column Action Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 border-y border-white/10 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
              <a
                href="#partner-with-horos"
                className="group py-6 sm:pr-8 flex items-center justify-between gap-4 transition-colors"
              >
                <span className="font-sans text-[18px] sm:text-[20px] font-normal text-[#FFFFFF] horos-heatmap-hover-text transition-colors duration-300">
                  Talk to our team
                </span>
                <ArrowRight
                  size={16}
                  className="text-[#FFFFFF] group-hover:translate-x-1 transition-transform"
                />
              </a>

              <Link
                href="/sign-up"
                className="group py-6 sm:pl-8 flex items-center justify-between gap-4 transition-colors"
              >
                <span className="font-sans text-[18px] sm:text-[20px] font-normal text-[#FFFFFF] horos-heatmap-hover-text transition-colors duration-300">
                  Early Access
                </span>
                <ArrowRight
                  size={16}
                  className="text-[#FFFFFF] group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </div>

            {/* 5-Column Directory */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-10">
              {FOOTER_COLUMNS.map((col) => (
                <div
                  key={col.num}
                  className="flex flex-col justify-between gap-10"
                >
                  <div className="flex flex-col gap-4">
                    <span className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68]">
                      {col.heading}
                    </span>
                    <ul className="flex flex-col gap-2">
                      {col.links.map((item) => (
                        <li key={item.label}>
                          {item.external ? (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-mono text-[10px] tracking-[0.06em] uppercase text-[#d6d6ce] hover:text-[#FFFFFF] transition-colors"
                            >
                              {item.label}
                            </a>
                          ) : (
                            <Link
                              href={item.href}
                              className="font-mono text-[10px] tracking-[0.06em] uppercase text-[#d6d6ce] hover:text-[#FFFFFF] transition-colors"
                            >
                              {item.label}
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <span className="font-mono text-[10px] text-[#555550]">
                    {col.num}
                  </span>
                </div>
              ))}
            </div>

            {/* Oversized Centered Full-Width HOROS LAB Wordmark */}
            <div
              className="group pt-4 select-none w-full flex justify-center"
              style={{ containerType: "inline-size" }}
            >
              <div
                className="w-full text-center font-sans font-semibold tracking-[0.09em] uppercase leading-[0.88] whitespace-nowrap text-white/[0.08] horos-heatmap-hover-text transition-colors duration-500 cursor-default"
                style={{ fontSize: "clamp(34px, 13.5cqw, 180px)" }}
              >
                HOROS LAB
              </div>
            </div>

            {/* Bottom Legal Bar + Theme Switcher */}
            <div className="relative z-[60] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68]">
              <div className="flex flex-wrap items-center gap-4">
                <span>
                  © 2026 HOROS LAB. FRONTIER AI RESEARCH &amp; INFRASTRUCTURE.
                </span>

                <div
                  className="inline-flex items-center gap-1"
                  role="group"
                  aria-label="Theme preference"
                >
                  <button
                    type="button"
                    title="System theme"
                    aria-pressed={themeMode === "system"}
                    onClick={() => setThemeMode("system")}
                    aria-label="System theme"
                    className={`w-7 h-7 flex items-center justify-center transition-colors cursor-pointer ${themeMode === "system"
                        ? "bg-[#222222] text-[#FFFFFF]"
                        : "text-[#6f6f68] hover:text-[#FFFFFF]"
                      }`}
                  >
                    <Monitor size={13} />
                  </button>
                  <button
                    type="button"
                    title="Light theme"
                    aria-pressed={themeMode === "light"}
                    onClick={() => setThemeMode("light")}
                    aria-label="Light theme"
                    className={`w-7 h-7 flex items-center justify-center transition-colors cursor-pointer ${themeMode === "light"
                        ? "bg-[#222222] text-[#FFFFFF]"
                        : "text-[#6f6f68] hover:text-[#FFFFFF]"
                      }`}
                  >
                    <Sun size={13} />
                  </button>
                  <button
                    type="button"
                    title="Dark theme"
                    aria-pressed={themeMode === "dark"}
                    onClick={() => setThemeMode("dark")}
                    aria-label="Dark theme"
                    className={`w-7 h-7 flex items-center justify-center transition-colors cursor-pointer ${themeMode === "dark"
                        ? "bg-[#222222] text-[#FFFFFF]"
                        : "text-[#6f6f68] hover:text-[#FFFFFF]"
                      }`}
                  >
                    <Moon size={13} />
                  </button>
                </div>
              </div>

              <span>ALL RIGHTS RESERVED.</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
