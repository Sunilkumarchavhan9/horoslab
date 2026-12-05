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
} from "lucide-react";
import HorosLogo from "@/components/horos/primitives/horos-logo";
import { AuthModal } from "@/components/horos/modals/auth-modal";
import { SignUpModal } from "@/components/auth/sign-up-modal";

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
          `,
        }}
      />

      {/* Top Research Announcement Banner (Fixed, light bar with flowing heatmap hairline) */}
      {!bannerDismissed && (
        <div className="fixed top-0 left-0 right-0 z-[101] bg-white text-[#151515]">
          <div className="relative h-[28px] px-10 flex items-center justify-center">
            <Link
              href="/research"
              className="group inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] tracking-[0.06em] uppercase text-[#151515] hover:text-black transition-colors cursor-pointer truncate"
            >
              <span className="w-1.5 h-1.5 rounded-full horos-heatmap-line shrink-0" />
              <span className="font-normal truncate">
                Introducing HOROS: Frontier World Models and the Research Infrastructure Behind Them.
              </span>
              <span className="font-semibold underline underline-offset-4 decoration-[#151515]/70 group-hover:decoration-[#151515] shrink-0">
                Read Research Thesis
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setBannerDismissed(true)}
              aria-label="Dismiss announcement"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#666] hover:text-[#151515] transition-colors cursor-pointer"
            >
              <X size={13} />
            </button>
            <div className="absolute bottom-0 left-0 right-0 h-[2px] horos-heatmap-line opacity-90 pointer-events-none" />
          </div>
        </div>
      )}

      <header
        ref={navbarRef}
        className={`fixed left-0 right-0 w-full z-[100] font-sans antialiased tracking-tight text-sm text-[#F0EFE2] transition-all duration-300 ${bannerDismissed ? "top-0" : "top-[28px]"
          } ${isScrolled
            ? "bg-[#151515]/70 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
            : "bg-[#151515]"
          }`}
      >
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          {/* Left: Brand Logo + Boxed Lab Tabs */}
          <div className="flex items-center gap-5 xl:gap-7 min-w-0">
            <Link href="/" className="flex items-center group shrink-0 whitespace-nowrap">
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
                    className="absolute left-0 right-0 top-full z-[99] bg-[#151515] shadow-[0_24px_60px_rgba(0,0,0,0.85)] pointer-events-auto"
                    onMouseEnter={() => handleMouseEnter("models")}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 grid grid-cols-1 lg:grid-cols-[1fr_1fr_1fr_240px] gap-8 items-start text-left font-sans normal-case tracking-tight whitespace-normal">
                      {/* Featured Visual Card (Right Column) */}
                      <Link
                        href="/research"
                        onClick={handleItemClick}
                        className="group relative h-full min-h-[296px] p-5 flex flex-col justify-end overflow-hidden bg-[#0b110d] lg:order-4"
                      >
                        <img
                          src="/images/horos-models-card-bg.jpg"
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                        <div className="relative z-10">
                          <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#a8d882] mb-2">
                            HOROS MODELS
                          </div>
                          <div className="text-[15px] font-medium text-[#F0EFE2] leading-snug mb-4">
                            Specialized world models for the physical world.
                          </div>
                          <div className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#F0EFE2] group-hover:text-white transition-colors">
                            <span>Explore Research</span>
                            <ArrowRight
                              size={12}
                              className="transition-transform group-hover:translate-x-0.5"
                            />
                          </div>
                        </div>
                      </Link>

                      {/* Column 2: Spatial & Embodied */}
                      <div>
                        <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-4">
                          Spatial &amp; Embodied
                        </div>
                        <div className="flex flex-col gap-5">
                          {MODELS.slice(0, 2).map((model) => (
                            <Link
                              key={model.title}
                              href={model.href}
                              onClick={handleItemClick}
                              className="group flex items-start gap-3"
                            >
                              <HorosLogo
                                variant="icon"
                                size={16}
                                className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                              />
                              <div className="flex flex-col">
                                <div className="flex items-center gap-2">
                                  <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                                    {model.title}
                                  </span>
                                  <span className="bg-[#222222] text-[#9e9e94] font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.5 leading-none">
                                    {model.experiment}
                                  </span>
                                </div>
                                <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                  {model.desc}
                                </span>
                              </div>
                            </Link>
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
                            <Link
                              key={model.title}
                              href={model.href}
                              onClick={handleItemClick}
                              className="group flex items-start gap-3"
                            >
                              <HorosLogo
                                variant="icon"
                                size={16}
                                className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                              />
                              <div className="flex flex-col">
                                <div className="flex items-center gap-2">
                                  <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                                    {model.title}
                                  </span>
                                  <span className="bg-[#222222] text-[#9e9e94] font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.5 leading-none">
                                    {model.experiment}
                                  </span>
                                </div>
                                <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                  {model.desc}
                                </span>
                              </div>
                            </Link>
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
                    <div className="h-[2px] w-full horos-heatmap-line opacity-80" />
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
                    className="absolute left-0 right-0 top-full z-[99] bg-[#151515] shadow-[0_24px_60px_rgba(0,0,0,0.85)] pointer-events-auto"
                    onMouseEnter={() => handleMouseEnter("infrastructure")}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 grid grid-cols-1 lg:grid-cols-[1fr_1fr_1fr_240px] gap-8 items-start text-left font-sans normal-case tracking-tight whitespace-normal">
                      {/* Featured Visual Card (Right Column) */}
                      <Link
                        href="/horos"
                        onClick={handleItemClick}
                        className="group relative h-full min-h-[296px] p-5 flex flex-col justify-end overflow-hidden bg-[#0b110d] lg:order-4"
                      >
                        <img
                          src="/images/horos-infra-card-bg.jpg"
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                        <div className="relative z-10">
                          <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#a8d882] mb-2">
                            HOROS RESEARCH INFRASTRUCTURE
                          </div>
                          <div className="text-[15px] font-medium text-[#F0EFE2] leading-snug mb-4">
                            The shared systems behind frontier model research.
                          </div>
                          <div className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#F0EFE2] group-hover:text-white transition-colors">
                            <span>Explore the complete research architecture</span>
                            <ArrowRight
                              size={12}
                              className="transition-transform group-hover:translate-x-0.5"
                            />
                          </div>
                        </div>
                      </Link>

                      {/* Column 2: Research Foundation */}
                      <div>
                        <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-4">
                          Research Foundation
                        </div>
                        <div className="flex flex-col gap-5">
                          <Link
                            href="/capabilities"
                            onClick={handleItemClick}
                            className="group flex items-start gap-3"
                          >
                            <GitBranch
                              size={16}
                              className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                                Intelligence Graph
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                Reality, models, datasets, experiments, evidence, and lineage.
                              </span>
                            </div>
                          </Link>

                          <Link
                            href="/research#data"
                            onClick={handleItemClick}
                            className="group flex items-start gap-3"
                          >
                            <Layers
                              size={16}
                              className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                                Data &amp; Ground Truth
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                Data acquisition, curation, validation, and provenance.
                              </span>
                            </div>
                          </Link>

                          <Link
                            href="/horos#training"
                            onClick={handleItemClick}
                            className="group flex items-start gap-3"
                          >
                            <Compass
                              size={16}
                              className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                                Model Development &amp; Training
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                Architecture, pretraining, fine-tuning, post-training, and RL.
                              </span>
                            </div>
                          </Link>
                        </div>
                      </div>

                      {/* Column 3: Experimentation & Validation */}
                      <div>
                        <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-4">
                          Experimentation &amp; Validation
                        </div>
                        <div className="flex flex-col gap-5">
                          <Link
                            href="/research#simulation"
                            onClick={handleItemClick}
                            className="group flex items-start gap-3"
                          >
                            <Box
                              size={16}
                              className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                                Simulation &amp; Environments
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                Synthetic worlds, RL environments, and Sim2Real research.
                              </span>
                            </div>
                          </Link>

                          <Link
                            href="/horos#orchestration"
                            onClick={handleItemClick}
                            className="group flex items-start gap-3"
                          >
                            <Activity
                              size={16}
                              className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                                Experiment Orchestration
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                Experiment manifests, compute scheduling, checkpoints, and rollouts.
                              </span>
                            </div>
                          </Link>

                          <Link
                            href="/research#evaluation"
                            onClick={handleItemClick}
                            className="group flex items-start gap-3"
                          >
                            <ShieldCheck
                              size={16}
                              className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                                Evaluation &amp; Verification
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                Benchmarks, verifiers, integrity checks, and model promotion.
                              </span>
                            </div>
                          </Link>
                        </div>
                      </div>

                      {/* Column 4: Optimization & Evolution */}
                      <div>
                        <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-4">
                          Optimization &amp; Evolution
                        </div>
                        <div className="flex flex-col gap-5">
                          <Link
                            href="/economics"
                            onClick={handleItemClick}
                            className="group flex items-start gap-3"
                          >
                            <Cpu
                              size={16}
                              className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                                Compute &amp; Inference
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                Runtime optimization, profiling, kernels, and hardware co-design.
                              </span>
                            </div>
                          </Link>

                          <Link
                            href="/horos#deployment"
                            onClick={handleItemClick}
                            className="group flex items-start gap-3"
                          >
                            <Bot
                              size={16}
                              className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                                Deployment &amp; Physical Systems
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                Inference, deployment, and integration with physical systems.
                              </span>
                            </div>
                          </Link>

                          <Link
                            href="/horos#evolution"
                            onClick={handleItemClick}
                            className="group flex items-start gap-3"
                          >
                            <Globe
                              size={16}
                              className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                                Observation &amp; Model Improvement
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                Evidence, failure analysis, lessons, and model evolution.
                              </span>
                            </div>
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="h-[2px] w-full horos-heatmap-line opacity-80" />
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
                    className="absolute left-0 right-0 top-full z-[99] bg-[#151515] shadow-[0_24px_60px_rgba(0,0,0,0.85)] pointer-events-auto"
                    onMouseEnter={() => handleMouseEnter("research")}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 grid grid-cols-1 lg:grid-cols-[1fr_1fr_1fr_240px] gap-8 items-start text-left font-sans normal-case tracking-tight whitespace-normal">
                      {/* Featured Visual Card (Right Column) */}
                      <Link
                        href="/research"
                        onClick={handleItemClick}
                        className="group relative h-full min-h-[296px] p-5 flex flex-col justify-end overflow-hidden bg-[#0b110d] lg:order-4"
                      >
                        <img
                          src="/images/horos-research-card-bg.jpg"
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                        <div className="relative z-10">
                          <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#a8d882] mb-2">
                            HOROS RESEARCH
                          </div>
                          <div className="text-[15px] font-medium text-[#F0EFE2] leading-snug mb-4">
                            Build the science before scaling the model.
                          </div>
                          <div className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#F0EFE2] group-hover:text-white transition-colors">
                            <span>Read Research Thesis</span>
                            <ArrowRight
                              size={12}
                              className="transition-transform group-hover:translate-x-0.5"
                            />
                          </div>
                        </div>
                      </Link>

                      {/* Column 2: Initial Experiments */}
                      <div>
                        <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-4">
                          Initial Experiments
                        </div>
                        <div className="flex flex-col gap-5">
                          <Link
                            href="/research#manifold"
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
                                MANIFOLD-001
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                Consistent 3D spatial reconstruction on held-out environments.
                              </span>
                            </div>
                          </Link>

                          <Link
                            href="/research#impulse"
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
                                IMPULSE-001
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                Cross-environment robotic skill generalization and embodiment transfer.
                              </span>
                            </div>
                          </Link>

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

                          <Link
                            href="/research#aeroprobe-1"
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
                                AEROPROBE-1-001
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                Generalizing aerodynamic flow fields and lift/drag across airfoils.
                              </span>
                            </div>
                          </Link>
                        </div>
                      </div>

                      {/* Column 3: Frontier Research */}
                      <div>
                        <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-4">
                          Frontier Research
                        </div>
                        <div className="flex flex-col gap-5">
                          <Link
                            href="/research#fabric"
                            onClick={handleItemClick}
                            className="group flex items-start gap-3"
                          >
                            <Layers
                              size={16}
                              className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                                Frontier Research Fabric
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                Model, data, training, post-training, and test-time reasoning research.
                              </span>
                            </div>
                          </Link>

                          <Link
                            href="/research#world-compute"
                            onClick={handleItemClick}
                            className="group flex items-start gap-3"
                          >
                            <Cpu
                              size={16}
                              className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                                World &amp; Compute Research
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                Spatial, temporal, simulation, physical AI, and hardware placement.
                              </span>
                            </div>
                          </Link>

                          <Link
                            href="/research#autonomous"
                            onClick={handleItemClick}
                            className="group flex items-start gap-3"
                          >
                            <GitBranch
                              size={16}
                              className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                                Autonomous Research
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                Hypothesis, implementation, controlled experiment, and causal analysis.
                              </span>
                            </div>
                          </Link>
                        </div>
                      </div>

                      {/* Column 4: Scientific Method */}
                      <div>
                        <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-4">
                          Scientific Method
                        </div>
                        <div className="flex flex-col gap-5">
                          <Link
                            href="/research#evaluation"
                            onClick={handleItemClick}
                            className="group flex items-start gap-3"
                          >
                            <ShieldCheck
                              size={16}
                              className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                                Evaluation Principles
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                Held-out generalization, calibrated uncertainty, and sim/real split.
                              </span>
                            </div>
                          </Link>

                          <Link
                            href="/research#reproducibility"
                            onClick={handleItemClick}
                            className="group flex items-start gap-3"
                          >
                            <Box
                              size={16}
                              className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                                Data &amp; Reproducibility
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                Immutable dataset manifests, experiment contracts, and provenance.
                              </span>
                            </div>
                          </Link>

                          <Link
                            href="/research#roadmap"
                            onClick={handleItemClick}
                            className="group inline-flex items-center gap-1.5 text-[12px] font-medium text-[#F0EFE2] hover:text-white transition-colors pt-1"
                          >
                            <span>View Research Roadmap</span>
                            <ArrowRight
                              size={12}
                              className="transition-transform group-hover:translate-x-0.5"
                            />
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="h-[2px] w-full horos-heatmap-line opacity-80" />
                  </div>
                )}
              </div>
            </nav>
          </div>

          {/* Right: Lab Links & Actions (No theme toggle) */}
          <div className="flex items-center gap-3 xl:gap-5 shrink-0 whitespace-nowrap">
            <div className="hidden lg:flex items-center gap-4 xl:gap-5 font-mono text-[10px] tracking-[0.06em] uppercase text-[#C8C7BA]">
              <Link
                href="/research#safety"
                className="hover:text-[#F0EFE2] transition-colors whitespace-nowrap"
              >
                Safety
              </Link>

              <Link
                href="/horos"
                className="hover:text-[#F0EFE2] transition-colors whitespace-nowrap flex items-center gap-1.5"
              >
                <span>HOROS</span>
                <span className="bg-[#2a2a2a] text-[#F0EFE2] text-[9px] font-medium px-1.5 py-0.5 leading-none tracking-wider">
                  LAB
                </span>
              </Link>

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
                    className="absolute left-0 right-0 top-full z-[99] bg-[#151515] shadow-[0_24px_60px_rgba(0,0,0,0.85)] pointer-events-auto"
                    onMouseEnter={() => handleMouseEnter("resources")}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8 grid grid-cols-1 lg:grid-cols-[260px_1fr_1fr_1fr] gap-8 items-start text-left font-sans normal-case tracking-tight whitespace-normal">
                      {/* Column 1: FEATURED (matching reference layout) */}
                      <div className="lg:border-r lg:border-white/10 lg:pr-8">
                        <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-4">
                          FEATURED
                        </div>
                        <Link
                          href="/research"
                          onClick={handleItemClick}
                          className="group flex flex-col gap-3.5"
                        >
                          <div className="relative aspect-[16/9] w-full overflow-hidden border border-white/10 bg-[#0b110d]">
                            <img
                              src="/images/probe1/probe1-mecha-hero.jpg"
                              alt="HOROS Frontier AI Research & Lab Infrastructure"
                              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105 opacity-85"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="w-8 h-8 rounded-none border border-white/25 bg-black/50 backdrop-blur-xs flex items-center justify-center text-white">
                                <FileText size={14} />
                              </div>
                            </div>
                          </div>
                          <div className="text-[13px] font-medium text-[#F0EFE2] leading-snug group-hover:text-white transition-colors">
                            HOROS — Frontier AI Research Lab &amp; Lab Infrastructure: world models &amp; research engine.
                          </div>
                          <div className="flex items-center justify-between pt-1">
                            <span className="font-mono text-[9px] tracking-[0.08em] uppercase px-1.5 py-0.5 bg-[#222222] text-[#C8C7BA] border border-white/10">
                              ARCHITECTURE
                            </span>
                            <ArrowRight
                              size={12}
                              className="text-[#888] group-hover:text-white group-hover:translate-x-0.5 transition-all"
                            />
                          </div>
                        </Link>
                      </div>

                      {/* Column 2: LEARN */}
                      <div>
                        <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#6f6f68] mb-4">
                          LEARN
                        </div>
                        <div className="flex flex-col gap-5">
                          <Link
                            href="/research"
                            onClick={handleItemClick}
                            className="group flex items-start gap-3"
                          >
                            <FileText
                              size={16}
                              className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                                Research Thesis
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                MANIFOLD, IMPULSE, PROBE-1 &amp; AEROPROBE-1 tracks.
                              </span>
                            </div>
                          </Link>

                          <Link
                            href="/research#fabric"
                            onClick={handleItemClick}
                            className="group flex items-start gap-3"
                          >
                            <Activity
                              size={16}
                              className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                                Intelligence Graph
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                Reality, Intelligence &amp; History lineage loop.
                              </span>
                            </div>
                          </Link>

                          <Link
                            href="/research#simulation"
                            onClick={handleItemClick}
                            className="group flex items-start gap-3"
                          >
                            <BookOpen
                              size={16}
                              className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                                Data &amp; RL Factory
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                Ground Truth Factory, Isaac Lab &amp; Sim2Real.
                              </span>
                            </div>
                          </Link>

                          <Link
                            href="/research#safety"
                            onClick={handleItemClick}
                            className="group flex items-start gap-3"
                          >
                            <Layers
                              size={16}
                              className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                                Safety &amp; Governance
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                Promotion gates, provenance &amp; physical bounds.
                              </span>
                            </div>
                          </Link>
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
                            href="/horos"
                            onClick={handleItemClick}
                            className="group flex items-start gap-3"
                          >
                            <Cpu
                              size={16}
                              className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                                Inference Harness
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                vLLM, SGLang, TensorRT-LLM &amp; kernel search.
                              </span>
                            </div>
                          </Link>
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

                          <Link
                            href="/pilot"
                            onClick={handleItemClick}
                            className="group flex items-start gap-3"
                          >
                            <Calendar
                              size={16}
                              className="text-[#7e7e76] group-hover:text-[#F0EFE2] transition-colors mt-0.5 shrink-0"
                            />
                            <div className="flex flex-col">
                              <span className="text-[13px] font-medium text-[#F0EFE2] horos-heatmap-hover-text transition-colors">
                                Partner &amp; Pilots
                              </span>
                              <span className="text-[12px] text-[#7e7e76] group-hover:text-[#b8b7a9] transition-colors leading-snug mt-1">
                                Deploy world models with our engineering team.
                              </span>
                            </div>
                          </Link>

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
                    <div className="h-[2px] w-full horos-heatmap-line opacity-80" />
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
              <button
                type="button"
                onClick={handleSignUpClick}
                className="hidden sm:flex items-center justify-center border border-[#333] bg-transparent hover:bg-[#222222] text-[#F0EFE2] px-3 h-7 rounded-none transition-colors cursor-pointer font-mono text-[10px] tracking-[0.06em] uppercase whitespace-nowrap"
              >
                <span>Early Access</span>
              </button>

              <a
                href="https://cal.com/vegito"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 bg-[#F0EFE2] hover:bg-white text-[#151515] font-mono font-semibold px-3.5 h-7 rounded-none transition-colors cursor-pointer text-[10px] tracking-[0.06em] uppercase whitespace-nowrap"
              >
                <span>Partner</span>
                <ArrowRight size={11} strokeWidth={2.2} />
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

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-b border-[#282828] bg-[#141414] px-4 py-4 space-y-3 font-sans tracking-tight text-sm font-medium max-h-[80vh] overflow-y-auto">
            <div className="flex flex-col space-y-2.5">
              {/* Mobile Models Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileModelsOpen(!mobileModelsOpen)}
                  className="w-full flex items-center justify-between py-2 text-[#C8C7BA] hover:text-[#F0EFE2] font-semibold cursor-pointer"
                >
                  <span>Models</span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${mobileModelsOpen ? "rotate-180 text-[#75bf00]" : ""
                      }`}
                  />
                </button>
                {mobileModelsOpen && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pl-2 py-2 border-l border-dashed border-[#333] my-1">
                    {MODELS.map((model) => (
                      <Link
                        key={model.title}
                        href={model.href}
                        onClick={handleItemClick}
                        className="py-1.5 px-2 text-xs text-[#a0a095] hover:text-[#75bf00] hover:bg-[#1a1a1a] rounded-xs flex items-center justify-between"
                      >
                        <span>
                          {model.title}{" "}
                          <span className="text-[10px] text-[#666]">· {model.tag}</span>
                        </span>
                        <ArrowUpRight size={12} className="text-[#555]" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Infrastructure Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileInfraOpen(!mobileInfraOpen)}
                  className="w-full flex items-center justify-between py-2 text-[#C8C7BA] hover:text-[#F0EFE2] font-semibold cursor-pointer"
                >
                  <span>Infrastructure</span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${mobileInfraOpen ? "rotate-180 text-[#75bf00]" : ""
                      }`}
                  />
                </button>
                {mobileInfraOpen && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pl-2 py-2 border-l border-dashed border-[#333] my-1">
                    {INFRASTRUCTURE.map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        onClick={handleItemClick}
                        className="py-1.5 px-2 text-xs text-[#a0a095] hover:text-[#75bf00] hover:bg-[#1a1a1a] rounded-xs flex items-center justify-between"
                      >
                        <span>{item.title}</span>
                        <ArrowUpRight size={12} className="text-[#555]" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Resources Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileResourcesOpen(!mobileResourcesOpen)}
                  className="w-full flex items-center justify-between py-2 text-[#C8C7BA] hover:text-[#F0EFE2] font-semibold cursor-pointer"
                >
                  <span>Resources</span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${mobileResourcesOpen ? "rotate-180 text-[#75bf00]" : ""
                      }`}
                  />
                </button>
                {mobileResourcesOpen && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pl-2 py-2 border-l border-dashed border-[#333] my-1">
                    <Link
                      href="/research/probe-1"
                      onClick={handleItemClick}
                      className="py-1.5 px-2 text-xs text-[#a0a095] hover:text-[#75bf00] hover:bg-[#1a1a1a] rounded-xs flex items-center justify-between"
                    >
                      <span>PROBE-1 Paper</span>
                      <ArrowUpRight size={12} className="text-[#555]" />
                    </Link>
                    <Link
                      href="/capabilities"
                      onClick={handleItemClick}
                      className="py-1.5 px-2 text-xs text-[#a0a095] hover:text-[#75bf00] hover:bg-[#1a1a1a] rounded-xs flex items-center justify-between"
                    >
                      <span>Capabilities</span>
                      <ArrowUpRight size={12} className="text-[#555]" />
                    </Link>
                    <a
                      href="https://github.com/Sunilkumarchavhan9/horos-probe-1"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleItemClick}
                      className="py-1.5 px-2 text-xs text-[#a0a095] hover:text-[#75bf00] hover:bg-[#1a1a1a] rounded-xs flex items-center justify-between"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight size={12} className="text-[#555]" />
                    </a>
                    <Link
                      href="/playground"
                      onClick={handleItemClick}
                      className="py-1.5 px-2 text-xs text-[#a0a095] hover:text-[#75bf00] hover:bg-[#1a1a1a] rounded-xs flex items-center justify-between"
                    >
                      <span>Playground</span>
                      <ArrowUpRight size={12} className="text-[#555]" />
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="/research"
                onClick={handleItemClick}
                className="py-1.5 text-[#C8C7BA] hover:text-[#F0EFE2]"
              >
                Research
              </Link>
              <Link
                href="/research#safety"
                onClick={handleItemClick}
                className="py-1.5 text-[#C8C7BA] hover:text-[#F0EFE2]"
              >
                Safety
              </Link>
              <Link
                href="/horos"
                onClick={handleItemClick}
                className="py-1.5 text-[#C8C7BA] hover:text-[#F0EFE2] flex items-center justify-between"
              >
                <span>HOROS</span>
                <span className="bg-[#C3C2B6] text-black text-[9px] font-medium px-1.5 py-0.2 rounded-xs">
                  LAB
                </span>
              </Link>
              <Link
                href="#contact"
                onClick={handleItemClick}
                className="py-1.5 text-[#C8C7BA] hover:text-[#F0EFE2]"
              >
                Contact
              </Link>

              <div className="pt-3 border-t border-[#222] flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    handleItemClick();
                    handleSignUpClick();
                  }}
                  className="flex-1 py-2 text-center bg-[#1e1e1e] border border-[#333] text-[#F0EFE2] rounded-none font-semibold cursor-pointer flex items-center justify-center"
                >
                  Early Access
                </button>
                <a
                  href="https://cal.com/vegito"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleItemClick}
                  className="flex-1 py-2 text-center bg-[#75bf00] hover:bg-[#86dc00] text-black font-extrabold rounded-none cursor-pointer flex items-center justify-center"
                >
                  Partner
                </a>
              </div>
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
    </>
  );
}
