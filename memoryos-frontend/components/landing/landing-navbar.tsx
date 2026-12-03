"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ChevronDown,
  ChevronRight,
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
    desc: "General-purpose skills, planning, and cross-embodiment robot control.",
    experiment: "IMPULSE-001",
    icon: Bot,
    href: "/research#impulse",
  },
  {
    title: "PROBE-1",
    tag: "Humanoid Physical Model",
    desc: "Action-conditioned dynamics, contact transitions, forces, and failure risk.",
    experiment: "PROBE-1-001",
    icon: Activity,
    href: "/research#probe-1",
  },
  {
    title: "AEROPROBE-1",
    tag: "Aerodynamics World Model",
    desc: "Neural operator flow-field prediction, lift/drag, and calibrated uncertainty.",
    experiment: "AEROPROBE-1-001",
    icon: Wind,
    href: "/research#aeroprobe-1",
  },
];

const INFRASTRUCTURE = [
  {
    title: "Intelligence Graph",
    desc: "Traceability across reality, models, datasets, experiments, and lineage.",
    icon: <GitBranch size={16} className="text-[#888] group-hover:text-[#F0EFE2] transition-colors" />,
    href: "/capabilities",
  },
  {
    title: "Simulation & RL",
    desc: "Synthetic reality, versioned task contracts, and Sim2Real gap analysis.",
    icon: <Box size={16} className="text-[#888] group-hover:text-[#F0EFE2] transition-colors" />,
    href: "/research#simulation",
  },
  {
    title: "Evaluation & Verifiers",
    desc: "Independent benchmarks, leakage detection, and model promotion gates.",
    icon: <ShieldCheck size={16} className="text-[#888] group-hover:text-[#F0EFE2] transition-colors" />,
    href: "/research#evaluation",
  },
  {
    title: "Inference Harness",
    desc: "Controlled runtime profiling, hardware co-design, and compute economics.",
    icon: <Cpu size={16} className="text-[#888] group-hover:text-[#F0EFE2] transition-colors" />,
    href: "/economics",
  },
  {
    title: "Research Roadmap",
    desc: "Phased milestones from reproducible baselines to external pilots.",
    icon: <Compass size={16} className="text-[#888] group-hover:text-[#F0EFE2] transition-colors" />,
    href: "/research#roadmap",
  },
  {
    title: "HOROS Architecture",
    desc: "Shared research engine and physical execution boundaries.",
    icon: <Layers size={16} className="text-[#888] group-hover:text-[#F0EFE2] transition-colors" />,
    href: "/horos",
  },
];

