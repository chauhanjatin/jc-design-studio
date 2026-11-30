"use client";

import React, { useState } from "react";
import { ArrowUpRight, Copy, Check, Mail, Calendar } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAudio } from "@/context/AudioContext";
import { openCalendly } from "@/components/CalendlyModal";
import { SITE_CONFIG } from "@/config/site";

/**
 * ============================================================================
 * FLOATING BLACK PRE-FOOTER CTA CARD
 * ============================================================================
 * Features:
 * 1. Narrow, contained width (max-w-4xl to max-w-5xl).
 * 2. Solid deep black background with smooth border-radius and subtle border.
 * 3. Half-overlapping onto the top boundary of the footer (-mb-16 to -mb-24).
 * 4. High-contrast typography, live availability pill, and rotating action stamp.
 */
interface CtaSectionProps {
  className?: string;
}

export function CtaSection({ className = "" }: CtaSectionProps) {
  const router = useRouter();
  const { playUiSound } = useAudio();
  const contactEmail = SITE_CONFIG.email;
  const [copied, setCopied] = useState(false);

  /**
   * Navigates to the dedicated /contact page
   */
  const handleNavigateToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    playUiSound("click");
    router.push("/contact");
  };

  /**
   * Copies email address to clipboard with audio cue
   */
  const handleCopyEmail = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(contactEmail);
    setCopied(true);
    playUiSound("chime");
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section
      id="cta"
      className={`relative z-20 w-full px-4 sm:px-6 md:px-8 select-none pt-12 sm:pt-16 md:pt-20 pb-0 ${className}`}
      aria-label="Call to Action"
    >
      <div className="mx-auto max-w-4xl lg:max-w-5xl w-full">
        <div className="relative overflow-hidden rounded-[26px] sm:rounded-[34px] md:rounded-[38px] cta-card-gradient text-white border border-primary/35 p-6 sm:p-8 md:p-10 lg:p-12 cta-gradient-glow transition-all duration-300">

          {/* Ambient Primary Gradient Spotlights & Radial Highlights */}
          <div
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[240px] bg-gradient-to-b from-primary/35 via-primary-dark/30 to-transparent blur-3xl opacity-90"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-gradient-to-tr from-primary/30 via-primary-dark/25 to-transparent blur-3xl opacity-80"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,color-mix(in_srgb,var(--color-primary)_20%,transparent),transparent_70%)]"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col md:flex-row md:items-stretch justify-between gap-6 sm:gap-8">

            {/* Left: Availability Pill + Headline + Subtitle + Primary Actions */}
            <div className="space-y-2 sm:space-y-2.5 max-w-xl">
              {/* Live Availability Pill */}
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.22em] text-white/95 shadow-xs backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#adff2f]" />
                {SITE_CONFIG.availability}
              </div>

              {/* Title & Editorial Subtitle */}
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.6rem] font-semibold tracking-[-0.03em] text-white leading-tight">
                  Have a project in mind?
                </h2>
                <p className="text-sm sm:text-base md:text-lg text-white/85 mt-1 sm:mt-1.5 font-normal leading-relaxed">
                  Let&apos;s build something remarkable together.
                </p>
              </div>

              {/* Action Buttons Row */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                {/* Primary Button: Book a Call via Calendly */}
                <button
                  type="button"
                  onClick={() => {
                    playUiSound("click");
                    openCalendly({ source: "cta-section" });
                  }}
                  onMouseEnter={() => playUiSound("hover")}
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-semibold text-zinc-950 shadow-lg shadow-black/25 transition-all duration-300 hover:scale-[1.03] active:scale-95 cursor-pointer"
                >
                  <Calendar className="h-3.5 w-3.5 text-primary transition-transform duration-200 group-hover:scale-110" />
                  <span>Book a Call</span>
                </button>

                {/* Secondary Button: Start a Project (/contact) */}
                <button
                  type="button"
                  onClick={handleNavigateToContact}
                  onMouseEnter={() => playUiSound("hover")}
                  className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm font-semibold text-white shadow-2xs transition-all duration-200 hover:bg-white/20 active:scale-95 cursor-pointer"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </div>

            {/* Right: Top-Right Email Copy Pill + Bottom-Right Rotating Action Stamp Badge */}
            <div className="shrink-0 flex flex-wrap sm:flex-nowrap md:flex-col items-center md:items-end justify-between gap-4">
              {/* Email Copy Pill (Top-Right) */}
              <button
                type="button"
                onClick={handleCopyEmail}
                onMouseEnter={() => playUiSound("hover")}
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 sm:px-4.5 sm:py-2.5 text-xs sm:text-sm font-mono text-white/95 shadow-2xs transition-all duration-200 hover:bg-white/20 active:scale-95 cursor-pointer"
                title="Copy email address"
              >
                <Mail className="h-3.5 w-3.5 text-white/90 group-hover:text-white transition-colors" />
                <span className="font-sans font-medium text-xs text-white">
                  {contactEmail}
                </span>
                <span className="ml-0.5 flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-mono text-white/90">
                  {copied ? (
                    <>
                      <Check className="h-2.5 w-2.5 text-emerald-400" />
                      <span className="text-emerald-400 font-semibold">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-2.5 w-2.5" />
                      <span>Copy</span>
                    </>
                  )}
                </span>
              </button>

              {/* Circular Rotating Action Stamp Badge (Bottom-Right) */}
              <button
                type="button"
                onClick={handleNavigateToContact}
                onMouseEnter={() => playUiSound("hover")}
                aria-label="Navigate to project inquiry form"
                className="group/stamp relative flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-22 md:h-22 rounded-full border border-white/30 bg-black/25 text-white hover:bg-white hover:text-zinc-950 hover:border-white hover:scale-105 active:scale-95 transition-all duration-500 shadow-xl cursor-pointer"
              >
                {/* Rotating Circular Text Path */}
                <svg
                  viewBox="0 0 100 100"
                  className="absolute inset-0 w-full h-full animate-[spin_14s_linear_infinite] group-hover/stamp:animate-[spin_4s_linear_infinite] pointer-events-none select-none origin-center"
                >
                  <defs>
                    <path
                      id="floating-cta-circle-path"
                      d="M 50, 50 m -35, 0 a 35, 35 0 1, 1 70, 0 a 35, 35 0 1, 1 -70, 0"
                    />
                  </defs>
                  <text className="text-[9px] uppercase font-mono tracking-[0.24em] font-semibold fill-current">
                    <textPath
                      href="#floating-cta-circle-path"
                      xlinkHref="#floating-cta-circle-path"
                      textLength="214"
                      lengthAdjust="spacing"
                    >
                      START A PROJECT • GET IN TOUCH •
                    </textPath>
                  </text>
                </svg>

                {/* Center Directional Arrow */}
                <div className="relative z-10 flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/30 group-hover/stamp:border-zinc-900/30 transition-colors">
                  <ArrowUpRight className="w-4 h-4 sm:w-4.5 sm:h-4.5 stroke-[2] transition-transform duration-200 group-hover/stamp:translate-x-0.5 group-hover/stamp:-translate-y-0.5" />
                </div>
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
