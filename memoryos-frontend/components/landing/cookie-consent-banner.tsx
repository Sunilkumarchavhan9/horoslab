"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { SlidersHorizontal, X } from "lucide-react";

const CONSENT_STORAGE_KEY = "horos.cookie.consent.v1";
const CONSENT_COOKIE_NAME = "horos_cookie_consent";

interface CookieConsentState {
  essential: true;
  analytics: boolean;
  updatedAt: string;
}

function readStoredConsent(): CookieConsentState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieConsentState>;
    if (typeof parsed.analytics === "boolean") {
      return {
        essential: true,
        analytics: parsed.analytics,
        updatedAt: parsed.updatedAt || new Date().toISOString(),
      };
    }
  } catch {
    return null;
  }
  return null;
}

function persistConsent(analytics: boolean) {
  const payload: CookieConsentState = {
    essential: true,
    analytics,
    updatedAt: new Date().toISOString(),
  };

  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(payload));
    document.cookie = `${CONSENT_COOKIE_NAME}=${analytics ? "all" : "essential"}; max-age=31536000; path=/; SameSite=Lax`;

    const win = window as Window & {
      posthog?: {
        opt_in_capturing?: () => void;
        opt_out_capturing?: () => void;
      };
    };
    if (win.posthog) {
      if (analytics) {
        win.posthog.opt_in_capturing?.();
      } else {
        win.posthog.opt_out_capturing?.();
      }
    }
  } catch {
    // Ignore storage failures in restricted contexts
  }
}

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);

  useEffect(() => {
    const existing = readStoredConsent();
    if (!existing) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const handleSave = (analytics: boolean) => {
    persistConsent(analytics);
    setVisible(false);
  };

  return (
    <aside
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:w-[420px] z-[70] bg-[#0b0b0b] text-[#FFFFFF] border border-white/15 shadow-2xl font-sans"
    >
      {/* Corner Calibration Brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -left-px w-2 h-2 border-t border-l border-white/45"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -right-px w-2 h-2 border-t border-r border-white/45"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -left-px w-2 h-2 border-b border-l border-white/45"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -right-px w-2 h-2 border-b border-r border-white/45"
      />

      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-[#121212]">
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#9e9e94]">
          <span className="w-1.5 h-1.5 rounded-full horos-heatmap-line shrink-0" />
          <span className="text-[#FFFFFF]">HOROS LAB · COOKIES</span>
        </div>
        <button
          type="button"
          onClick={() => handleSave(false)}
          aria-label="Close and accept essential cookies only"
          className="text-[#6f6f68] hover:text-[#FFFFFF] transition-colors cursor-pointer"
        >
          <X size={13} />
        </button>
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col gap-4">
        <p className="font-sans text-[12px] leading-[1.6] text-[#9e9e94]">
          HOROS uses essential cookies for session security and theme state,
          plus optional telemetry to improve our research infrastructure for{" "}
          <span className="text-[#FFFFFF]">
            MANIFOLD, IMPULSE, PROBE-1, and AEROPROBE-1
          </span>
          .{" "}
          <Link
            href="/privacy"
            className="text-[#FFFFFF] underline underline-offset-2 hover:text-white/80"
          >
            Privacy Policy
          </Link>
        </p>

        {showCustomize && (
          <div className="border border-white/10 bg-[#121212] p-3 flex flex-col gap-2.5 text-[11px]">
            <div className="flex items-center justify-between">
              <span className="font-mono uppercase tracking-[0.06em] text-[#FFFFFF]">
                Essential Session &amp; Theme
              </span>
              <span className="font-mono text-[10px] uppercase text-[#6f6f68]">
                Always Active
              </span>
            </div>

            <label className="flex items-center justify-between cursor-pointer pt-2 border-t border-white/10">
              <span className="font-mono uppercase tracking-[0.06em] text-[#d6d6ce]">
                Research Telemetry
              </span>
              <input
                type="checkbox"
                checked={analyticsEnabled}
                onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                className="accent-white w-3.5 h-3.5 cursor-pointer"
              />
            </label>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setShowCustomize((v) => !v)}
            className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.06em] uppercase text-[#888] hover:text-[#FFFFFF] transition-colors cursor-pointer"
          >
            <SlidersHorizontal size={11} />
            <span>{showCustomize ? "Hide" : "Customize"}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleSave(false)}
              className="px-3 h-8 border border-white/15 hover:border-white/40 text-[#d6d6ce] hover:text-[#FFFFFF] font-mono text-[10px] tracking-[0.06em] uppercase transition-colors cursor-pointer"
            >
              Essential Only
            </button>

            {showCustomize ? (
              <button
                type="button"
                onClick={() => handleSave(analyticsEnabled)}
                className="px-3.5 h-8 bg-[#FFFFFF] hover:bg-[#e5e5e5] text-[#151515] font-mono font-semibold text-[10px] tracking-[0.06em] uppercase transition-colors cursor-pointer"
              >
                Save Choice
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleSave(true)}
                className="px-3.5 h-8 bg-[#FFFFFF] hover:bg-[#e5e5e5] text-[#151515] font-mono font-semibold text-[10px] tracking-[0.06em] uppercase transition-colors cursor-pointer"
              >
                Accept All
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="h-[2px] w-full horos-heatmap-line opacity-75" />
    </aside>
  );
}
