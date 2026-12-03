"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { LandingNavbar } from "@/components/landing/landing-navbar";
import { SectionDivider } from "@/components/landing/section-divider";
import { LandingHero } from "@/components/landing/landing-hero";
import { LabThesisSection } from "@/components/landing/lab-thesis-section";
import { ResultInspectionSection } from "@/components/landing/result-inspection-section";
import { ManifoldShowcaseSection } from "@/components/landing/manifold-showcase-section";
import { FeatureShowcase } from "@/components/landing/feature-showcase";
import { ModelApisSection } from "@/components/landing/model-apis-section";
import { HardwareDeploymentSection } from "@/components/landing/hardware-deployment-section";
import { DeploymentOptionsSection } from "@/components/landing/deployment-options-section";
import { SupportedStackSection } from "@/components/landing/supported-stack-section";
import { FaqSection } from "@/components/landing/faq-section";
import { FooterCtaSection } from "@/components/landing/footer-cta-section";
import { AuthModal } from "@/components/horos/modals/auth-modal";
import { SignUpModal } from "@/components/auth/sign-up-modal";
import { TokenPromptInput } from "@/components/horos/primitives/token-prompt-input";
import { PixelFilter } from "@/components/horos/primitives/pixel-filter";
import { X } from "lucide-react";
import gsap from "gsap";

