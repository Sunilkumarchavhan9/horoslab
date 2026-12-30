"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SplitPixelButton } from "@/components/editorial/heatmap-primitives";

export function PartnerContactSection() {
  const [workEmail, setWorkEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [organization, setOrganization] = useState("");
  const [website, setWebsite] = useState("");
  const [details, setDetails] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!workEmail.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/partner-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          workEmail: workEmail.trim(),
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          organization: organization.trim(),
          website: website.trim(),
          details: details.trim(),
        }),
      });
      const data = await response.json();
      if (!response.ok || !data?.success) {
        throw new Error(data?.error || "Unable to send inquiry right now.");
      }
      setSubmitted(true);
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Unable to send inquiry right now.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="partner-with-horos"
      className="relative w-full bg-[#151515] text-[#FFFFFF] font-sans"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:pl-[152px]">
          <div className="lg:px-10 flex flex-col gap-20 py-16 lg:py-24">
            {/* 1. Data, Lineage & Physical Edge Guarantees */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <h2 className="group font-sans text-[22px] sm:text-[26px] leading-[1.3] font-normal text-[#888]">
                  <span className="text-[#FFFFFF] horos-heatmap-hover-text transition-colors duration-300 cursor-default">
                    Your data. Your models. Your physical edge.
                  </span>{" "}
                  Built for frontier research teams, robotics labs, and
                  aerospace organizations requiring strict provenance.
                </h2>
              </div>

              <div className="lg:col-span-6 lg:col-start-7 flex flex-col gap-8">
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-sans text-[14px] font-medium text-[#FFFFFF]">
                    Simulation and reality stay separated
                  </h3>
                  <p className="font-sans text-[12px] text-[#888] leading-relaxed">
                    Synthetic rollouts, CFD solver outputs, and physical sensor
                    measurements are strictly labeled by source and fidelity.
                  </p>
                </div>

                <div className="flex flex-col gap-1.5">
                  <h3 className="font-sans text-[14px] font-medium text-[#FFFFFF]">
                    Full lineage, audit, and admission gates
                  </h3>
                  <p className="font-sans text-[12px] text-[#888] leading-relaxed">
                    Role-based access control, immutable artifact digests, and
                    leakage-isolated verification before any model promotes.
                  </p>
                </div>

                <div className="flex flex-col gap-1.5">
                  <h3 className="font-sans text-[14px] font-medium text-[#FFFFFF]">
                    You own the intelligence and evidence
                  </h3>
                  <p className="font-sans text-[12px] text-[#888] leading-relaxed">
                    Deploy across cloud, on-prem, or isolated edge hardware.
                    Weights, datasets, and trajectories remain inside your
                    perimeter.
                  </p>
                </div>
              </div>
            </div>

            {/* 2. Partner / Real-Time Collaboration Form */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pt-4">
              <div className="lg:col-span-4 flex flex-col gap-2">
                <div className="group inline-flex items-center gap-2 font-sans text-[20px] sm:text-[22px] font-normal text-[#FFFFFF] cursor-default">
                  <span className="horos-heatmap-hover-text transition-colors duration-300">
                    Work with our team
                  </span>
                  <ArrowRight size={16} strokeWidth={2} />
                </div>
                <p className="font-sans text-[15px] leading-[1.45] text-[#888]">
                  Connect directly with our researchers and engineers on
                  real-time world models, robotics pilots, or aerodynamic
                  validation.
                </p>
              </div>

              <div className="lg:col-span-7 lg:col-start-6">
                {submitted ? (
                  <div className="bg-[#0b0b0b] p-6 flex flex-col gap-3">
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.06em] text-[#FFFFFF]">
                      <Check size={14} />
                      <span>Inquiry Received</span>
                    </div>
                    <p className="font-sans text-[13px] text-[#888] leading-relaxed">
                      Thank you{firstName ? `, ${firstName}` : ""}. Our
                      research team will follow up at{" "}
                      <span className="text-[#FFFFFF]">{workEmail}</span>.
                    </p>
                    <div>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setDetails("");
                        }}
                        className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#FFFFFF]/80 hover:text-[#FFFFFF] cursor-pointer"
                      >
                        Send another note
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
                      <div className="sm:col-span-8 flex flex-col gap-1.5">
                        <label
                          htmlFor="horos-work-email"
                          className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#71717a] dark:text-[#6f6f68]"
                        >
                          Work Email *
                        </label>
                        <input
                          id="horos-work-email"
                          type="email"
                          required
                          placeholder="researcher@lab.org"
                          value={workEmail}
                          onChange={(e) => setWorkEmail(e.target.value)}
                          className="h-10 w-full bg-[#fafafa] dark:bg-[#0b0b0b] border border-black/15 dark:border-white/15 focus:border-[#06b6d4] px-3 font-sans text-[13px] text-[#111111] dark:text-[#FFFFFF] placeholder:text-[#a1a1aa] dark:placeholder:text-[#4f4f4a] focus:outline-none transition-colors"
                        />
                      </div>

                      {/* Desktop Send button beside Work Email */}
                      <div className="hidden sm:flex sm:col-span-4 sm:justify-end">
                        <SplitPixelButton
                          type="submit"
                          disabled={isSubmitting}
                          label={isSubmitting ? "Sending..." : "Send"}
                          variant="chevron"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="horos-first-name"
                          className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#71717a] dark:text-[#6f6f68]"
                        >
                          First Name
                        </label>
                        <input
                          id="horos-first-name"
                          type="text"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          className="h-10 w-full bg-[#fafafa] dark:bg-[#0b0b0b] border border-black/15 dark:border-white/15 focus:border-[#06b6d4] px-3 font-sans text-[13px] text-[#111111] dark:text-[#FFFFFF] focus:outline-none transition-colors"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="horos-last-name"
                          className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#71717a] dark:text-[#6f6f68]"
                        >
                          Last Name
                        </label>
                        <input
                          id="horos-last-name"
                          type="text"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          className="h-10 w-full bg-[#fafafa] dark:bg-[#0b0b0b] border border-black/15 dark:border-white/15 focus:border-[#06b6d4] px-3 font-sans text-[13px] text-[#111111] dark:text-[#FFFFFF] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="horos-organization"
                          className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#71717a] dark:text-[#6f6f68]"
                        >
                          Lab or Organization
                        </label>
                        <input
                          id="horos-organization"
                          type="text"
                          value={organization}
                          onChange={(e) => setOrganization(e.target.value)}
                          className="h-10 w-full bg-[#fafafa] dark:bg-[#0b0b0b] border border-black/15 dark:border-white/15 focus:border-[#06b6d4] px-3 font-sans text-[13px] text-[#111111] dark:text-[#FFFFFF] focus:outline-none transition-colors"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="horos-website"
                          className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#71717a] dark:text-[#6f6f68]"
                        >
                          Website
                        </label>
                        <input
                          id="horos-website"
                          type="url"
                          placeholder="https://"
                          value={website}
                          onChange={(e) => setWebsite(e.target.value)}
                          className="h-10 w-full bg-[#fafafa] dark:bg-[#0b0b0b] border border-black/15 dark:border-white/15 focus:border-[#06b6d4] px-3 font-sans text-[13px] text-[#111111] dark:text-[#FFFFFF] placeholder:text-[#a1a1aa] dark:placeholder:text-[#4f4f4a] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="horos-help"
                        className="font-mono text-[10px] tracking-[0.08em] uppercase text-[#71717a] dark:text-[#6f6f68]"
                      >
                        How Can We Collaborate
                      </label>
                      <textarea
                        id="horos-help"
                        rows={4}
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        className="w-full bg-[#fafafa] dark:bg-[#0b0b0b] border border-black/15 dark:border-white/15 focus:border-[#06b6d4] p-3 font-sans text-[13px] text-[#111111] dark:text-[#FFFFFF] focus:outline-none transition-colors resize-y"
                      />
                    </div>

                    {errorMessage && (
                      <p className="font-mono text-[11px] text-red-400">
                        {errorMessage}
                      </p>
                    )}

                    {/* Mobile Send button placed naturally at the end of the form */}
                    <div className="flex sm:hidden pt-1">
                      <SplitPixelButton
                        type="submit"
                        disabled={isSubmitting}
                        label={isSubmitting ? "Sending..." : "Send"}
                        variant="chevron"
                      />
                    </div>

                    <p className="font-sans text-[11px] text-[#6f6f68]">
                      HOROS will handle your inquiry pursuant to our{" "}
                      <Link
                        href="/privacy"
                        className="text-[#9e9e94] hover:text-[#FFFFFF] underline underline-offset-2"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
