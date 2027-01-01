"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { LandingNavbar } from "@/components/landing/landing-navbar";
import { LandingFooter } from "@/components/landing/landing-footer";
import { BlogCover } from "@/components/blog/blog-cover";
import {
  RESEARCH_NOTES,
  type BlogCategory,
} from "@/content/research/research-data";
import {
  HEATMAP_COLORS,
  SplitPixelButton,
} from "@/components/editorial/heatmap-primitives";

type FilterOption = "ALL" | BlogCategory;

const FILTERS: FilterOption[] = [
  "ALL",
  "BENCHMARKS",
  "RESEARCH",
  "ENGINEERING",
  "ANNOUNCEMENTS",
];

export default function BlogPage() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("ALL");
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
        setTimeout(() => inputRef.current?.focus(), 0);
      } else if (e.key === "Escape" && searchOpen) {
        setSearchOpen(false);
        setQuery("");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen]);

  const filteredPosts = RESEARCH_NOTES.filter((post) => {
    const matchesCat = activeFilter === "ALL" || post.category === activeFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.summary.toLowerCase().includes(q) ||
      post.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCat && matchesQuery;
  });

  return (
    <div className="horos-landing-root min-h-screen bg-[#f6f6f3] text-[#151515] dark:bg-[#151515] dark:text-[#FFFFFF] font-sans selection:bg-[#151515] selection:text-white dark:selection:bg-white dark:selection:text-[#151515] flex flex-col">
      <div className="relative z-[100]">
        <LandingNavbar />
      </div>

      <main className="horos-research-article flex-grow w-full pt-28 sm:pt-32 pb-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:pl-[152px]">
            <div className="lg:px-10">
              {/* Quiet Editorial Header */}
              <div className="border-b border-black/10 dark:border-white/10 pb-10 mb-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#71717a] dark:text-[#7e7e76] mb-3">
                    HOROS Lab Dispatch
                  </div>
                  <h1 className="text-[40px] sm:text-[48px] font-serif font-normal tracking-tight text-[#111111] dark:text-[#FFFFFF] leading-none">
                    Blog
                  </h1>
                </div>
                <div className="md:max-w-md md:justify-self-end">
                  <p className="text-[15px] leading-[1.68] text-[#3f3f46] dark:text-[#b5b5ac]">
                    Latest updates from HOROS Lab.{" "}
                    <span className="text-[#71717a] dark:text-[#7e7e76]">
                      Releases, research, benchmarks, and engineering notes.
                    </span>
                  </p>
                  <div className="mt-5">
                    <SplitPixelButton
                      href="/changelog"
                      label="Open Lab Changelog"
                      variant="edge-bar"
                    />
                  </div>
                </div>
              </div>

              {/* Clean Minimal Filter & Search Bar */}
              <div className="pb-6 mb-10 border-b border-black/10 dark:border-white/10 flex items-center justify-between gap-4">
                <div className="flex items-center flex-wrap gap-x-6 gap-y-2 font-mono text-[10.5px] tracking-[0.08em] uppercase">
                  {FILTERS.map((cat, idx) => {
                    const isActive = activeFilter === cat;
                    const dotColor = HEATMAP_COLORS[idx % HEATMAP_COLORS.length];
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setActiveFilter(cat)}
                        className={`relative inline-flex items-center gap-2 py-1 transition-colors cursor-pointer ${
                          isActive
                            ? "text-[#111111] dark:text-[#FFFFFF] font-semibold"
                            : "text-[#71717a] hover:text-[#111111] dark:text-[#7e7e76] dark:hover:text-[#FFFFFF]"
                        }`}
                      >
                        <span
                          className="w-1.5 h-1.5 shrink-0"
                          style={{
                            backgroundColor: dotColor,
                            opacity: isActive ? 1 : 0.4,
                          }}
                          aria-hidden="true"
                        />
                        <span>{cat}</span>
                        {isActive && (
                          <span
                            className="absolute -bottom-[1px] left-0 right-0 h-[1.5px]"
                            style={{ backgroundColor: dotColor }}
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const next = !searchOpen;
                    setSearchOpen(next);
                    if (next) {
                      setTimeout(() => inputRef.current?.focus(), 0);
                    } else {
                      setQuery("");
                    }
                  }}
                  title="Search posts (Ctrl+K)"
                  aria-label="Search posts"
                  className="w-8 h-8 border border-black/12 dark:border-white/15 hover:border-black/35 dark:hover:border-white/35 flex items-center justify-center text-[#52525b] hover:text-[#111111] dark:text-[#8e8e86] dark:hover:text-[#FFFFFF] transition-colors shrink-0 cursor-pointer"
                >
                  {searchOpen ? <X className="w-3.5 h-3.5" /> : <Search className="w-3.5 h-3.5" />}
                </button>
              </div>

              {searchOpen && (
                <div className="mb-10">
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search articles, benchmarks, and engineering notes"
                    className="w-full bg-[#fafafa] dark:bg-[#161616] border border-black/12 dark:border-white/15 focus:border-black/40 dark:focus:border-white/40 outline-none px-4 py-2.5 font-sans text-[14px] text-[#111111] dark:text-[#FFFFFF] placeholder:text-[#71717a] dark:placeholder:text-[#6f6f68]"
                  />
                </div>
              )}

              {/* Airy 3-Column Editorial Grid */}
              {filteredPosts.length === 0 ? (
                <div className="py-20 text-center font-mono text-[12px] text-[#71717a] dark:text-[#6f6f68]">
                  No posts match &ldquo;{query}&rdquo;.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                  {filteredPosts.map((post, idx) => {
                    const accent = HEATMAP_COLORS[idx % HEATMAP_COLORS.length];
                    return (
                      <Link
                        key={post.slug}
                        href={`/blog/${post.slug}`}
                        className="group flex flex-col"
                      >
                        <BlogCover
                          variant={post.coverVariant}
                          title={post.coverTitle}
                          subtitle={post.coverSubtitle}
                        />

                        <div className="mt-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] uppercase text-[#71717a] dark:text-[#7e7e76]">
                          <span
                            className="w-1.5 h-1.5 shrink-0"
                            style={{ backgroundColor: accent }}
                            aria-hidden="true"
                          />
                          <span>{post.category}</span>
                          <span className="text-black/20 dark:text-white/20">·</span>
                          <span>{post.date}</span>
                        </div>

                        <h2 className="mt-2 text-[19px] font-serif font-normal leading-[1.32] text-[#111111] dark:text-[#FFFFFF] group-hover:opacity-75 transition-opacity">
                          {post.title}
                        </h2>

                        <p className="mt-2 text-[13px] leading-[1.6] text-[#52525b] dark:text-[#8e8e86] line-clamp-2">
                          {post.summary}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <LandingFooter />
    </div>
  );
}