export default function Home() {
  const router = useRouter();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<"sign-in" | "sign-up">(
    "sign-in",
  );
  const [signUpModalOpen, setSignUpModalOpen] = useState(false);
  const [initialConfirmed, setInitialConfirmed] = useState(false);
  const [initialEmail, setInitialEmail] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("signed_up") === "true") {
        setInitialConfirmed(true);
        setInitialEmail(params.get("email") || "");
        setSignUpModalOpen(true);
      }
    }
  }, []);
  const [showFloatingComposer, setShowFloatingComposer] = useState(false);
  const prevShowFloatingComposer = useRef(false);
  const [isFloatingComposerDismissed, setIsFloatingComposerDismissed] =
    useState(false);
  const composerWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (composerWrapperRef.current) {
      gsap.set(composerWrapperRef.current, { xPercent: -50, x: 0 });
    }

    let animationFrameId: number;

    const handleScrollAndResize = () => {
      // Reset dismissal if scrolled back to hero
      if (window.scrollY < 300) {
        setIsFloatingComposerDismissed(false);
      }

      const shouldShow = window.scrollY > window.innerHeight * 0.8;
      setShowFloatingComposer(shouldShow);

      const composerElement = composerWrapperRef.current;

      if (composerElement) {
        if (isFloatingComposerDismissed) {
          gsap.to(composerElement, {
            opacity: 0,
            pointerEvents: "none",
            duration: 0.2,
            overwrite: "auto",
          });
          return;
        }

        const showcase = document.getElementById("feature-showcase-section");

        if (showcase) {
          const showcaseRect = showcase.getBoundingClientRect();
          const showcaseBottomInDoc = window.scrollY + showcaseRect.bottom;
          const composerHeight = composerElement.offsetHeight || 72;
          const bottomMargin = 24; // 1.5rem (bottom-6)
          const dockTop = showcaseBottomInDoc - composerHeight - bottomMargin;

          // When reaching or passing the end of FeatureShowcase, lock the composer at the bottom of the section
          if (showcaseRect.bottom <= window.innerHeight) {
            // Once scrolled completely past FeatureShowcase (into ModelApisSection and below), hide it
            const isPastShowcase = showcaseRect.bottom <= 0;

            gsap.to(composerElement, {
              position: "absolute",
              xPercent: -50,
              x: 0,
              y: 0,
              left: "50%",
              top: dockTop,
              bottom: "auto",
              width: "100%",
              maxWidth: "56rem",
              opacity: isPastShowcase ? 0 : 1,
              pointerEvents: isPastShowcase ? "none" : "auto",
              duration: 0.25,
              ease: "power2.out",
              overwrite: "auto",
            });
            return;
          }
        }

        // Default floating behavior (bottom center) before reaching end of FeatureShowcase
        gsap.to(composerElement, {
          position: "fixed",
          xPercent: -50,
          x: 0,
          y: 0,
          left: "50%",
          top: "auto",
          bottom: "1.5rem", // 24px (bottom-6)
          width: "100%",
          maxWidth: "56rem", // max-w-4xl
          opacity: 1,
          pointerEvents: "auto",
          duration: 0.25,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(handleScrollAndResize);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll(); // initial layout

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isFloatingComposerDismissed]);

  // Magical Pixel Dissolve / Assemble Effect
  useEffect(() => {
    if (showFloatingComposer === prevShowFloatingComposer.current) return;
    prevShowFloatingComposer.current = showFloatingComposer;

    if (isFloatingComposerDismissed) return;

    const filterTarget = document.getElementById("shatter-displacement");
    const heroComposer = document.getElementById("hero-composer-wrapper");
    const globalComposerInner = document.getElementById(
      "global-composer-inner",
    );

    if (filterTarget && heroComposer && globalComposerInner) {
      // Temporarily apply the SVG filter to both elements during transition
      heroComposer.style.filter = "url(#pixelate-shatter)";
      globalComposerInner.style.filter = "url(#pixelate-shatter)";

      if (showFloatingComposer) {
        // Hero -> Global Transition (Scroll Down)
        gsap
          .timeline()
          .to(filterTarget, {
            attr: { scale: 120 },
            duration: 0.3,
            ease: "power2.in",
          })
          .add(() => {
            heroComposer.style.opacity = "0";
            globalComposerInner.style.opacity = "1";
            heroComposer.style.pointerEvents = "none";
            globalComposerInner.style.pointerEvents = "auto";
          })
          .to(filterTarget, {
            attr: { scale: 0 },
            duration: 0.3,
            ease: "power2.out",
          })
          .add(() => {
            heroComposer.style.filter = "none";
            globalComposerInner.style.filter = "none";
          });
      } else {
        // Global -> Hero Transition (Scroll Up)
        gsap
          .timeline()
          .to(filterTarget, {
            attr: { scale: 120 },
            duration: 0.3,
            ease: "power2.in",
          })
          .add(() => {
            globalComposerInner.style.opacity = "0";
            heroComposer.style.opacity = "1";
            globalComposerInner.style.pointerEvents = "none";
            heroComposer.style.pointerEvents = "auto";
          })
          .to(filterTarget, {
            attr: { scale: 0 },
            duration: 0.3,
            ease: "power2.out",
          })
          .add(() => {
            heroComposer.style.filter = "none";
            globalComposerInner.style.filter = "none";
          });
      }
    }
  }, [showFloatingComposer, isFloatingComposerDismissed]);

  return (
    <div className="relative min-h-screen bg-[#151515] text-[#F0EFE2] font-mono selection:bg-[#75bf00] selection:text-black">
      <PixelFilter />

      {/* Top Header Navbar */}
      <LandingNavbar
        onOpenDashboard={() => {
          setAuthModalMode("sign-in");
          setAuthModalOpen(true);
        }}
        onOpenSignIn={() => {
          setAuthModalMode("sign-in");
          setAuthModalOpen(true);
        }}
        onOpenSignUp={() => {
          setSignUpModalOpen(true);
        }}
        dark={true}
      />

      {/* Main Landing Sections */}
      <main>
        {/* 1. Hero Section */}
        <LandingHero
          onLaunchPrompt={(params) => {
            setAuthModalMode("sign-in");
            setAuthModalOpen(true);
          }}
          dark={true}
        />

        {/* 2. Lab Thesis & NVIDIA Inception Ecosystem Section */}
        <LabThesisSection />

        {/* 3. HOROS Models Aurora Banner */}
        <ResultInspectionSection
          onOpenSignIn={() => {
            setAuthModalMode("sign-in");
            setAuthModalOpen(true);
          }}
          dark={true}
        />

        {/* 4. MANIFOLD Spatial World Model Showcase */}
        <ManifoldShowcaseSection />

        
          <div className="w-full relative z-20"><SectionDivider position="top" /></div>
          {/* 3. Feature Showcase Sticky Scroll Section */}
        <FeatureShowcase
          onOpenSignIn={() => {
            setAuthModalMode("sign-in");
            setAuthModalOpen(true);
          }}
          dark={true}
        />

        
          <div className="w-full relative z-20"><SectionDivider position="top" /></div>
          {/* 4. Model APIs & Build Your Own Stack Section */}
        <ModelApisSection dark={true} />

        
          <div className="w-full relative z-20"><SectionDivider position="top" /></div>
          {/* 5. Hardware Deployment Section */}
        <HardwareDeploymentSection />

        
          <div className="w-full relative z-20"><SectionDivider position="top" /></div>
          {/* 6. Deployment Options Section */}
        <DeploymentOptionsSection />

        
          <div className="w-full relative z-20"><SectionDivider position="top" /></div>
          {/* 7. Supported Stack Section */}
        <SupportedStackSection />
        
        
          <div className="w-full relative z-20"><SectionDivider position="top" /></div>
          {/* 8. FAQ Section */}
        <FaqSection />

        {/* 9. Footer CTA & Footer */}
        <FooterCtaSection />
      </main>

      {/* Global Floating Composer that appears on scroll and docks using GSAP */}
      <div
        ref={composerWrapperRef}
        className="z-50 pointer-events-none"
        style={{
          position: "fixed",
          left: "50%",
          bottom: "1.5rem",
          width: "100%",
          maxWidth: "56rem",
        }}
      >
        <div
          id="global-composer-inner"
          className="w-full group pointer-events-none"
          style={{ opacity: 0 }}
        >
          <div className="relative rounded-[2px] w-full px-2 sm:px-4">
            <button
              onClick={() => setIsFloatingComposerDismissed(true)}
              className="absolute -top-3 -right-3 opacity-0 group-hover:opacity-100 w-6 h-6 bg-[#1a1a1a] border border-[#333333] rounded-full flex items-center justify-center text-[#C8C7BA] hover:text-[#F0EFE2] hover:bg-[#252525] transition-all z-10 shadow-lg"
            >
              <X size={12} />
            </button>
            <TokenPromptInput
              onSubmit={(prompt) => {
                setAuthModalMode("sign-in");
                setAuthModalOpen(true);
              }}
              dark={true}
              hideHeader={true}
              showSuggestions={false}
            />
          </div>
        </div>
      </div>

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authModalMode}
      />
      <SignUpModal
        isOpen={signUpModalOpen}
        onClose={() => {
          setSignUpModalOpen(false);
          setInitialConfirmed(false);
          setInitialEmail("");
        }}
        initialConfirmed={initialConfirmed}
        initialEmail={initialEmail}
      />
    </div>
  );
}

