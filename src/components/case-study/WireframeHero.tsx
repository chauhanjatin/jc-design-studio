"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Globe, Maximize2, X } from "lucide-react";
import { CaseStudy } from "@/data/caseStudies";
import { useAudio } from "@/context/AudioContext";

interface WireframeHeroProps {
  caseStudy: CaseStudy;
}

/**
 * ============================================================================
 * WIREFRAME HERO COMPONENT (FAITHFUL TO USER SKETCH)
 * ============================================================================
 * Layout:
 * 1. Top Kicker: "* Case study"
 * 2. 2-Line Headline: Project Title (Line 1) + Subtitle/Tagline (Line 2)
 * 3. Hero Visual Grid:
 *    - Left (~65% width): Main Device Image Mockup Stage
 *    - Right (~35% width): 3 Stacked Rounded Statistics Cards
 * 4. Pill Tags: [UX Research] [UI Design] [Prototype] centered/aligned below
 */
export function WireframeHero({ caseStudy }: WireframeHeroProps) {
  const { playUiSound } = useAudio();
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const handleLaunchPrototype = () => {
    playUiSound("click");
    window.open(caseStudy.prototypeUrl, "_blank", "noopener,noreferrer");
  };

  // Extract up to 3 statistics for the 3 stacked pills
  const stats = caseStudy.statistics.slice(0, 3);

  // Extract tags (or default to UX Research, UI Design, Prototype)
  const tags = caseStudy.tools.length > 0
    ? ["UX Research", "UI Design", "Interactive Prototype", caseStudy.categoryFilter]
    : ["UX Research", "UI Design", "Prototype"];

  return (
    <header
      id="hero"
      className="pt-24 sm:pt-28 md:pt-32 pb-14 sm:pb-18 bg-white scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* =================================================================== */}
        {/* TOP BACK LINK & BREADCRUMB                                          */}
        {/* =================================================================== */}
        <div className="flex items-center justify-between mb-8 sm:mb-10">
          <Link
            href="/work"
            onClick={() => playUiSound("click")}
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-500 hover:text-black transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
            <span>Back to All Work</span>
          </Link>

          <span className="font-mono text-xs text-zinc-400">
            {caseStudy.year} • PROJECT {caseStudy.index}
          </span>
        </div>

        {/* Project Kicker & Meta Pill Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 dark:bg-zinc-900/80 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.22em] text-zinc-600 dark:border-white/10 dark:text-zinc-300 shadow-xs backdrop-blur-md mb-4">
          <span className="h-1.5 w-1.5 rounded-full bg-[#adff2f]" />
          Case Study • {caseStudy.category}
        </div>

        {/* =================================================================== */}
        {/* 2. "2 line" TITLE & SUBTITLE (EXACTLY AS DRAWN)                     */}
        {/* =================================================================== */}
        <div className="max-w-4xl mb-10 sm:mb-14">
          {/* Line 1: Big Project Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-zinc-950 font-sans leading-[1.05] mb-3 sm:mb-4">
            {caseStudy.title}
          </h1>

          {/* Line 2: Descriptive Subtitle / Tagline */}
          <p className="text-lg sm:text-xl md:text-2xl text-zinc-600 font-normal leading-relaxed">
            {caseStudy.subtitle} — {caseStudy.tagline}
          </p>
        </div>

        {/* =================================================================== */}
        {/* 3. HERO VISUAL BLOCK: MAIN IMAGE (LEFT) + STATISTICS (RIGHT)       */}
        {/* =================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch mb-8 sm:mb-10">
          
          {/* LEFT: "main Image." (Wide rounded container matching stats cards) */}
          <div className="lg:col-span-8 relative rounded-2xl sm:rounded-3xl border border-black/[0.08] bg-zinc-50/70 overflow-hidden min-h-[360px] sm:min-h-[460px] md:min-h-[500px] flex items-center justify-center p-6 sm:p-10 shadow-xs group">
            
            {/* Subtle Ambient Radial Highlight */}
            <div
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{
                background: `radial-gradient(circle at 50% 50%, ${caseStudy.accentGlow} 0%, transparent 70%)`,
              }}
            />

            {/* Device Mockup */}
            <div className="relative z-10 w-full h-[300px] sm:h-[380px] md:h-[440px] max-w-2xl flex items-center justify-center transition-transform duration-700 group-hover:scale-[1.01]">
              <Image
                src={caseStudy.heroMockup}
                alt={`${caseStudy.title} main showcase`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 800px"
                className="object-contain object-center drop-shadow-[0_15px_35px_rgba(0,0,0,0.12)]"
              />
            </div>

            {/* Fullscreen Trigger */}
            <button
              onClick={() => setIsLightboxOpen(true)}
              className="absolute top-4 right-4 z-20 rounded-full bg-black/5 hover:bg-black/10 backdrop-blur-md p-2 text-zinc-700 border border-black/10 transition-all cursor-pointer opacity-0 group-hover:opacity-100"
              title="Inspect Image Fullscreen"
            >
              <Maximize2 className="h-4 w-4" />
            </button>
          </div>

          {/* RIGHT: "Statistics" (3 Stacked Rounded Cards) */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-4 sm:gap-5">
            {stats.map((stat, idx) => (
              <div
                key={stat.label}
                onMouseEnter={() => playUiSound("hover")}
                className="flex-1 flex flex-col justify-center rounded-2xl sm:rounded-3xl border border-black/[0.08] bg-zinc-50/70 p-6 sm:p-7 hover:border-black/25 hover:bg-white hover:shadow-sm transition-all duration-300"
              >
                <div className="flex items-baseline justify-between gap-2 mb-1">
                  <span className="text-3xl sm:text-4xl md:text-4xl font-bold tracking-tight text-zinc-950 font-sans">
                    {stat.value}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-400 uppercase tracking-wider">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-semibold text-zinc-900 mb-1">
                  {stat.label}
                </h3>

                <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>

        </div>

        {/* =================================================================== */}
        {/* 4. PILL TAGS: (UX Research) (UI Design) (Prototype) (AS DRAWN)      */}
        {/* =================================================================== */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full border border-black/[0.1] bg-white px-4 py-1.5 text-xs font-mono font-medium text-zinc-800 shadow-2xs hover:border-black/25 transition-all"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-2.5">
            {caseStudy.liveUrl && (
              <a
                href={caseStudy.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  playUiSound("click");
                }}
                className="group inline-flex items-center gap-2 rounded-full border border-zinc-950/20 bg-white hover:bg-zinc-50 px-4 sm:px-5 py-2 text-xs font-semibold text-zinc-950 shadow-xs transition-all cursor-pointer active:scale-95"
              >
                <span>Live Website</span>
                <Globe className="h-3.5 w-3.5 text-emerald-600 transition-transform group-hover:scale-110" />
              </a>
            )}

            {/* Launch Prototype CTA */}
            <button
              onClick={handleLaunchPrototype}
              className="group inline-flex items-center gap-2 rounded-full bg-zinc-950 hover:bg-primary px-4 sm:px-5 py-2 text-xs font-semibold text-white shadow-xs transition-all cursor-pointer active:scale-95"
            >
              <span>Explore Prototype</span>
              <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

      </div>

      {/* Fullscreen Lightbox Modal */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 sm:p-8 animate-in fade-in duration-300"
        >
          <button
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-6 right-6 rounded-full bg-white/10 hover:bg-white/20 p-3 text-white border border-white/20 transition-all cursor-pointer z-50"
            aria-label="Close fullscreen modal"
          >
            <X className="h-6 w-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl h-[85vh] flex items-center justify-center"
          >
            <Image
              src={caseStudy.heroMockup}
              alt={caseStudy.title}
              fill
              sizes="100vw"
              className="object-contain object-center"
            />
          </div>
        </div>
      )}
    </header>
  );
}
