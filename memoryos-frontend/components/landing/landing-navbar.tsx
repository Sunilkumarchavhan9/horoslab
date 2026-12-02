"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight, ArrowUpRight, Menu, X, Box, Calculator, BookOpen, Clock, Rocket, Newspaper } from "lucide-react";
import HorosLogo from "@/components/horos/primitives/horos-logo";
import { AuthModal } from "@/components/horos/modals/auth-modal";
import { SignUpModal } from "@/components/auth/sign-up-modal";
import {
  QwenLogo,
  DeepSeekLogo,
  MetaLogo,
  MistralLogo,
  NvidiaLogo,
  MicrosoftLogo,
  OneXLogo,
  HuggingFaceLogo,
  OpenAILogo,
  AnthropicLogo,
  GoogleLogo,
  TeslaLogo,
  BAAILogo,
  FluxLogo,
  DiffusersLogo,
} from "@/components/horos/primitives/brand-icons";

interface LandingNavbarProps {
  onOpenDashboard?: () => void;
  onOpenSignIn?: () => void;
  onOpenSignUp?: () => void;
  onOpenFoundingCohort?: () => void;
  dark?: boolean;
}

const USE_CASES = [
  {
    title: "Spatial Intelligence",
    desc: "3D scene understanding, geometry, and persistent world representations.",
    icons: [NvidiaLogo, GoogleLogo, MetaLogo],
    href: "/use-cases/world-models",
  },
  {
    title: "Humanoid Robotics",
    desc: "Task execution, contact dynamics, and physical interaction.",
    icons: [NvidiaLogo, GoogleLogo],
    href: "/use-cases/robotics",
  },
  {
    title: "Physical Prediction",
    desc: "Predict physical dynamics and future states under actions.",
    icons: [NvidiaLogo, QwenLogo, MetaLogo],
    href: "/use-cases/physical-ai",
  },
  {
    title: "Aerospace Engineering",
    desc: "Aerodynamic field prediction and physics-constrained modelling.",
    icons: [QwenLogo, MetaLogo, NvidiaLogo],
    href: "/use-cases/engineering-intelligence",
  },
  {
    title: "Scientific ML",
    desc: "Machine learning for spatial and physical systems.",
    icons: [DeepSeekLogo, QwenLogo, NvidiaLogo],
    href: "/use-cases/scientific-ai",
  },
  {
    title: "Research Infrastructure",
    desc: "Data, experiments, reproducibility, evaluation, and compute.",
    icons: [DeepSeekLogo, QwenLogo, MistralLogo],
    href: "/use-cases/research-ai",
  },
];

const RESOURCES = [
  {
    title: "Research programmes",
    desc: "Explore MANIFOLD, IMPULSE, PROBE-1, and AEROPROBE-1.",
    icon: <Newspaper size={16} className="text-[#888] group-hover:text-[#F0EFE2] transition-colors" />,
    href: "/research",
  },
  {
    title: "Evidence and benchmarks",
    desc: "Research papers, experiment protocols, and evaluation artifacts.",
    icon: <Calculator size={16} className="text-[#888] group-hover:text-[#F0EFE2] transition-colors" />,
    href: "/research#evidence",
  },
  {
    title: "Shared infrastructure",
    desc: "Data, model development, evaluation, and compute systems.",
    icon: <Box size={16} className="text-[#888] group-hover:text-[#F0EFE2] transition-colors" />,
    href: "/#infrastructure",
  },
  {
    title: "Documentation",
    desc: "Technical guides and developer interfaces.",
    icon: <BookOpen size={16} className="text-[#888] group-hover:text-[#F0EFE2] transition-colors" />,
    href: "/docs",
  },
  {
    title: "Capabilities",
    desc: "Inspect supported runtimes and infrastructure interfaces.",
    icon: <Clock size={16} className="text-[#888] group-hover:text-[#F0EFE2] transition-colors" />,
    href: "/capabilities",
  },
  {
    title: "HOROS on GitHub",
    desc: "Browse research dossiers, experiments, and code.",
    icon: <Rocket size={16} className="text-[#888] group-hover:text-[#F0EFE2] transition-colors" />,
    href: "https://github.com/Sunilkumarchavhan9/horoslab",
  },
];

