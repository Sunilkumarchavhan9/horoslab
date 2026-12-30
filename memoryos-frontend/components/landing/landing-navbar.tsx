"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ChevronDown,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Box,
  Cpu,
  ShieldCheck,
  Activity,
  Compass,
  Layers,
  GitBranch,
  Wind,
  Bot,
  Globe,
  FileText,
  BookOpen,
  Calendar,
  Mail,
  Moon,
  Sun,
} from "lucide-react";
import { useThemePreferenceContext } from "@/components/memoryos/theme-preference-provider";
import {
  applyThemeToDocument,
  saveLabPreferences,
  type ThemePreference,
} from "@/lib/continuity-lab/lab-preferences-storage";
import HorosLogo from "@/components/horos/primitives/horos-logo";
import { AuthModal } from "@/components/horos/modals/auth-modal";
import { SignUpModal } from "@/components/auth/sign-up-modal";
import { HorosLaunchSequence } from "@/components/horos/horos-launch-sequence";
import { PixelMatrixBackdrop } from "@/components/editorial/heatmap-primitives";

interface LandingNavbarProps {
  onOpenDashboard?: () => void;
  onOpenSignIn?: () => void;
  onOpenSignUp?: () => void;
  onOpenFoundingCohort?: () => void;
  dark?: boolean;
}

const MODELS = [
  {
    title: "MANIFOLD",
    tag: "Spatial World Model",
    desc: "Persistent 3D world representations, geometry, and spatial reasoning.",
    experiment: "MANIFOLD-001",
    icon: Globe,
    href: "/research#manifold",
  },
  {
    title: "IMPULSE",
    tag: "Robotic Intelligence",
    desc: "General-purpose robot skills, task planning, and cross-embodiment control.",
    experiment: "IMPULSE-001",
    icon: Bot,
    href: "/research#impulse",
  },
  {
    title: "PROBE-1",
    tag: "Humanoid Physical Model",
    desc: "Action-conditioned physical prediction, contact, forces, and failure risk.",
    experiment: "PROBE-1-001",
    icon: Activity,
    href: "/research#probe-1",
  },
  {
    title: "AEROPROBE-1",
    tag: "Aerodynamics World Model",
    desc: "Aerodynamic field prediction, pressure, velocity, lift/drag, and uncertainty.",
    experiment: "AEROPROBE-1-001",
    icon: Wind,
    href: "/research#aeroprobe-1",
  },
];

const INFRASTRUCTURE = [
  {
    title: "Intelligence Graph",
    desc: "Reality, models, datasets, experiments, evidence, and lineage.",
    icon: <GitBranch size={16} className="text-[#888] group-hover:text-[#F0EFE2] transition-colors" />,
    href: "/capabilities",
  },
  {
    title: "Data & Ground Truth",
    desc: "Data acquisition, curation, validation, and provenance.",
    icon: <Layers size={16} className="text-[#888] group-hover:text-[#F0EFE2] transition-colors" />,
    href: "/research#data",
  },
  {
    title: "Model Development & Training",
    desc: "Architecture, pretraining, fine-tuning, post-training, and RL.",
    icon: <Compass size={16} className="text-[#888] group-hover:text-[#F0EFE2] transition-colors" />,
    href: "/horos#training",
  },
  {
    title: "Simulation & Environments",
    desc: "Synthetic worlds, RL environments, and Sim2Real research.",
    icon: <Box size={16} className="text-[#888] group-hover:text-[#F0EFE2] transition-colors" />,
    href: "/research#simulation",
  },
  {
    title: "Experiment Orchestration",
    desc: "Experiment manifests, compute scheduling, checkpoints, and rollouts.",
    icon: <Activity size={16} className="text-[#888] group-hover:text-[#F0EFE2] transition-colors" />,
    href: "/horos#orchestration",
  },
  {
    title: "Evaluation & Verification",
    desc: "Benchmarks, verifiers, integrity checks, and model promotion.",
    icon: <ShieldCheck size={16} className="text-[#888] group-hover:text-[#F0EFE2] transition-colors" />,
    href: "/research#evaluation",
  },
  {
    title: "Compute & Inference",
    desc: "Runtime optimization, profiling, kernels, and hardware co-design.",
    icon: <Cpu size={16} className="text-[#888] group-hover:text-[#F0EFE2] transition-colors" />,
    href: "/economics",
  },
  {
    title: "Deployment & Physical Systems",
    desc: "Inference, deployment, and integration with physical systems.",
    icon: <Bot size={16} className="text-[#888] group-hover:text-[#F0EFE2] transition-colors" />,
    href: "/horos#deployment",
  },
  {
    title: "Observation & Model Improvement",
    desc: "Evidence, failure analysis, lessons, and model evolution.",
    icon: <Globe size={16} className="text-[#888] group-hover:text-[#F0EFE2] transition-colors" />,
    href: "/horos#evolution",
  },
];