export function LandingNavbar({
  onOpenDashboard,
  onOpenSignIn,
  onOpenSignUp,
  onOpenFoundingCohort,
  dark = true,
}: LandingNavbarProps) {
  const [activeDropdown, setActiveDropdown] = useState<"models" | "infrastructure" | null>(null);
  const [isPinned, setIsPinned] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileModelsOpen, setMobileModelsOpen] = useState(false);
  const [mobileInfraOpen, setMobileInfraOpen] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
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

  const handleMouseEnter = (menu: "models" | "infrastructure") => {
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

  const handleTriggerClick = (e: React.MouseEvent, menu: "models" | "infrastructure") => {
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
  };

  return (
    <>
      {/* Top Research Announcement Banner */}
      {!bannerDismissed && (
        <div
          className={`fixed top-0 left-0 right-0 z-[101] bg-[#ffffff] text-[#111111] border-b border-[#e5e5e5] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isScrolled
              ? "-translate-y-full opacity-0 pointer-events-none"
              : "translate-y-0 opacity-100"
          }`}
        >
          <div className="relative h-[32px] px-10 flex items-center justify-center font-mono text-[11px] tracking-[0.08em] uppercase">
            <Link
              href="/research"
              className="group inline-flex items-center gap-1.5 text-[#111111] hover:text-black transition-colors cursor-pointer truncate"
            >
              <span>INTRODUCING HOROS WORLD MODELS.</span>
              <span className="font-semibold underline underline-offset-4 decoration-[#111111] group-hover:opacity-75">
                READ THE THESIS
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setBannerDismissed(true)}
              aria-label="Dismiss announcement"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#777] hover:text-[#111] transition-colors cursor-pointer"
            >
              <X size={13} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      )}

      <header
        ref={navbarRef}
        className={`fixed left-0 right-0 z-[100] font-mono antialiased text-[11px] tracking-[0.08em] text-[#e5e5e5] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isScrolled || bannerDismissed
            ? "top-0 w-full border-b border-[#222222] bg-[#000000]/95 backdrop-blur-xl"
            : "top-[32px] w-full border-b border-[#222222] bg-[#000000]/95 backdrop-blur-md"
        }`}
      >
        <div className="w-full flex justify-center h-[58px] relative z-10">
          <div className="flex items-center justify-between w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            {/* Left: Brand Logo + 3 Boxed Frontier Lab Modules */}
            <div className="flex items-center shrink-0">
              <Link href="/" className="flex items-center group shrink-0 whitespace-nowrap mr-5 lg:mr-6">
                <HorosLogo variant="wordmark" size="xl" className="text-white" />
              </Link>

              <div className="hidden lg:flex items-center border border-[#222222] bg-[#0a0a0a] divide-x divide-[#222222]">
                {/* Models Boxed Dropdown */}
                <div
                  className="relative"
                  onMouseEnter={() => handleMouseEnter("models")}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    type="button"
                    onClick={(e) => handleTriggerClick(e, "models")}
                    aria-expanded={activeDropdown === "models"}
                    className={`flex items-center justify-between gap-6 px-4 h-[38px] min-w-[136px] uppercase transition-colors cursor-pointer whitespace-nowrap ${
                      activeDropdown === "models"
                        ? "bg-[#141414] text-white"
                        : "text-[#d4d4d4] hover:bg-[#111111] hover:text-white"
                    }`}
                  >
                    <span>MODELS</span>
                    <ChevronDown
                      size={11}
                      className={`transition-transform duration-200 ${
                        activeDropdown === "models" ? "rotate-180 text-white" : "text-[#666]"
                      }`}
                    />
                  </button>

                  {activeDropdown === "models" && (
                    <div
                      className="absolute left-0 top-full pt-2 z-50 pointer-events-auto"
                      onMouseEnter={() => handleMouseEnter("models")}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className="absolute -top-3 left-0 right-0 h-4 bg-transparent" />

                      <div className="w-[min(640px,94vw)] border border-[#262626] bg-[#0a0a0a] shadow-2xl text-left font-sans tracking-normal normal-case grid grid-cols-1 sm:grid-cols-2 whitespace-normal">
                        {MODELS.map((model, i) => {
                          const Icon = model.icon;
                          return (
                            <Link
                              key={model.title}
                              href={model.href}
                              onClick={handleItemClick}
                              className={`relative min-h-[140px] p-5 hover:bg-[#141414] cursor-pointer transition-colors group flex flex-col gap-3 ${
                                i % 2 === 0 ? "sm:border-r border-[#222]" : ""
                              } ${i < 2 ? "border-b border-[#222]" : ""}`}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <div className="flex items-center justify-center border border-[#2a2a2a] bg-[#000] p-1.5 text-[#C8C7BA] group-hover:border-[#444] transition-colors">
                                    <Icon size={14} />
                                  </div>
                                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#777]">
                                    {model.experiment}
                                  </span>
                                </div>
                                <ArrowUpRight
                                  size={15}
                                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity"
                                />
                              </div>
                              <div className="flex flex-col gap-1 mt-auto relative z-10">
                                <div className="flex items-center gap-2">
                                  <div className="font-mono font-semibold text-[13px] text-white tracking-tight">
                                    {model.title}
                                  </div>
                                  <span className="text-[11px] text-[#888] font-medium">
                                    {model.tag}
                                  </span>
                                </div>
                                <div className="text-[12px] text-[#999] group-hover:text-[#ccc] transition-colors leading-snug pr-2">
                                  {model.desc}
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Infrastructure Boxed Dropdown */}
                <div
                  className="relative"
                  onMouseEnter={() => handleMouseEnter("infrastructure")}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    type="button"
                    onClick={(e) => handleTriggerClick(e, "infrastructure")}
                    aria-expanded={activeDropdown === "infrastructure"}
                    className={`flex items-center justify-between gap-6 px-4 h-[38px] min-w-[164px] uppercase transition-colors cursor-pointer whitespace-nowrap ${
                      activeDropdown === "infrastructure"
                        ? "bg-[#141414] text-white"
                        : "text-[#d4d4d4] hover:bg-[#111111] hover:text-white"
                    }`}
                  >
                    <span>INFRASTRUCTURE</span>
                    <ChevronDown
                      size={11}
                      className={`transition-transform duration-200 ${
                        activeDropdown === "infrastructure"
                          ? "rotate-180 text-white"
                          : "text-[#666]"
                      }`}
                    />
                  </button>

                  {activeDropdown === "infrastructure" && (
                    <div
                      className="absolute left-0 top-full pt-2 z-50 pointer-events-auto"
                      onMouseEnter={() => handleMouseEnter("infrastructure")}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className="absolute -top-3 left-0 right-0 h-4 bg-transparent" />

                      <div className="w-[min(720px,94vw)] border border-[#262626] bg-[#0a0a0a] shadow-2xl text-left font-sans tracking-normal normal-case grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 whitespace-normal">
                        {INFRASTRUCTURE.map((item, i) => (
                          <Link
                            key={item.title}
                            href={item.href}
                            onClick={handleItemClick}
                            className={`relative min-h-[136px] p-5 hover:bg-[#141414] cursor-pointer transition-colors group flex flex-col gap-3 ${
                              i % 3 !== 2 ? "md:border-r border-[#222]" : ""
                            } ${i < 3 ? "border-b border-[#222]" : ""}`}
                          >
                            <div className="flex items-center justify-center w-8 h-8 border border-[#2a2a2a] bg-[#000] group-hover:border-[#444] transition-colors">
                              {item.icon}
                            </div>
                            <div className="absolute top-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity">
                              <ArrowUpRight size={15} className="text-white" />
                            </div>
                            <div className="flex flex-col gap-1 mt-auto relative z-10">
                              <div className="font-mono font-medium text-[13px] text-white tracking-tight">
                                {item.title}
                              </div>
                              <div className="text-[12px] text-[#999] group-hover:text-[#ccc] transition-colors leading-snug pr-2">
                                {item.desc}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Safety Boxed Link */}
                <Link
                  href="/research#safety"
                  className="flex items-center justify-between gap-6 px-4 h-[38px] min-w-[120px] uppercase text-[#d4d4d4] hover:bg-[#111111] hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>SAFETY</span>
                </Link>
              </div>
            </div>

            {/* Right: Inline Links & Sharp Action Buttons (No Theme Toggle) */}
            <div className="flex items-center gap-5 lg:gap-6 shrink-0 whitespace-nowrap">
              <nav className="hidden lg:flex items-center gap-5 xl:gap-6 uppercase text-[#d4d4d4]">
                <Link
                  href="/research"
                  className="transition-colors hover:text-white whitespace-nowrap"
                >
                  RESEARCH
                </Link>

                <Link
                  href="/horos"
                  className="transition-colors hover:text-white whitespace-nowrap flex items-center gap-1.5"
                >
                  <span>HOROS</span>
                  <span className="border border-[#333] bg-[#141414] text-[#ccc] text-[9px] font-medium px-1.5 py-0.5 leading-none tracking-[0.06em]">
                    LAB
                  </span>
                </Link>

                <Link
                  href="#contact"
                  className="transition-colors hover:text-white whitespace-nowrap"
                >
                  CONTACT
                </Link>
              </nav>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleSignUpClick}
                  className="hidden sm:flex items-center justify-center border border-[#333333] bg-[#0a0a0a] hover:border-[#555555] hover:bg-[#141414] text-white px-4 h-[34px] rounded-none transition-colors cursor-pointer text-[11px] font-mono uppercase tracking-[0.08em] whitespace-nowrap"
                >
                  <span>EARLY ACCESS</span>
                </button>

                <a
                  href="https://cal.com/vegito"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1 bg-white hover:bg-[#e5e5e5] text-black font-semibold px-4 h-[34px] rounded-none transition-colors cursor-pointer text-[11px] font-mono uppercase tracking-[0.08em] whitespace-nowrap"
                >
                  <span>PARTNER</span>
                  <ChevronRight size={12} strokeWidth={2.5} />
                </a>

                {/* Mobile Hamburger Menu Button */}
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="lg:hidden p-1.5 text-[#aaa] hover:text-white bg-[#0a0a0a] border border-[#2a2a2a] rounded-none cursor-pointer ml-1"
                  aria-label="Toggle navigation menu"
                >
                  {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-b border-[#222222] bg-[#050505] px-4 py-4 space-y-3 font-mono tracking-[0.06em] text-xs uppercase max-h-[80vh] overflow-y-auto">
            <div className="flex flex-col space-y-2.5">
              {/* Mobile Models Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileModelsOpen(!mobileModelsOpen)}
                  className="w-full flex items-center justify-between py-2 text-[#d4d4d4] hover:text-white font-medium cursor-pointer"
                >
                  <span>MODELS</span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${
                      mobileModelsOpen ? "rotate-180 text-white" : "text-[#666]"
                    }`}
                  />
                </button>
                {mobileModelsOpen && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pl-2 py-2 border-l border-[#222] my-1 normal-case tracking-normal font-sans">
                    {MODELS.map((model) => (
                      <Link
                        key={model.title}
                        href={model.href}
                        onClick={handleItemClick}
                        className="py-1.5 px-2 text-xs text-[#a0a0a0] hover:text-white hover:bg-[#111] flex items-center justify-between"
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
                  className="w-full flex items-center justify-between py-2 text-[#d4d4d4] hover:text-white font-medium cursor-pointer"
                >
                  <span>INFRASTRUCTURE</span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${
                      mobileInfraOpen ? "rotate-180 text-white" : "text-[#666]"
                    }`}
                  />
                </button>
                {mobileInfraOpen && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pl-2 py-2 border-l border-[#222] my-1 normal-case tracking-normal font-sans">
                    {INFRASTRUCTURE.map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        onClick={handleItemClick}
                        className="py-1.5 px-2 text-xs text-[#a0a0a0] hover:text-white hover:bg-[#111] flex items-center justify-between"
                      >
                        <span>{item.title}</span>
                        <ArrowUpRight size={12} className="text-[#555]" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/research#safety"
                onClick={handleItemClick}
                className="py-1.5 text-[#d4d4d4] hover:text-white"
              >
                SAFETY
              </Link>
              <Link
                href="/research"
                onClick={handleItemClick}
                className="py-1.5 text-[#d4d4d4] hover:text-white"
              >
                RESEARCH
              </Link>
              <Link
                href="/horos"
                onClick={handleItemClick}
                className="py-1.5 text-[#d4d4d4] hover:text-white flex items-center justify-between"
              >
                <span>HOROS</span>
                <span className="border border-[#333] bg-[#141414] text-[#ccc] text-[9px] font-medium px-1.5 py-0.5 leading-none">
                  LAB
                </span>
              </Link>
              <Link
                href="#contact"
                onClick={handleItemClick}
                className="py-1.5 text-[#d4d4d4] hover:text-white"
              >
                CONTACT
              </Link>

              <div className="pt-3 border-t border-[#222] flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    handleItemClick();
                    handleSignUpClick();
                  }}
                  className="flex-1 py-2.5 text-center bg-[#0a0a0a] border border-[#333] text-white rounded-none font-semibold cursor-pointer flex items-center justify-center"
                >
                  EARLY ACCESS
                </button>
                <a
                  href="https://cal.com/vegito"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleItemClick}
                  className="flex-1 py-2.5 text-center bg-white hover:bg-[#e5e5e5] text-black font-semibold rounded-none cursor-pointer flex items-center justify-center gap-1"
                >
                  <span>PARTNER</span>
                  <ChevronRight size={12} strokeWidth={2.5} />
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