export function LandingNavbar({
  onOpenDashboard,
  onOpenSignIn,
  onOpenSignUp,
  onOpenFoundingCohort,
  dark = true,
}: LandingNavbarProps) {
  const [activeDropdown, setActiveDropdown] = useState<"use-cases" | "resources" | null>(null);
  const [isPinned, setIsPinned] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileUseCasesOpen, setMobileUseCasesOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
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

  const handleMouseEnter = (menu: "use-cases" | "resources") => {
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

  const handleTriggerClick = (e: React.MouseEvent, menu: "use-cases" | "resources") => {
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
    setMobileUseCasesOpen(false);
    setMobileResourcesOpen(false);
  };

  return (
    <>
      {/* Top Pre-launch Announcement Banner */}
      <div
        className={`fixed top-0 left-0 right-0 z-[101] bg-[#151515] border-b border-dashed border-[#333333] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isScrolled
            ? "-translate-y-full opacity-0 pointer-events-none"
            : "translate-y-0 opacity-100"
        }`}
      >
        <div className="h-[34px] px-4 flex items-center justify-center">
          <Link
            href="/research"
            onClick={(e) => {
              if (onOpenFoundingCohort) {
                e.preventDefault();
                onOpenFoundingCohort();
              }
            }}
            className="group inline-flex items-center gap-1.5 text-xs text-[#b8b7a9] hover:text-[#F0EFE2] transition-colors cursor-pointer"
          >
            <span className="font-normal">Research collaborations in robotics and aerospace.</span>
            <span className="text-[#76b900] font-medium inline-flex items-center gap-1 group-hover:underline ml-1">
              Explore programmes
              <ArrowRight
                size={12}
                strokeWidth={2.5}
                className="text-[#76b900] transition-transform group-hover:translate-x-0.5 shrink-0"
              />
            </span>
          </Link>
        </div>
      </div>

      <header
        ref={navbarRef}
        className={`fixed left-0 right-0 z-[100] font-sans antialiased tracking-tight text-sm text-[#F0EFE2] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isScrolled
            ? "top-4 mx-auto w-[96%] max-w-[1600px] border border-dashed border-[#555] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.8)] bg-[#151515]/95 backdrop-blur-xl"
            : "top-[34px] w-full border-b border-dashed border-[#333333] bg-[#151515]/90 backdrop-blur-md"
        }`}
      >
        <style
          dangerouslySetInnerHTML={{
            __html: `
        @keyframes marquee-nav {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `,
          }}
        />

        {/* Keep the navigation backdrop neutral; remove unqualified throughput figures. */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none border-b border-dashed border-[#282828]" />

        <div className="w-full flex justify-center h-14 relative z-10 pointer-events-none">
          <div className="flex items-center justify-between w-[94%] md:w-[84%] lg:w-[80%] xl:w-[72%] 2xl:w-[64%] 2xl:max-w-7xl mx-auto bg-[#151515] shadow-[0_0_20px_10px_rgba(21,21,21,1)] border-x border-dashed border-[#333333] pointer-events-auto px-3 sm:px-4 lg:px-6">
            {/* Left: Official Vector Brand Logo */}
            <div className="flex items-center shrink-0 h-14 mr-2 lg:mr-3 xl:mr-5">
              <Link href="/" className="flex items-center group shrink-0 whitespace-nowrap">
                <HorosLogo variant="wordmark" size="xl" className="text-[#F0EFE2]" />
              </Link>
            </div>

            {/* Center: Navigation Links (Desktop & Laptop) */}
            <nav className="hidden lg:flex items-center gap-2.5 lg:gap-3.5 xl:gap-4.5 text-[#F0EFE2] font-medium whitespace-nowrap text-xs xl:text-[13px]">
              {/* Use cases dropdown (Hover + Click) */}
              <div
                className="relative py-2"
                onMouseEnter={() => handleMouseEnter("use-cases")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  onClick={(e) => handleTriggerClick(e, "use-cases")}
                  aria-expanded={activeDropdown === "use-cases"}
                  className={`flex items-center gap-1 transition-colors cursor-pointer py-1 whitespace-nowrap ${
                    activeDropdown === "use-cases"
                      ? "text-[#75bf00]"
                      : "text-[#F0EFE2] hover:text-[#75bf00]"
                  }`}
                >
                  <span>Use cases</span>
                  <ChevronDown
                    size={11}
                    className={`transition-transform duration-200 ${
                      activeDropdown === "use-cases"
                        ? "rotate-180 text-[#75bf00]"
                        : "text-[#888]"
                    }`}
                  />
                </button>

                {activeDropdown === "use-cases" && (
                  <div
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-2 z-50 pointer-events-auto"
                    onMouseEnter={() => handleMouseEnter("use-cases")}
                    onMouseLeave={handleMouseLeave}
                  >
                    {/* Invisible hover bridge to eliminate gap */}
                    <div className="absolute -top-3 left-0 right-0 h-4 bg-transparent" />

                    <div className="w-[min(720px,94vw)] border border-dashed border-[#333] bg-[#151515] shadow-2xl text-left font-sans grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 whitespace-normal">
                      {USE_CASES.map((uc, i) => (
                        <Link
                          key={uc.title}
                          href={uc.href}
                          onClick={handleItemClick}
                          className={`relative min-h-[140px] p-5 hover:bg-[#1a1a1a] cursor-pointer transition-colors group flex flex-col gap-3 ${
                            i % 3 !== 2 ? "md:border-r border-dashed border-[#333]" : ""
                          } ${i < 12 ? "border-b border-dashed border-[#333]" : ""}`}
                        >
                          <div className="flex items-center w-fit border border-dashed border-[#333] p-[3px] gap-[3px] rounded-sm group-hover:border-[#555] transition-colors relative z-10">
                            {uc.icons.map((Icon, idx) => (
                              <div
                                key={idx}
                                className="flex items-center justify-center border border-dashed border-[#333] bg-[#0a0a0a] p-[5px] rounded-sm group-hover:border-[#555] transition-colors text-[#C8C7BA]"
                              >
                                <Icon size={14} />
                              </div>
                            ))}
                          </div>
                          <div className="absolute top-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity">
                            <ArrowUpRight size={16} className="text-[#75bf00]" />
                          </div>
                          <div className="flex flex-col gap-1 mt-auto relative z-10">
                            <div className="font-medium text-[14px] text-[#F0EFE2] tracking-tight w-fit px-1 -ml-1 group-hover:bg-[#75bf00] group-hover:text-black transition-colors">
                              {uc.title}
                            </div>
                            <div className="text-[12px] text-[#C8C7BA] group-hover:text-[#e5e5e5] transition-colors leading-snug pr-2">
                              {uc.desc}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/pricing"
                className="transition-colors hover:text-[#75bf00] whitespace-nowrap"
              >
                Pricing
              </Link>

              <Link
                href="/research"
                className="transition-colors hover:text-[#75bf00] whitespace-nowrap"
              >
                Research
              </Link>

              {/* Resources dropdown (Hover + Click) */}
              <div
                className="relative py-2"
                onMouseEnter={() => handleMouseEnter("resources")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  onClick={(e) => handleTriggerClick(e, "resources")}
                  aria-expanded={activeDropdown === "resources"}
                  className={`flex items-center gap-1 transition-colors cursor-pointer py-1 whitespace-nowrap ${
                    activeDropdown === "resources"
                      ? "text-[#75bf00]"
                      : "text-[#F0EFE2] hover:text-[#75bf00]"
                  }`}
                >
                  <span>Resources</span>
                  <ChevronDown
                    size={11}
                    className={`transition-transform duration-200 ${
                      activeDropdown === "resources"
                        ? "rotate-180 text-[#75bf00]"
                        : "text-[#888]"
                    }`}
                  />
                </button>

                {activeDropdown === "resources" && (
                  <div
                    className="absolute left-1/2 -translate-x-1/2 xl:left-0 xl:translate-x-0 top-full pt-2 xl:-ml-48 z-50 pointer-events-auto"
                    onMouseEnter={() => handleMouseEnter("resources")}
                    onMouseLeave={handleMouseLeave}
                  >
                    {/* Invisible hover bridge to eliminate gap */}
                    <div className="absolute -top-3 left-0 right-0 h-4 bg-transparent" />

                    <div className="w-[min(720px,94vw)] border border-dashed border-[#333] bg-[#151515] shadow-2xl text-left font-sans grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 whitespace-normal">
                      {RESOURCES.map((res, i) => (
                        <Link
                          key={res.title}
                          href={res.href}
                          onClick={handleItemClick}
                          className={`relative min-h-[140px] p-5 hover:bg-[#1a1a1a] cursor-pointer transition-colors group flex flex-col gap-3 ${
                            i % 3 !== 2 ? "md:border-r border-dashed border-[#333]" : ""
                          } ${i < 3 ? "border-b border-dashed border-[#333]" : ""}`}
                        >
                          <div className="flex items-center justify-center w-8 h-8 border border-dashed border-[#333] bg-[#0a0a0a] rounded-sm group-hover:border-[#555] transition-colors">
                            {res.icon}
                          </div>
                          <div className="absolute top-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity">
                            <ArrowUpRight size={16} className="text-[#75bf00]" />
                          </div>
                          <div className="flex flex-col gap-1 mt-auto relative z-10">
                            <div className="font-medium text-[14px] text-[#F0EFE2] tracking-tight w-fit px-1 -ml-1 group-hover:bg-[#75bf00] group-hover:text-black transition-colors">
                              {res.title}
                            </div>
                            <div className="text-[12px] text-[#C8C7BA] group-hover:text-[#e5e5e5] transition-colors leading-snug pr-2">
                              {res.desc}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/horos"
                className="transition-colors hover:text-[#75bf00] whitespace-nowrap flex items-center gap-1.5"
              >
                HOROS
                <span className="bg-[#C3C2B6] text-black text-[9px] font-medium px-1.5 py-0.2 rounded-xs tracking-tight whitespace-nowrap">
                  NEW
                </span>
              </Link>

              <Link
                href="#contact"
                className="transition-colors hover:text-[#75bf00] whitespace-nowrap mr-1 xl:mr-2"
              >
                Contact
              </Link>
            </nav>

            {/* Right Actions: Sign in & Get started (Desktop & Mobile) */}
            <div className="flex items-center gap-2.5 shrink-0 whitespace-nowrap h-14 pl-1 ml-1.5 xl:ml-3">
              <button
                type="button"
                onClick={handleSignUpClick}
                className="hidden sm:flex items-center justify-center gap-1 border border-[#2a2a2a] bg-[#161616] hover:border-[#444] text-[#cccccc] hover:text-[#F0EFE2] px-5 sm:px-6 py-1.5 min-h-[32px] min-w-[88px] rounded-none transition-colors cursor-pointer text-xs font-semibold whitespace-nowrap"
              >
                <span>Lab access</span>
              </button>

              <a
                href="https://cal.com/vegito"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1 bg-[#75bf00] hover:bg-[#86dc00] text-black font-semibold px-5 sm:px-6 py-1.5 min-h-[32px] min-w-[80px] rounded-none transition-all cursor-pointer text-xs whitespace-nowrap shadow-sm"
              >
                <span>Research call</span>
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
              {/* Mobile Use cases Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileUseCasesOpen(!mobileUseCasesOpen)}
                  className="w-full flex items-center justify-between py-2 text-[#C8C7BA] hover:text-[#F0EFE2] font-semibold cursor-pointer"
                >
                  <span>Use cases</span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${
                      mobileUseCasesOpen ? "rotate-180 text-[#75bf00]" : ""
                    }`}
                  />
                </button>
                {mobileUseCasesOpen && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pl-2 py-2 border-l border-dashed border-[#333] my-1">
                    {USE_CASES.map((uc) => (
                      <Link
                        key={uc.title}
                        href={uc.href}
                        onClick={handleItemClick}
                        className="py-1.5 px-2 text-xs text-[#a0a095] hover:text-[#75bf00] hover:bg-[#1a1a1a] rounded-xs flex items-center justify-between"
                      >
                        <span>{uc.title}</span>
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
                    className={`transition-transform duration-200 ${
                      mobileResourcesOpen ? "rotate-180 text-[#75bf00]" : ""
                    }`}
                  />
                </button>
                {mobileResourcesOpen && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pl-2 py-2 border-l border-dashed border-[#333] my-1">
                    {RESOURCES.map((res) => (
                      <Link
                        key={res.title}
                        href={res.href}
                        onClick={handleItemClick}
                        className="py-1.5 px-2 text-xs text-[#a0a095] hover:text-[#75bf00] hover:bg-[#1a1a1a] rounded-xs flex items-center justify-between"
                      >
                        <span>{res.title}</span>
                        <ArrowUpRight size={12} className="text-[#555]" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/pricing"
                onClick={handleItemClick}
                className="py-1.5 text-[#C8C7BA] hover:text-[#F0EFE2]"
              >
                Pricing
              </Link>
              <Link
                href="/horos"
                onClick={handleItemClick}
                className="py-1.5 text-[#C8C7BA] hover:text-[#F0EFE2] flex items-center justify-between"
              >
                <span>HOROS</span>
                <span className="bg-[#C3C2B6] text-black text-[9px] font-medium px-1.5 py-0.2 rounded-xs">
                  NEW
                </span>
              </Link>
              <Link
                href="/research"
                onClick={handleItemClick}
                className="py-1.5 text-[#C8C7BA] hover:text-[#F0EFE2]"
              >
                Research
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
                  Sign up
                </button>
                <a
                  href="https://cal.com/vegito"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleItemClick}
                  className="flex-1 py-2 text-center bg-[#75bf00] hover:bg-[#86dc00] text-black font-extrabold rounded-none cursor-pointer flex items-center justify-center"
                >
                  Demo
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
