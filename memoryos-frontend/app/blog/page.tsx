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
    <div className="min-h-screen bg-[#0a0a0a] text-[#F0EFE2] font-sans selection:bg-[#a3e635] selection:text-black flex flex-col">
      <div className="relative z-[100]">
        <LandingNavbar dark />
      </div>

      <main className="flex-grow w-full pt-28 sm:pt-32 pb-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          {/* Split Header */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end pb-12">
            <div>
              <div className="font-mono text-[10.5px] tracking-[0.1em] uppercase text-[#7e7e76] mb-2">
                RESOURCES /
              </div>
              <h1 className="text-4xl sm:text-5xl font-medium tracking-tight text-[#FFFFFF]">
                Blog
              </h1>
            </div>
            <p className="text-[16px] sm:text-[18px] leading-snug text-[#C8C7BA] md:max-w-md md:justify-self-end">
              Latest updates from HOROS Lab.{" "}
              <span className="text-[#7e7e76]">
                Releases, research, benchmarks and engineering notes.
              </span>
            </p>
          </div>

          {/* Framed Filter + Search + Grid Container */}
          <div className="border border-white/10 bg-[#0d0d0d]">
            {/* Category Filter & Search Bar */}
            <div className="px-5 sm:px-7 py-4 border-b border-white/10 flex items-center justify-between gap-4">
              <div className="flex items-center flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] tracking-[0.06em]">
                {FILTERS.map((cat) => {
                  const isActive = activeFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveFilter(cat)}
                      className={`transition-colors cursor-pointer ${
                        isActive
                          ? "text-[#FFFFFF] font-semibold"
                          : "text-[#6f6f68] hover:text-[#C8C7BA]"
                      }`}
                    >
                      {cat}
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
                className="w-8 h-8 border border-white/10 bg-[#141414] hover:border-white/25 flex items-center justify-center text-[#A0A098] hover:text-[#FFFFFF] transition-colors shrink-0 cursor-pointer"
              >
                {searchOpen ? <X className="w-3.5 h-3.5" /> : <Search className="w-3.5 h-3.5" />}
              </button>
            </div>

            {searchOpen && (
              <div className="px-5 sm:px-7 py-3 border-b border-white/10 bg-[#111111]">
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search articles, benchmarks, and engineering notes"
                  className="w-full bg-[#0a0a0a] border border-white/15 focus:border-white/35 outline-none px-3.5 py-2 font-sans text-[13.5px] text-[#FFFFFF] placeholder:text-[#6f6f68]"
                />
              </div>
            )}

            {/* 3-Column Card Grid */}
            <div className="p-5 sm:p-7">
              {filteredPosts.length === 0 ? (
                <div className="py-16 text-center font-mono text-[12px] text-[#7e7e76]">
                  No posts match &ldquo;{query}&rdquo;.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
                  {filteredPosts.map((post) => (
                    <Link
                      key={post.slug}
                      href={`/blog/${post.slug}`}
                      className="group flex flex-col"
                    >
                      <div className="transition-transform duration-300 group-hover:scale-[1.01]">
                        <BlogCover
                          variant={post.coverVariant}
                          title={post.coverTitle}
                          subtitle={post.coverSubtitle}
                        />
                      </div>

                      <div className="mt-3.5 flex items-center gap-2 font-mono text-[10.5px] tracking-[0.06em] uppercase text-[#7e7e76]">
                        <span>{post.date}</span>
                        <span>/</span>
                        <span className="text-[#A0A098]">{post.category}</span>
                      </div>

                      <h2 className="mt-1.5 text-[15px] sm:text-[15.5px] font-medium leading-snug text-[#F0EFE2] group-hover:text-[#a3e635] transition-colors">
                        {post.title}
                      </h2>
                    </Link>
                  ))}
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
