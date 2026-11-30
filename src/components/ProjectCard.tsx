"use client";

import React, { useId } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Globe } from "lucide-react";
import { Project } from "@/data/projects";
import { useAudio } from "@/context/AudioContext";

interface ProjectCardProps {
  project: Project;
  priority?: boolean;
  className?: string;
  badgeText?: string;
  onOpen?: (project: Project) => void;
}

/**
 * ============================================================================
 * HIGH-IMPACT EDITORIAL PROJECT CARD
 * ============================================================================
 * Modeled after premium agency showcase cards featuring:
 * 1. Top Media Showcase: Atmospheric contextual backdrop with centered
 *    realistic device mockup and dynamic ambient lighting & floor drop shadow.
 * 2. Bottom Editorial Info Bar:
 *    - Massive condensed display typography (Anton) in all-caps.
 *    - High-fashion editorial italic serif subtitle (Instrument Serif).
 *    - Interactive circular stamp badge with SVG text rotating around the
 *      circumference and a centered Globe live site icon.
 */
export function ProjectCard({
  project,
  priority = false,
  className = "",
  badgeText,
  onOpen,
}: ProjectCardProps) {
  const router = useRouter();
  const { playUiSound } = useAudio();
  const rawId = useId();
  // Safe ID for SVG textPath definition
  const pathId = `circle-path-${project.id}-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const resolvedBadgeText =
    badgeText || (project.liveUrl ? "VIEW LIVE SITE • VIEW LIVE SITE •" : "VIEW PROTOTYPE • VIEW PROTOTYPE •");

  const handleLaunch = (e: React.MouseEvent) => {
    e.stopPropagation();
    playUiSound("click");
    const targetUrl = project.liveUrl || project.prototypeUrl;
    window.open(targetUrl, "_blank", "noopener,noreferrer");
  };

  const handleCardClick = () => {
    playUiSound("click");
    if (onOpen) {
      onOpen(project);
    } else {
      router.push(`/work/${project.id}`);
    }
  };

  return (
    <article
      onClick={handleCardClick}
      onMouseEnter={() => playUiSound("hover")}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[24px] sm:rounded-[32px] border border-black/[0.12] bg-white text-zinc-950 shadow-xs transition-all duration-500 hover:border-black/30 hover:shadow-[0_30px_70px_-15px_rgba(0,0,0,0.12)] cursor-pointer select-none ${className}`}
    >
      {/* =================================================================== */}
      {/* 1. TOP STAGE: ATMOSPHERIC BACKDROP + REALISTIC DEVICE MOCKUP        */}
      {/* =================================================================== */}
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/10] overflow-hidden bg-[#0d0e12] select-none flex items-center justify-center">
        {/* Contextual Atmospheric Scene Backdrop */}
        {project.backdrop ? (
          <Image
            src={project.backdrop}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 900px"
            priority={priority}
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div
            style={{
              background: `radial-gradient(circle at 50% 30%, ${
                project.accentGlow || "rgba(255,255,255,0.08)"
              } 0%, rgba(18,20,26,0.95) 70%, #090a0f 100%)`,
            }}
            className="absolute inset-0"
          />
        )}

        {/* Soft Cinematic Lighting & Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-black/30 pointer-events-none transition-opacity duration-500 group-hover:opacity-85" />
        <div className="absolute inset-0 ring-1 ring-inset ring-white/10 pointer-events-none" />

        {/* Realistic Drop Shadow under the device base */}
        <div className="absolute bottom-3 sm:bottom-4 md:bottom-5 left-1/2 -translate-x-1/2 w-4/5 sm:w-3/4 h-5 sm:h-7 bg-black/70 blur-xl rounded-full pointer-events-none transition-all duration-500 group-hover:w-[86%] group-hover:bg-black/85" />

        {/* Centered Device Mockup */}
        <div className="relative z-10 w-full h-full flex items-center justify-center p-4 sm:p-6 md:p-8 pt-5 sm:pt-7">
          <div className="relative w-full h-full max-w-[90%] sm:max-w-[85%] max-h-[88%] flex items-center justify-center transition-transform duration-500 ease-out group-hover:scale-[1.03] group-hover:-translate-y-1">
            <Image
              src={project.mockup}
              alt={`${project.title} preview mockup`}
              fill
              sizes="(max-width: 768px) 90vw, (max-width: 1200px) 60vw, 750px"
              priority={priority}
              className="object-contain object-center drop-shadow-[0_20px_40px_rgba(0,0,0,0.65)]"
            />
          </div>
        </div>

        {/* Minimal Corner Meta Tag */}
        <div className="absolute top-3.5 left-4 sm:top-4 sm:left-5 z-20 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/15 px-3 py-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-white/90">
            <span className="font-semibold text-emerald-400">{project.index}</span>
            <span className="text-white/40">•</span>
            <span>{project.categoryFilter || project.category}</span>
          </span>
        </div>
      </div>

      {/* =================================================================== */}
      {/* 2. BOTTOM BAR: CLEAN SWISS TITLE, SUBTITLE & BADGE                   */}
      {/* =================================================================== */}
      <div className="relative bg-white px-5 py-5 sm:px-7 sm:py-6 md:px-8 md:py-6.5 flex items-center justify-between gap-4 border-t border-black/[0.08]">
        {/* Left Column: Clean Swiss Typography matching other sections */}
        <div className="flex-1 min-w-0 pr-2">
          {/* Main Title: Swiss Semibold Sans matching other section titles */}
          <h3 className="text-xl sm:text-2xl md:text-[1.75rem] lg:text-3xl font-semibold tracking-[-0.03em] text-zinc-950 leading-tight line-clamp-1 group-hover:text-black transition-colors">
            {project.title}
          </h3>

          {/* Subtitle: Clean Swiss Sans matching other section subtitles */}
          <p className="text-xs sm:text-sm md:text-[15px] text-zinc-500 mt-1 sm:mt-1.5 line-clamp-1 font-normal leading-relaxed">
            {project.subtitle}
          </p>
        </div>

        {/* Right Column: Circular Rotating "VIEW LIVE SITE" Badge with Globe Icon */}
        <div className="shrink-0 flex items-center justify-center">
          <button
            type="button"
            onClick={handleLaunch}
            onMouseEnter={() => playUiSound("hover")}
            aria-label={`View live site for ${project.title}`}
            className="group/badge relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full border border-black/15 bg-zinc-100/90 text-zinc-900 hover:bg-primary hover:text-white hover:border-primary hover:scale-105 active:scale-95 transition-all duration-300 shadow-2xs cursor-pointer"
          >
            {/* Rotating SVG Circular Text Path */}
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 w-full h-full animate-[spin_14s_linear_infinite] group-hover:animate-[spin_4s_linear_infinite] pointer-events-none select-none origin-center"
            >
              <defs>
                <path
                  id={pathId}
                  d="M 50, 50 m -35, 0 a 35, 35 0 1, 1 70, 0 a 35, 35 0 1, 1 -70, 0"
                />
              </defs>
              <text className="text-[9px] uppercase font-mono tracking-[0.24em] font-semibold fill-current">
                <textPath
                  href={`#${pathId}`}
                  xlinkHref={`#${pathId}`}
                  textLength="214"
                  lengthAdjust="spacing"
                >
                  {resolvedBadgeText}
                </textPath>
              </text>
            </svg>

            {/* Centered Globe Icon */}
            <div className="relative z-10 flex items-center justify-center">
              <Globe className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 stroke-[1.7] transition-transform duration-300 group-hover/badge:scale-110" />
            </div>
          </button>
        </div>
      </div>
    </article>
  );
}