export function LandingNavbar({
  onOpenDashboard,
  onOpenSignIn,
  onOpenSignUp,
  onOpenFoundingCohort,
  dark = true,
}: LandingNavbarProps) {
  const [activeDropdown, setActiveDropdown] = useState<"models" | "infrastructure" | "research" | "resources" | null>(null);
  const [isPinned, setIsPinned] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileModelsOpen, setMobileModelsOpen] = useState(false);
  const [mobileInfraOpen, setMobileInfraOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [internalAuthOpen, setInternalAuthOpen] = useState(false);
  const [internalAuthMode, setInternalAuthMode] = useState<"sign-in" | "sign-up">("sign-up");
  const [signUpModalOpen, setSignUpModalOpen] = useState(false);
  const [launchSequenceOpen, setLaunchSequenceOpen] = useState(false);
  const themeCtx = useThemePreferenceContext();
  const [themeMounted, setThemeMounted] = useState(false);

  useEffect(() => {
    setThemeMounted(true);
  }, []);

  const currentTheme: ThemePreference = themeMounted
    ? (themeCtx?.preference ?? "dark")
    : "dark";

  const isLightTheme =
    themeMounted &&
    (currentTheme === "light" ||
      (currentTheme === "system" &&
        typeof document !== "undefined" &&
        document.documentElement.getAttribute("data-theme") === "light"));

  const toggleTheme = () => {
    const next: ThemePreference = isLightTheme ? "dark" : "light";
    applyThemeToDocument(next);
    saveLabPreferences({ theme: next });
    themeCtx?.setThemePreference(next);
  };

  const handleSignUpClick = () => {
    if (onOpenSignUp) {
      onOpenSignUp();
    } else {
      setSignUpModalOpen(true);
    }
  };

  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navbarRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Click outside and Esc key listeners
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navbarRef.current && !navbarRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
        setIsPinned(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveDropdown(null);
        setIsPinned(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  const handleMouseEnter = (menu: "models" | "infrastructure" | "research" | "resources") => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setActiveDropdown(menu);
  };

  const handleMouseLeave = () => {
    if (isPinned) return; // Keep open if pinned by click
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

  const handleTriggerClick = (
    e: React.MouseEvent,
    menu: "models" | "infrastructure" | "research" | "resources"
  ) => {
    e.stopPropagation();
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }

    if (activeDropdown === menu && isPinned) {
      // Toggle close
      setActiveDropdown(null);
      setIsPinned(false);
    } else {
      // Open and pin
      setActiveDropdown(menu);
      setIsPinned(true);
    }
  };

  const handleItemClick = () => {
    setActiveDropdown(null);
    setIsPinned(false);
    setMobileMenuOpen(false);
    setMobileModelsOpen(false);
    setMobileInfraOpen(false);
    setMobileResourcesOpen(false);
  };

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes horos-heatmap-flow {
              0% { background-position: 0% 50%; }
              100% { background-position: 200% 50%; }
            }
            .horos-heatmap-line {
              background: linear-gradient(90deg, #2563eb, #06b6d4, #75bf00, #eab308, #f97316, #ec4899, #8b5cf6, #2563eb);
              background-size: 200% 100%;
              animation: horos-heatmap-flow 5s linear infinite;
            }
            .horos-heatmap-text {
              background-image: linear-gradient(90deg, #60a5fa, #2dd4bf, #a3e635, #facc15, #fb923c, #f472b6, #a78bfa, #60a5fa);
              background-size: 200% 100%;
              -webkit-background-clip: text;
              background-clip: text;
              color: transparent;
              animation: horos-heatmap-flow 3s linear infinite;
            }
            .group:hover .horos-heatmap-hover-text {
              background-image: linear-gradient(90deg, #60a5fa, #2dd4bf, #a3e635, #facc15, #fb923c, #f472b6, #a78bfa, #60a5fa);
              background-size: 200% 100%;
              -webkit-background-clip: text;
              background-clip: text;
              color: transparent;
              animation: horos-heatmap-flow 3s linear infinite;
            }
            @keyframes horos-dropdown-enter {
              0% {
                opacity: 0;
                transform: translateY(-6px);
              }
              100% {
                opacity: 1;
                transform: translateY(0);
              }
            }
            @keyframes horos-col-stagger {
              0% {
                opacity: 0;
                transform: translateY(6px);
              }
              100% {
                opacity: 1;
                transform: translateY(0);
              }
            }
            .horos-dropdown-panel {
              animation: horos-dropdown-enter 260ms cubic-bezier(0.22, 1, 0.36, 1) both;
              overflow: hidden;
            }
            .horos-dropdown-panel > div:first-of-type > div {
              animation: horos-col-stagger 320ms cubic-bezier(0.22, 1, 0.36, 1) both;
            }
            .horos-dropdown-panel > div:first-of-type > div:nth-child(2) { animation-delay: 30ms; }
            .horos-dropdown-panel > div:first-of-type > div:nth-child(3) { animation-delay: 60ms; }
            .horos-dropdown-panel > div:first-of-type > div:nth-child(4) { animation-delay: 90ms; }
            .horos-dropdown-panel img {
              transition: transform 520ms cubic-bezier(0.22, 1, 0.36, 1);
            }
            .horos-dropdown-panel .group:hover img {
              transform: scale(1.03);
            }
            .horos-dropdown-panel a {
              position: relative;
              transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), color 200ms ease;
            }
            .horos-dropdown-panel a:hover {
              transform: translateX(4px);
            }
            @keyframes horos-nav-bar-pulse {
              0%, 100% { filter: brightness(1); transform: scaleX(1); }
              50% { filter: brightness(1.45); transform: scaleX(1.2); }
            }
            @keyframes horos-nav-chevron-lead {
              0% { transform: translateX(0); }
              42% { transform: translateX(1.2px); }
              100% { transform: translateX(0); }
            }
            @keyframes horos-nav-chevron-trail {
              0% { transform: translateX(0); }
              42% { transform: translateX(-1.2px); }
              100% { transform: translateX(0); }
            }
          `,
        }}
      />

      {/* Top Research Announcement Banner (inverted vs navbar: white in dark mode, gray-black in light mode) */}
      {!bannerDismissed && (
        <div className="horos-announcement-banner fixed top-0 left-0 right-0 z-[101] border-b">
          <div className="relative h-[28px] pl-4 pr-10 flex items-center justify-center">
            <div className="inline-flex items-center gap-3 font-mono text-[9.5px] sm:text-[10.5px] tracking-[0.06em] uppercase min-w-0">
              <span className="horos-announcement-muted font-normal truncate">
                Introducing HOROS PROBE-1
              </span>
              <Link
                href="/research/probe-1"
                className="group/ann horos-announcement-link inline-flex items-center gap-1 font-medium hover:opacity-75 transition-opacity shrink-0"
              >
                <span className="underline underline-offset-4">
                  Read Paper
                </span>
                <ArrowUpRight
                  size={11}
                  className="transition-transform duration-200 group-hover/ann:translate-x-[1px] group-hover/ann:-translate-y-[1px]"
                />
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setBannerDismissed(true)}
              aria-label="Dismiss announcement"
              className="horos-announcement-close absolute right-2.5 top-1/2 -translate-y-1/2 p-1 transition-opacity hover:opacity-100 opacity-75 cursor-pointer"
            >
              <X size={13} />
            </button>
          </div>
        </div>
      )}

      {/* Full-viewport page blur backdrop when any mega dropdown is open */}
      <div
        aria-hidden="true"
        onClick={() => {
          setActiveDropdown(null);
          setIsPinned(false);
        }}
        className={`horos-dropdown-backdrop fixed inset-0 z-[98] transition-opacity duration-200 backdrop-blur-md ${
          activeDropdown
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      <header
        ref={navbarRef}
        className={`horos-main-navbar fixed left-0 right-0 w-full z-[100] font-sans antialiased tracking-tight text-sm text-[#F0EFE2] transition-colors duration-200 ${bannerDismissed ? "top-0" : "top-[28px]"
          } ${isScrolled && !mobileMenuOpen
            ? "bg-[#151515]/70 backdrop-blur-md"
            : "bg-[#151515]"
          }`}
      >
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          {/* Left: Brand Logo + Boxed Lab Tabs */}
          <div className="flex items-center gap-5 xl:gap-7 min-w-0">
            <Link
              href="/"
              onClick={() => {
                handleItemClick();
                if (typeof window !== "undefined" && window.location.pathname === "/") {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              aria-label="Go to HOROS Lab home"
              className="flex items-center group shrink-0 whitespace-nowrap cursor-pointer hover:opacity-90 transition-opacity"
            >
              <HorosLogo variant="wordmark" size="lg" className="text-[#F0EFE2]" />
            </Link>

            {/* Primary Boxed Tabs (Desktop) */}
            <nav className="hidden lg:flex items-center gap-1.5 font-mono text-[10px] tracking-[0.06em] uppercase whitespace-nowrap">
              {/* Models dropdown (Hover + Click) */}
              <div
                onMouseEnter={() => handleMouseEnter("models")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  onClick={(e) => handleTriggerClick(e, "models")}
                  aria-expanded={activeDropdown === "models"}
                  className={`group h-7 min-w-[140px] xl:min-w-[156px] px-3 flex items-center justify-between gap-3 rounded-none uppercase transition-colors cursor-pointer whitespace-nowrap ${activeDropdown === "models"
                    ? "bg-[#2a2a2a] text-white"
                    : "bg-[#1f1f1f] text-[#F0EFE2] hover:bg-[#272727] hover:text-white"
                    }`}
                >
                  <span
                    className={`font-medium ${activeDropdown === "models"
                      ? "horos-heatmap-text"
                      : "horos-heatmap-hover-text"
                      }`}
                  >
                    Models
                  </span>
                  <ChevronDown
                    size={12}
                    strokeWidth={1.75}
                    className={`transition-transform duration-200 shrink-0 ${activeDropdown === "models"
                      ? "rotate-180 text-[#F0EFE2]"
                      : "text-[#9a9a92]"
                      }`}
                  />
                </button>

                {activeDropdown === "models" && (
                  <div
                    className="horos-dropdown-panel absolute left-0 right-0 top-full z-[99] bg-[#151515] border-b border-white/10 pointer-events-auto"
                    onMouseEnter={() => handleMouseEnter("models")}
                    onMouseLeave={handleMouseLeave}
                  >
                    <PixelMatrixBackdrop tone="auto" className="opacity-45" />
                    <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 grid grid-cols-1 lg:grid-cols-[240px_1fr_1fr_1fr] gap-8 items-start text-left font-sans normal-case tracking-tight whitespace-normal">
                      {/* Featured Visual Card (Left Column) */}
                      <div className="group relative h-full min-h-[296px] p-5 flex flex-col justify-end overflow-hidden bg-[#0b110d]">
                        <img
                          src="/images/horos-models-card-bg.jpg"
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover object-center"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                        <div className="relative z-10">
                          <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#a8d882] mb-2">
                            HOROS MODELS
                          </div>
                          <div className="text-[15px] font-medium text-[#F0EFE2] leading-snug">
                            Specialized world models for the physical world.
                          </div>
                        </div>
                      </div>

                      {/* Column 2: Spatial & Embodied */}
                      <div>
                        <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-4">
                          Spatial &amp; Embodied
                        </div>
                        <div className="flex flex-col gap-5">
                          {MODELS.slice(0, 2).map((model) => (
                            <div
                              key={model.title}
                              className="group flex items-start gap-3"
                            >
                              <HorosLogo
                                variant="icon"
                                size={16}
                                className="text-[#7e7e76] mt-0.5 shrink-0"
                              />
                              <div className="flex flex-col">
                                <div className="flex items-center gap-2">
                                  <span className="text-[13px] font-medium text-[#F0EFE2]">
                                    {model.title}
                                  </span>
                                  <span className="bg-[#222222] text-[#9e9e94] font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.5 leading-none">
                                    {model.experiment}
                                  </span>
                                </div>
                                <span className="text-[12px] text-[#7e7e76] leading-snug mt-1">
                                  {model.desc}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Column 3: Physical Prediction */}
                      <div>
                        <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-4">
                          Physical Prediction
                        </div>
                        <div className="flex flex-col gap-5">
                          {MODELS.slice(2, 4).map((model) => (
                            <div
                              key={model.title}
                              className="group flex items-start gap-3"
                            >
                              <HorosLogo
                                variant="icon"
                                size={16}
                                className="text-[#7e7e76] mt-0.5 shrink-0"
                              />
                              <div className="flex flex-col">
                                <div className="flex items-center gap-2">
                                  <span className="text-[13px] font-medium text-[#F0EFE2]">
                                    {model.title}
                                  </span>
                                  <span className="bg-[#222222] text-[#9e9e94] font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.5 leading-none">
                                    {model.experiment}
                                  </span>
                                </div>
                                <span className="text-[12px] text-[#7e7e76] leading-snug mt-1">
                                  {model.desc}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Column 4: Research Loop */}
                      <div>
                        <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-4">
                          Research Loop
                        </div>
                        <p className="text-[13px] text-[#888] leading-relaxed mb-4">
                          <span className="text-[#F0EFE2] font-medium">
                            Build the science before scaling.
                          </span>{" "}
                          Every model is grounded in held-out generalization, calibrated
                          uncertainty, and independent verification.
                        </p>
                        <Link
                          href="#contact"
                          onClick={handleItemClick}
                          className="group inline-flex items-center gap-1.5 text-[12px] font-medium text-[#F0EFE2] hover:text-white transition-colors"
                        >
                          <span>Get in touch</span>
                          <ArrowRight
                            size={12}
                            className="transition-transform group-hover:translate-x-0.5"
                          />
                        </Link>
                      </div>
                    </div>
                    <div className="h-px w-full bg-white/10" aria-hidden="true" />
                  </div>
                )}
              </div>

              {/* Infrastructure dropdown (Hover + Click) */}
              <div
                onMouseEnter={() => handleMouseEnter("infrastructure")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  onClick={(e) => handleTriggerClick(e, "infrastructure")}
                  aria-expanded={activeDropdown === "infrastructure"}
                  className={`group h-7 min-w-[148px] xl:min-w-[164px] px-3 flex items-center justify-between gap-3 rounded-none uppercase transition-colors cursor-pointer whitespace-nowrap ${activeDropdown === "infrastructure"
                    ? "bg-[#2a2a2a] text-white"
                    : "bg-[#1f1f1f] text-[#F0EFE2] hover:bg-[#272727] hover:text-white"
                    }`}
                >
                  <span
                    className={`font-medium ${activeDropdown === "infrastructure"
                      ? "horos-heatmap-text"
                      : "horos-heatmap-hover-text"
                      }`}
                  >
                    Infrastructure
                  </span>
                  <ChevronDown
                    size={12}
                    strokeWidth={1.75}
                    className={`transition-transform duration-200 shrink-0 ${activeDropdown === "infrastructure"
                      ? "rotate-180 text-[#F0EFE2]"
                      : "text-[#9a9a92]"
                      }`}
                  />
                </button>

                {activeDropdown === "infrastructure" && (
                  <div
                    className="horos-dropdown-panel absolute left-0 right-0 top-full z-[99] bg-[#151515] border-b border-white/10 pointer-events-auto"
                    onMouseEnter={() => handleMouseEnter("infrastructure")}
                    onMouseLeave={handleMouseLeave}
                  >
                    <PixelMatrixBackdrop tone="auto" className="opacity-45" />
                    <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 grid grid-cols-1 lg:grid-cols-[240px_1fr_1fr_1fr] gap-8 items-start text-left font-sans normal-case tracking-tight whitespace-normal">
                      {/* Featured Visual Card (Left Column) */}
                      <div className="group relative h-full min-h-[296px] p-5 flex flex-col justify-end overflow-hidden bg-[#0b110d]">
                        <img
                          src="/images/horos-infra-card-bg.jpg"
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover object-center"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                        <div className="relative z-10">
                          <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#a8d882] mb-2">
                            HOROS RESEARCH INFRASTRUCTURE
                          </div>
                          <div className="text-[15px] font-medium text-[#F0EFE2] leading-snug">
                            The shared systems behind frontier model research.
                          </div>
                        </div>
                      </div>

                      {/* Column 2: Research Foundation */}
                      <div>
                        <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-4">
                          Research Foundation
                        </div>
                        <div className="flex flex-col gap-5">
                          <div className="flex items-start gap-3">
                            <GitBranch
                              size={16}
                              className="text-[#7e7e76] mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2]">
                                Intelligence Graph
                              </span>
                              <span className="text-[12px] text-[#7e7e76] leading-snug mt-1">
                                Reality, models, datasets, experiments, evidence, and lineage.
                              </span>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <Layers
                              size={16}
                              className="text-[#7e7e76] mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2]">
                                Data &amp; Ground Truth
                              </span>
                              <span className="text-[12px] text-[#7e7e76] leading-snug mt-1">
                                Data acquisition, curation, validation, and provenance.
                              </span>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <Compass
                              size={16}
                              className="text-[#7e7e76] mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2]">
                                Model Development &amp; Training
                              </span>
                              <span className="text-[12px] text-[#7e7e76] leading-snug mt-1">
                                Architecture, pretraining, fine-tuning, post-training, and RL.
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Column 3: Experimentation & Validation */}
                      <div>
                        <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-4">
                          Experimentation &amp; Validation
                        </div>
                        <div className="flex flex-col gap-5">
                          <div className="flex items-start gap-3">
                            <Box
                              size={16}
                              className="text-[#7e7e76] mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2]">
                                Simulation &amp; Environments
                              </span>
                              <span className="text-[12px] text-[#7e7e76] leading-snug mt-1">
                                Synthetic worlds, RL environments, and Sim2Real research.
                              </span>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <Activity
                              size={16}
                              className="text-[#7e7e76] mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2]">
                                Experiment Orchestration
                              </span>
                              <span className="text-[12px] text-[#7e7e76] leading-snug mt-1">
                                Experiment manifests, compute scheduling, checkpoints, and rollouts.
                              </span>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <ShieldCheck
                              size={16}
                              className="text-[#7e7e76] mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2]">
                                Evaluation &amp; Verification
                              </span>
                              <span className="text-[12px] text-[#7e7e76] leading-snug mt-1">
                                Benchmarks, verifiers, integrity checks, and model promotion.
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Column 4: Optimization & Evolution */}
                      <div>
                        <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-4">
                          Optimization &amp; Evolution
                        </div>
                        <div className="flex flex-col gap-5">
                          <div className="flex items-start gap-3">
                            <Cpu
                              size={16}
                              className="text-[#7e7e76] mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2]">
                                Compute &amp; Inference
                              </span>
                              <span className="text-[12px] text-[#7e7e76] leading-snug mt-1">
                                Runtime optimization, profiling, kernels, and hardware co-design.
                              </span>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <Bot
                              size={16}
                              className="text-[#7e7e76] mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2]">
                                Deployment &amp; Physical Systems
                              </span>
                              <span className="text-[12px] text-[#7e7e76] leading-snug mt-1">
                                Inference, deployment, and integration with physical systems.
                              </span>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <Globe
                              size={16}
                              className="text-[#7e7e76] mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2]">
                                Observation &amp; Model Improvement
                              </span>
                              <span className="text-[12px] text-[#7e7e76] leading-snug mt-1">
                                Evidence, failure analysis, lessons, and model evolution.
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="h-px w-full bg-white/10" aria-hidden="true" />
                  </div>
                )}
              </div>

              {/* Research dropdown (Hover + Click) */}
              <div
                onMouseEnter={() => handleMouseEnter("research")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  onClick={(e) => handleTriggerClick(e, "research")}
                  aria-expanded={activeDropdown === "research"}
                  className={`group h-7 min-w-[136px] xl:min-w-[152px] px-3 flex items-center justify-between gap-3 rounded-none uppercase transition-colors cursor-pointer whitespace-nowrap ${activeDropdown === "research"
                    ? "bg-[#2a2a2a] text-white"
                    : "bg-[#1f1f1f] text-[#F0EFE2] hover:bg-[#272727] hover:text-white"
                    }`}
                >
                  <span
                    className={`font-medium ${activeDropdown === "research"
                      ? "horos-heatmap-text"
                      : "horos-heatmap-hover-text"
                      }`}
                  >
                    Research
                  </span>
                  <ChevronDown
                    size={12}
                    strokeWidth={1.75}
                    className={`transition-transform duration-200 shrink-0 ${activeDropdown === "research"
                      ? "rotate-180 text-[#F0EFE2]"
                      : "text-[#9a9a92]"
                      }`}
                  />
                </button>

                {activeDropdown === "research" && (
                  <div
                    className="horos-dropdown-panel absolute left-0 right-0 top-full z-[99] bg-[#151515] border-b border-white/10 pointer-events-auto"
                    onMouseEnter={() => handleMouseEnter("research")}
                    onMouseLeave={handleMouseLeave}
                  >
                    <PixelMatrixBackdrop tone="auto" className="opacity-45" />
                    <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 grid grid-cols-1 lg:grid-cols-[240px_1fr_1fr_1fr] gap-8 items-start text-left font-sans normal-case tracking-tight whitespace-normal">
                      {/* Featured Visual Card (Left Column) */}
                      <div className="group relative h-full min-h-[296px] p-5 flex flex-col justify-end overflow-hidden bg-[#0b110d]">
                        <img
                          src="/images/horos-research-card-bg.jpg"
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover object-center"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                        <div className="relative z-10">
                          <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#a8d882] mb-2">
                            HOROS RESEARCH
                          </div>
                          <div className="text-[15px] font-medium text-[#F0EFE2] leading-snug">
                            Build the science before scaling the model.
                          </div>
                        </div>
                      </div>

                      {/* Column 2: Initial Experiments */}
                      <div>
                        <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-4">
                          Initial Experiments
                        </div>
                        <div className="flex flex-col gap-5">
                          <div className="flex items-start gap-3">
                            <HorosLogo
                              variant="icon"
                              size={16}
                              className="text-[#7e7e76] mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2]">
                                MANIFOLD-001
                              </span>
                              <span className="text-[12px] text-[#7e7e76] leading-snug mt-1">
                                Consistent 3D spatial reconstruction on held-out environments.
                              </span>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <HorosLogo
                              variant="icon"
                              size={16}
                              className="text-[#7e7e76] mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2]">
                                IMPULSE-001
                              </span>
                              <span className="text-[12px] text-[#7e7e76] leading-snug mt-1">
                                Cross-environment robotic skill generalization and embodiment transfer.
                              </span>
                            </div>
                          </div>

                          <Link
                            href="/research/probe-1"
                            onClick={handleItemClick}
                            className="group flex items-start gap-3"
                          >
                            <HorosLogo
                              variant="icon"
                              size={16}
                              className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                                PROBE-1-001
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                Predicting humanoid contact failure and slip risk before execution.
                              </span>
                            </div>
                          </Link>

                          <div className="flex items-start gap-3">
                            <HorosLogo
                              variant="icon"
                              size={16}
                              className="text-[#7e7e76] mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2]">
                                AEROPROBE-1-001
                              </span>
                              <span className="text-[12px] text-[#7e7e76] leading-snug mt-1">
                                Generalizing aerodynamic flow fields and lift/drag across airfoils.
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Column 3: Frontier Research */}
                      <div>
                        <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-4">
                          Frontier Research
                        </div>
                        <div className="flex flex-col gap-5">
                          <div className="flex items-start gap-3">
                            <Layers
                              size={16}
                              className="text-[#7e7e76] mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2]">
                                Frontier Research Fabric
                              </span>
                              <span className="text-[12px] text-[#7e7e76] leading-snug mt-1">
                                Model, data, training, post-training, and test-time reasoning research.
                              </span>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <Cpu
                              size={16}
                              className="text-[#7e7e76] mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2]">
                                World &amp; Compute Research
                              </span>
                              <span className="text-[12px] text-[#7e7e76] leading-snug mt-1">
                                Spatial, temporal, simulation, physical AI, and hardware placement.
                              </span>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <GitBranch
                              size={16}
                              className="text-[#7e7e76] mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2]">
                                Autonomous Research
                              </span>
                              <span className="text-[12px] text-[#7e7e76] leading-snug mt-1">
                                Hypothesis, implementation, controlled experiment, and causal analysis.
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Column 4: Scientific Method */}
                      <div>
                        <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-4">
                          Scientific Method
                        </div>
                        <div className="flex flex-col gap-5">
                          <div className="flex items-start gap-3">
                            <ShieldCheck
                              size={16}
                              className="text-[#7e7e76] mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2]">
                                Evaluation Principles
                              </span>
                              <span className="text-[12px] text-[#7e7e76] leading-snug mt-1">
                                Held-out generalization, calibrated uncertainty, and sim/real split.
                              </span>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <Box
                              size={16}
                              className="text-[#7e7e76] mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2]">
                                Data &amp; Reproducibility
                              </span>
                              <span className="text-[12px] text-[#7e7e76] leading-snug mt-1">
                                Immutable dataset manifests, experiment contracts, and provenance.
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="h-px w-full bg-white/10" aria-hidden="true" />
                  </div>
                )}
              </div>
            </nav>
          </div>

          {/* Right: Lab Links & Actions (No theme toggle) */}
          <div className="flex items-center gap-3 xl:gap-5 shrink-0 whitespace-nowrap">
            <div className="hidden lg:flex items-center gap-4 xl:gap-5 font-mono text-[10px] tracking-[0.06em] uppercase text-[#C8C7BA]">
              <span className="whitespace-nowrap cursor-default">
                Safety
              </span>

              <button
                type="button"
                onClick={() => {
                  handleItemClick();
                  setLaunchSequenceOpen(true);
                }}
                aria-label="Launch HOROS animation"
                className="whitespace-nowrap flex items-center gap-1.5 cursor-pointer hover:text-[#F0EFE2] transition-colors"
              >
                <span>HOROS</span>
                <span className="bg-[#2a2a2a] text-[#F0EFE2] text-[9px] font-medium px-1.5 py-0.5 leading-none tracking-wider">
                  LAB
                </span>
              </button>

              {/* Resources dropdown (Hover + Click) */}
              <div
                onMouseEnter={() => handleMouseEnter("resources")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  onClick={(e) => handleTriggerClick(e, "resources")}
                  aria-expanded={activeDropdown === "resources"}
                  className={`flex items-center gap-1 uppercase transition-colors cursor-pointer whitespace-nowrap ${activeDropdown === "resources"
                    ? "text-[#F0EFE2]"
                    : "hover:text-[#F0EFE2]"
                    }`}
                >
                  <span
                    className={
                      activeDropdown === "resources"
                        ? "horos-heatmap-text font-medium"
                        : "horos-heatmap-hover-text"
                    }
                  >
                    Resources
                  </span>
                  <ChevronDown
                    size={11}
                    strokeWidth={1.75}
                    className={`transition-transform duration-200 shrink-0 ${activeDropdown === "resources"
                      ? "rotate-180 text-[#F0EFE2]"
                      : "text-[#9a9a92]"
                      }`}
                  />
                </button>

                {activeDropdown === "resources" && (
                  <div
                    className="horos-dropdown-panel absolute left-0 right-0 top-full z-[99] bg-[#151515] border-b border-white/10 pointer-events-auto"
                    onMouseEnter={() => handleMouseEnter("resources")}
                    onMouseLeave={handleMouseLeave}
                  >
                    <PixelMatrixBackdrop tone="auto" className="opacity-45" />
                    <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 grid grid-cols-1 lg:grid-cols-[260px_1fr_1fr_1fr] gap-8 items-start text-left font-sans normal-case tracking-tight whitespace-normal">
                      {/* Column 1: FEATURED (matching reference layout) */}
                      <div className="lg:border-r lg:border-white/10 lg:pr-8">
                        <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-4">
                          FEATURED
                        </div>
                        <div className="flex flex-col gap-3.5">
                          <div className="relative aspect-[16/9] w-full overflow-hidden border border-white/10 bg-[#0b110d]">
                            <img
                              src="/images/probe1/probe1-mecha-hero.jpg"
                              alt="HOROS Frontier AI Research & Lab Infrastructure"
                              className="w-full h-full object-cover object-center opacity-85"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="w-8 h-8 rounded-none border border-white/25 bg-black/50 backdrop-blur-xs flex items-center justify-center text-white">
                                <FileText size={14} />
                              </div>
                            </div>
                          </div>
                          <div className="text-[13px] font-medium text-[#F0EFE2] leading-snug">
                            HOROS — Frontier AI Research Lab &amp; Lab Infrastructure: world models &amp; research engine.
                          </div>
                          <div className="flex items-center justify-between pt-1">
                            <span className="font-mono text-[9px] tracking-[0.08em] uppercase px-1.5 py-0.5 bg-[#222222] text-[#C8C7BA] border border-white/10">
                              ARCHITECTURE
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Column 2: LEARN */}
                      <div>
                        <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-4">
                          LEARN
                        </div>
                        <div className="flex flex-col gap-5">
                          <div className="flex items-start gap-3">
                            <FileText
                              size={16}
                              className="text-[#7e7e76] mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2]">
                                Research Thesis
                              </span>
                              <span className="text-[12px] text-[#7e7e76] leading-snug mt-1">
                                MANIFOLD, IMPULSE, PROBE-1 &amp; AEROPROBE-1 tracks.
                              </span>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <Activity
                              size={16}
                              className="text-[#7e7e76] mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2]">
                                Intelligence Graph
                              </span>
                              <span className="text-[12px] text-[#7e7e76] leading-snug mt-1">
                                Reality, Intelligence &amp; History lineage loop.
                              </span>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <BookOpen
                              size={16}
                              className="text-[#7e7e76] mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2]">
                                Data &amp; RL Factory
                              </span>
                              <span className="text-[12px] text-[#7e7e76] leading-snug mt-1">
                                Ground Truth Factory, Isaac Lab &amp; Sim2Real.
                              </span>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <Layers
                              size={16}
                              className="text-[#7e7e76] mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2]">
                                Safety &amp; Governance
                              </span>
                              <span className="text-[12px] text-[#7e7e76] leading-snug mt-1">
                                Promotion gates, provenance &amp; physical bounds.
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Column 3: BUILD IN THE OPEN */}
                      <div>
                        <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-4">
                          BUILD IN THE OPEN
                        </div>
                        <div className="flex flex-col gap-5">
                          <a
                            href="https://github.com/Sunilkumarchavhan9/horos-probe-1"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={handleItemClick}
                            className="group flex items-start gap-3"
                          >
                            <svg
                              viewBox="0 0 24 24"
                              width="16"
                              height="16"
                              fill="currentColor"
                              aria-hidden="true"
                              className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                            >
                              <path d="M12 0.297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                            </svg>
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors inline-flex items-center gap-1">
                                <span>GitHub</span>
                                <ArrowUpRight size={11} className="text-[#6f6f68]" />
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                horos-probe-1, verification suites and open manifests.
                              </span>
                            </div>
                          </a>

                          <Link
                            href="/research/probe-1"
                            onClick={handleItemClick}
                            className="group flex items-start gap-3"
                          >
                            <Box
                              size={16}
                              className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                                PROBE-1 Paper
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                Predictive tactile control barrier functions.
                              </span>
                            </div>
                          </Link>

                          <Link
                            href="/blog"
                            onClick={handleItemClick}
                            className="group flex items-start gap-3"
                          >
                            <Activity
                              size={16}
                              className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                                Blog &amp; Lab Log
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                Engineering notes, benchmarks, and experiment updates.
                              </span>
                            </div>
                          </Link>

                          <Link
                            href="/changelog"
                            onClick={handleItemClick}
                            className="group flex items-start gap-3"
                          >
                            <Compass
                              size={16}
                              className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                                Changelog
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                Releases across training, evals, and governance.
                              </span>
                            </div>
                          </Link>

                          <div className="flex items-start gap-3">
                            <Cpu
                              size={16}
                              className="text-[#7e7e76] mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2]">
                                Inference Harness
                              </span>
                              <span className="text-[12px] text-[#7e7e76] leading-snug mt-1">
                                vLLM, SGLang, TensorRT-LLM &amp; kernel search.
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Column 4: COMMUNITY */}
                      <div>
                        <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-4">
                          COMMUNITY
                        </div>
                        <div className="flex flex-col gap-5">
                          <a
                            href="https://x.com/Horoslabs"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={handleItemClick}
                            className="group flex items-start gap-3"
                          >
                            <svg
                              viewBox="0 0 24 24"
                              width="15"
                              height="15"
                              fill="currentColor"
                              aria-hidden="true"
                              className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                            >
                              <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
                            </svg>
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors inline-flex items-center gap-1">
                                <span>Horos Labs on X</span>
                                <ArrowUpRight size={11} className="text-[#6f6f68]" />
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                Research drops, benchmarks and lab updates.
                              </span>
                            </div>
                          </a>

                          <div className="flex items-start gap-3">
                            <Calendar
                              size={16}
                              className="text-[#7e7e76] mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2]">
                                Partner &amp; Pilots
                              </span>
                              <span className="text-[12px] text-[#7e7e76] leading-snug mt-1">
                                Deploy world models with our engineering team.
                              </span>
                            </div>
                          </div>

                          <Link
                            href="/contact"
                            onClick={handleItemClick}
                            className="group flex items-start gap-3"
                          >
                            <Mail
                              size={16}
                              className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                                Contact Lab
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                Research collaborations and enterprise inquiries.
                              </span>
                            </div>
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="h-px w-full bg-white/10" aria-hidden="true" />
                  </div>
                )}
              </div>

              <Link
                href="#contact"
                className="hover:text-[#F0EFE2] transition-colors whitespace-nowrap"
              >
                Contact
              </Link>
            </div>

            <div className="flex items-center gap-2">
              {/* Theme Toggle — Sun in dark mode, Moon in light mode (matches reference) */}
              <button
                type="button"
                onClick={toggleTheme}
                title={isLightTheme ? "Switch to the dark theme" : "Switch to the light theme"}
                aria-label={isLightTheme ? "Switch to the dark theme" : "Switch to the light theme"}
                className="horos-nav-theme-toggle w-7 h-7 inline-flex items-center justify-center rounded-none text-[#d6d6ce] hover:text-[#FFFFFF] hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              >
                {isLightTheme ? <Moon size={14} strokeWidth={1.75} /> : <Sun size={14} strokeWidth={1.75} />}
              </button>

              {/* EARLY ACCESS — compact edge-bar heatmap glide animation */}
              <button
                type="button"
                onClick={handleSignUpClick}
                className="horos-nav-early group relative hidden sm:inline-flex items-center h-7 border border-[#333] hover:border-white/40 bg-[#080808] rounded-none transition-colors cursor-pointer font-mono text-[10px] tracking-[0.06em] uppercase whitespace-nowrap overflow-hidden select-none"
              >
                <span
                  className="horos-nav-early-beam pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 opacity-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 0%, rgba(37,99,235,0.18) 22%, rgba(6,182,212,0.24) 44%, rgba(117,191,0,0.2) 64%, rgba(236,72,153,0.2) 82%, transparent 100%)",
                  }}
                  aria-hidden="true"
                />
                <span
                  className="horos-nav-early-line pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-0 horos-heatmap-line transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  aria-hidden="true"
                />
                <span
                  className="horos-nav-early-bar pointer-events-none absolute top-0 bottom-0 left-0 w-1.5 flex flex-col gap-0 z-20 transition-[left] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  aria-hidden="true"
                >
                  {["#2563eb", "#06b6d4", "#75bf00", "#eab308", "#f97316"].map((c, idx) => (
                    <span
                      key={c}
                      className="horos-nav-early-seg flex-1"
                      style={{
                        backgroundColor: c,
                        animationDelay: `${480 + idx * 140}ms`,
                      }}
                    />
                  ))}
                </span>
                <span className="horos-nav-early-label relative z-10 pl-3.5 pr-3 text-[#F0EFE2] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                  <span className="horos-heatmap-hover-text transition-colors duration-300">
                    Early Access
                  </span>
                </span>
                <style jsx>{`
                  .horos-nav-early:hover .horos-nav-early-bar {
                    left: calc(100% - 6px);
                  }
                  .horos-nav-early:hover .horos-nav-early-line {
                    width: calc(100% - 6px);
                  }
                  .horos-nav-early:hover .horos-nav-early-beam {
                    opacity: 1;
                    left: 120%;
                  }
                  .horos-nav-early:hover .horos-nav-early-label {
                    transform: translateX(-0.375rem);
                  }
                  .horos-nav-early:hover .horos-nav-early-seg {
                    animation: horos-nav-early-waterfall 1.6s ease-in-out infinite;
                  }
                  @keyframes horos-nav-early-waterfall {
                    0%,
                    100% {
                      opacity: 0.72;
                      filter: brightness(0.95);
                    }
                    38% {
                      opacity: 1;
                      filter: brightness(1.45);
                    }
                  }
                `}</style>
              </button>

              {/* BOOK DEMO — compact chevron arrow glide + conveyor fade */}
              <a
                href="https://cal.com/vegito"
                target="_blank"
                rel="noopener noreferrer"
                className="horos-nav-book group relative inline-flex items-center h-7 border border-[#F0EFE2]/35 bg-[#F0EFE2] text-[#151515] font-mono font-semibold rounded-none transition-colors cursor-pointer text-[10px] tracking-[0.06em] uppercase whitespace-nowrap overflow-hidden select-none"
              >
                <span
                  className="horos-nav-book-rail pointer-events-none absolute top-0 left-0 h-[2px] w-0 horos-heatmap-line z-10 transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  aria-hidden="true"
                />
                <span
                  className="horos-nav-book-tile pointer-events-none absolute top-0 bottom-0 left-0 w-7 bg-[#050505] flex items-center justify-center z-20 overflow-hidden transition-[left] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  aria-hidden="true"
                >
                  <svg width="13" height="12" viewBox="0 0 9 8" className="overflow-visible">
                    <g className="horos-nav-chevron-trail">
                      <rect x="0" y="0" width="1" height="1" fill="#f97316" />
                      <rect x="1" y="1" width="1" height="1" fill="#eab308" />
                      <rect x="2" y="2" width="1" height="1" fill="#75bf00" />
                      <rect x="3" y="3" width="1" height="1" fill="#06b6d4" />
                      <rect x="3" y="4" width="1" height="1" fill="#2563eb" />
                      <rect x="2" y="5" width="1" height="1" fill="#8b5cf6" />
                      <rect x="1" y="6" width="1" height="1" fill="#ec4899" />
                      <rect x="0" y="7" width="1" height="1" fill="#f97316" />
                    </g>
                    <g className="horos-nav-chevron-lead">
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
                <span className="horos-nav-book-label pl-9 pr-3 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                  Book Demo
                </span>
                <style jsx>{`
                  .horos-nav-book:hover .horos-nav-book-tile {
                    left: calc(100% - 28px);
                  }
                  .horos-nav-book:hover .horos-nav-book-rail {
                    width: calc(100% - 28px);
                  }
                  .horos-nav-book:hover .horos-nav-book-label {
                    transform: translateX(-1.5rem);
                  }
                  .horos-nav-book:hover .horos-nav-chevron-trail {
                    animation: horos-nav-conveyor 1.4s cubic-bezier(0.22, 1, 0.36, 1) 480ms infinite;
                  }
                  .horos-nav-book:hover .horos-nav-chevron-lead {
                    animation: horos-nav-conveyor 1.4s cubic-bezier(0.22, 1, 0.36, 1) 700ms infinite;
                  }
                  @keyframes horos-nav-conveyor {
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
              </a>

              {/* Mobile Hamburger Menu Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-1.5 text-[#aaa] hover:text-[#F0EFE2] bg-[#1c1c1c] border border-[#2a2a2a] rounded-none cursor-pointer ml-1"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Full-Screen Drawer Menu */}
        {mobileMenuOpen && (
          <div
            className={`lg:hidden fixed inset-x-0 bottom-0 z-[99] bg-[#151515] flex flex-col ${bannerDismissed ? "top-[56px]" : "top-[84px]"
              }`}
          >
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
              <div>
                <div className="font-mono text-[10.5px] tracking-[0.08em] uppercase text-[#6f6f68] mb-3">
                  Models
                </div>
                <div className="flex flex-col space-y-3">
                  {MODELS.map((model) => (
                    <Link
                      key={model.title}
                      href={model.href}
                      onClick={handleItemClick}
                      className="text-[20px] font-normal tracking-tight text-[#F0EFE2] hover:text-white/75 transition-colors"
                    >
                      {model.title}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-mono text-[10.5px] tracking-[0.08em] uppercase text-[#6f6f68] mb-3">
                  Infrastructure
                </div>
                <div className="flex flex-col space-y-3">
                  {INFRASTRUCTURE.map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={handleItemClick}
                      className="text-[20px] font-normal tracking-tight text-[#F0EFE2] hover:text-white/75 transition-colors"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-mono text-[10.5px] tracking-[0.08em] uppercase text-[#6f6f68] mb-3">
                  Research
                </div>
                <div className="flex flex-col space-y-3">
                  <Link
                    href="/research"
                    onClick={handleItemClick}
                    className="text-[20px] font-normal tracking-tight text-[#F0EFE2] hover:text-white/75 transition-colors"
                  >
                    All Research
                  </Link>
                  <Link
                    href="/research/probe-1"
                    onClick={handleItemClick}
                    className="text-[20px] font-normal tracking-tight text-[#F0EFE2] hover:text-white/75 transition-colors"
                  >
                    PROBE-1 Paper
                  </Link>
                  <Link
                    href="/security"
                    onClick={handleItemClick}
                    className="text-[20px] font-normal tracking-tight text-[#F0EFE2] hover:text-white/75 transition-colors"
                  >
                    Safety &amp; Governance
                  </Link>
                </div>
              </div>

              <div>
                <div className="font-mono text-[10.5px] tracking-[0.08em] uppercase text-[#6f6f68] mb-3">
                  Resources
                </div>
                <div className="flex flex-col space-y-3">
                  <Link
                    href="/blog"
                    onClick={handleItemClick}
                    className="text-[20px] font-normal tracking-tight text-[#F0EFE2] hover:text-white/75 transition-colors"
                  >
                    Blog &amp; Lab Log
                  </Link>
                  <Link
                    href="/changelog"
                    onClick={handleItemClick}
                    className="text-[20px] font-normal tracking-tight text-[#F0EFE2] hover:text-white/75 transition-colors"
                  >
                    Changelog
                  </Link>
                  <a
                    href="https://github.com/Sunilkumarchavhan9/horos-probe-1"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleItemClick}
                    className="text-[20px] font-normal tracking-tight text-[#F0EFE2] hover:text-white/75 transition-colors"
                  >
                    GitHub
                  </a>
                  <Link
                    href="/horos"
                    onClick={handleItemClick}
                    className="text-[20px] font-normal tracking-tight text-[#F0EFE2] hover:text-white/75 transition-colors"
                  >
                    HOROS Lab
                  </Link>
                  <Link
                    href="/contact"
                    onClick={handleItemClick}
                    className="text-[20px] font-normal tracking-tight text-[#F0EFE2] hover:text-white/75 transition-colors"
                  >
                    Contact
                  </Link>
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 p-4 grid grid-cols-2 gap-3 bg-[#151515]">
              <button
                type="button"
                onClick={() => {
                  handleItemClick();
                  handleSignUpClick();
                }}
                className="horos-nav-early relative h-10 w-full border border-[#333] hover:border-white/40 bg-[#080808] rounded-none transition-colors cursor-pointer font-mono text-[10.5px] tracking-[0.06em] uppercase flex items-center justify-center overflow-hidden select-none"
              >
                <span
                  className="horos-nav-early-line pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-0 horos-heatmap-line transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  aria-hidden="true"
                />
                <span
                  className="horos-nav-early-bar pointer-events-none absolute top-0 bottom-0 left-0 w-1.5 flex flex-col gap-0 z-20 transition-[left] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  aria-hidden="true"
                >
                  {["#2563eb", "#06b6d4", "#75bf00", "#eab308", "#f97316"].map((c, idx) => (
                    <span
                      key={c}
                      className="horos-nav-early-seg flex-1"
                      style={{
                        backgroundColor: c,
                        animationDelay: `${480 + idx * 140}ms`,
                      }}
                    />
                  ))}
                </span>
                <span className="horos-nav-early-label relative z-10 text-[#F0EFE2] horos-heatmap-hover-text transition-colors duration-300">
                  Early Access
                </span>
              </button>
              <a
                href="https://cal.com/vegito"
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleItemClick}
                className="horos-nav-book relative h-10 w-full border border-[#F0EFE2]/35 bg-[#F0EFE2] text-[#151515] font-mono font-semibold text-[10.5px] tracking-[0.06em] uppercase cursor-pointer flex items-center justify-center overflow-hidden select-none"
              >
                <span
                  className="horos-nav-book-rail pointer-events-none absolute top-0 left-0 h-[2px] w-0 horos-heatmap-line z-10 transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  aria-hidden="true"
                />
                <span
                  className="horos-nav-book-tile pointer-events-none absolute top-0 bottom-0 left-0 w-7 bg-[#050505] flex items-center justify-center z-20 overflow-hidden transition-[left] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  aria-hidden="true"
                >
                  <svg width="13" height="12" viewBox="0 0 9 8" className="overflow-visible">
                    <g className="horos-nav-chevron-trail">
                      <rect x="0" y="0" width="1" height="1" fill="#f97316" />
                      <rect x="1" y="1" width="1" height="1" fill="#eab308" />
                      <rect x="2" y="2" width="1" height="1" fill="#75bf00" />
                      <rect x="3" y="3" width="1" height="1" fill="#06b6d4" />
                      <rect x="3" y="4" width="1" height="1" fill="#2563eb" />
                      <rect x="2" y="5" width="1" height="1" fill="#8b5cf6" />
                      <rect x="1" y="6" width="1" height="1" fill="#ec4899" />
                      <rect x="0" y="7" width="1" height="1" fill="#f97316" />
                    </g>
                    <g className="horos-nav-chevron-lead">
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
                <span className="horos-nav-book-label pl-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                  Book Demo
                </span>
              </a>
            </div>
          </div>
        )}
        {/* Internal Auth Modal Fallback for standalone pages */}
        {!onOpenSignUp && (
          <AuthModal
            isOpen={internalAuthOpen}
            onClose={() => setInternalAuthOpen(false)}
            initialMode={internalAuthMode}
          />
        )}
        {!onOpenSignUp && (
          <SignUpModal
            isOpen={signUpModalOpen}
            onClose={() => setSignUpModalOpen(false)}
          />
        )}
      </header>
      <HorosLaunchSequence
        isOpen={launchSequenceOpen}
        onClose={() => setLaunchSequenceOpen(false)}
        usePortal={true}
      />
    </>
  );
}
