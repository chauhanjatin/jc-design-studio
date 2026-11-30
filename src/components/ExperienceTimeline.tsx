"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  Sparkles,
  Calendar,
  MapPin,
  CheckCircle2,
  Globe,
  Download,
} from "lucide-react";
import { WORK_EXPERIENCE, WorkExperienceItem } from "@/data/experience";
import { useAudio } from "@/context/AudioContext";
import { SITE_CONFIG } from "@/config/site";

interface ExperienceTimelineProps {
  className?: string;
  defaultSort?: "screenshot" | "recent";
}

/**
 * Helper to compute company monogram lettermark
 */
const getMonogram = (company: string, id: string): string => {
  if (id === "lis") return "LIS";
  if (id === "engine-b") return "EB";
  if (id.includes("differenz")) return "DS";
  if (id.includes("sfwm")) return "SF";
  if (id.includes("virtual-assistant")) return "VA";
  if (id.includes("siya")) return "SS";
  return company.slice(0, 2).toUpperCase();
};

/**
 * ============================================================================
 * WORK EXPERIENCE TIMELINE COMPONENT
 * ============================================================================
 * Clean, editorial career timeline featuring:
 * - Distinct company monogram badges (LIS, EB, DS, SF, VA, SS).
 * - Continuous vertical dashed guideline with custom status nodes.
 * - Interactive expandable cards with key responsibilities & deliverables.
 * - Micro-interactions with tactile audio feedback.
 */
export function ExperienceTimeline({
  className = "",
  defaultSort = "screenshot",
}: ExperienceTimelineProps) {
  const { playUiSound } = useAudio();

  // Active expanded item id for detailed breakdown (collapsed by default for clean, scannable layout)
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleRowClick = (item: WorkExperienceItem) => {
    playUiSound("click");
    if (expandedId === item.id) {
      setExpandedId(null);
    } else {
      setExpandedId(item.id);
    }
  };

  // Determine chronological or recent ordering based on prop
  const items: WorkExperienceItem[] =
    defaultSort === "recent"
      ? [...WORK_EXPERIENCE]
      : [...WORK_EXPERIENCE].reverse();

  return (
    <section
      id="experience"
      className={`relative w-full py-16 sm:py-24 select-none ${className}`}
      aria-label="Work Experience Timeline"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 md:px-12">
        
        {/* ================================================================= */}
        {/* SECTION HEADER                                                    */}
        {/* ================================================================= */}
        <div className="mb-12 sm:mb-16 pb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 dark:bg-zinc-900/80 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.22em] text-zinc-600 dark:border-white/10 dark:text-zinc-300 shadow-xs backdrop-blur-md mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-[#adff2f]" />
              Career History • 13+ Years
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-primary">
              Work Experience
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-600 max-w-2xl font-normal leading-relaxed">
              A 13-year track record leading UX/UI design across fast-paced tech startups and remote enterprise teams in India, the UK, and the USA.
            </p>
          </div>

          <a
            href={SITE_CONFIG.resumeUrl}
            download="Jatin-Chauhan-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              playUiSound("click");
            }}
            onMouseEnter={() => playUiSound("hover")}
            className="group inline-flex items-center gap-2 self-start md:self-end rounded-full border border-black/15 bg-white px-5 py-2.5 text-xs sm:text-sm font-medium text-zinc-800 shadow-xs transition-all hover:border-black/30 hover:bg-zinc-50 active:scale-95 cursor-pointer shrink-0"
          >
            <Download className="h-3.5 w-3.5 text-zinc-500 transition-transform duration-200 group-hover:-translate-y-0.5" />
            <span>Download Resume (PDF)</span>
          </a>
        </div>

        {/* ================================================================= */}
        {/* TIMELINE CONTAINER WITH CONTINUOUS SPINE                          */}
        {/* ================================================================= */}
        <div className="relative pl-6 sm:pl-12">
          {/* Continuous vertical dashed guideline connecting all nodes */}
          <div
            className="absolute left-[11px] sm:left-[17px] top-6 bottom-12 w-[2px] border-l-2 border-dashed border-emerald-400/40"
            aria-hidden="true"
          />

          <div className="flex flex-col space-y-6 sm:space-y-8">
            {items.map((item) => {
              const isExpanded = expandedId === item.id;
              const monogram = getMonogram(item.company, item.id);

              return (
                <div
                  key={item.id}
                  className="group relative flex flex-col transition-all duration-300"
                >
                  {/* ======================================================= */}
                  {/* TIMELINE SPINE NODE INDICATOR                            */}
                  {/* ======================================================= */}
                  <div
                    className="absolute -left-[30px] sm:-left-[43px] top-5 z-10 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    {item.isCurrent ? (
                      <div className="relative flex items-center justify-center">
                        <span className="absolute -inset-1.5 rounded-full bg-emerald-400/30 animate-ping" />
                        <span className="h-4 w-4 sm:h-5 sm:w-5 rounded-full bg-zinc-950 border-2 border-white ring-2 ring-emerald-500 shadow-xs" />
                      </div>
                    ) : (
                      <div className="h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-full bg-white border-2 border-zinc-400 ring-2 ring-zinc-100 shadow-xs transition-transform duration-200 group-hover:scale-125 group-hover:border-primary group-hover:ring-primary/20" />
                    )}
                  </div>

                  {/* ======================================================= */}
                  {/* EDITORIAL EXPERIENCE CARD                                */}
                  {/* ======================================================= */}
                  <div
                    onClick={() => handleRowClick(item)}
                    onMouseEnter={() => playUiSound("hover")}
                    className={`cursor-pointer rounded-3xl border transition-all duration-300 p-6 sm:p-8 ${
                      item.isCurrent
                        ? "border-emerald-500/30 bg-white shadow-xl shadow-emerald-500/[0.03] ring-1 ring-emerald-500/10"
                        : isExpanded
                        ? "border-black/[0.14] bg-white shadow-lg shadow-black/[0.03]"
                        : "border-black/[0.08] bg-white hover:border-black/20 hover:shadow-md hover:shadow-black/[0.02]"
                    }`}
                  >
                    {/* Top Row: Company Monogram + Title Info + Badges */}
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5 sm:gap-6">
                      
                      {/* Left: Monogram Squircle & Role / Company Details */}
                      <div className="flex items-start gap-4 sm:gap-5 flex-1 min-w-0">
                        {/* Company Monogram Badge */}
                        <div
                          className={`flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl font-mono font-bold text-xs sm:text-sm tracking-wider shrink-0 transition-all duration-300 ${
                            item.isCurrent
                              ? "bg-zinc-950 text-white shadow-md shadow-black/10 ring-2 ring-emerald-500/20"
                              : "bg-zinc-100 text-zinc-900 border border-black/[0.08] group-hover:bg-primary group-hover:text-white"
                          }`}
                        >
                          {monogram}
                        </div>

                        {/* Title, Subtitle, Company */}
                        <div className="flex-1 min-w-0">
                          {/* Company Subtitle Line */}
                          <div className="flex flex-wrap items-center gap-2 mb-1.5 text-xs sm:text-sm">
                            <span className="font-semibold text-zinc-950">
                              {item.fullCompanyName || item.company}
                            </span>
                            <span className="text-zinc-300">•</span>
                            <span className="text-zinc-500 flex items-center gap-1 font-normal">
                              <MapPin className="h-3 w-3 text-zinc-400" />
                              {item.location}
                            </span>
                            <span className="text-base leading-none">{item.flag}</span>
                          </div>

                          {/* Role Headline */}
                          <h3 className="text-lg sm:text-xl font-semibold text-zinc-950 tracking-tight leading-snug group-hover:text-primary transition-colors">
                            {item.role}
                          </h3>
                        </div>
                      </div>

                      {/* Right: Date Badge & Status Pills */}
                      <div className="flex flex-wrap sm:flex-nowrap items-center lg:flex-col lg:items-end gap-2 lg:gap-1.5 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-black/[0.04]">
                        {/* Period Tag */}
                        <div className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-zinc-50 px-3 py-1 font-mono text-xs font-semibold text-zinc-800">
                          <Calendar className="h-3 w-3 text-zinc-400" />
                          <span>{item.period}</span>
                        </div>

                        {/* Current Status Pill */}
                        {item.isCurrent && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-mono font-semibold text-emerald-700">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Current Role
                          </span>
                        )}

                        {/* Remote Status Pill */}
                        {item.isRemote && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 border border-black/[0.06] px-2.5 py-0.5 text-[11px] font-mono font-medium text-zinc-600">
                            <Globe className="h-3 w-3 text-zinc-400" />
                            {item.remoteDesignation || "Remote"}
                          </span>
                        )}
                      </div>

                    </div>

                    {/* Role Summary */}
                    <p className="mt-4 text-sm sm:text-base text-zinc-600 leading-relaxed font-normal">
                      {item.summary}
                    </p>

                    {/* =================================================== */}
                    {/* EXPANDABLE DETAILS DRAWER                           */}
                    {/* =================================================== */}
                    {isExpanded && (
                      <div className="mt-6 pt-6 border-t border-black/[0.06] flex flex-col gap-5 animate-in fade-in slide-in-from-top-2 duration-200">
                        
                        {/* Key Contributions Section */}
                        <div>
                          <div className="flex items-center gap-2 mb-3">
                            <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 font-semibold">
                              Key Responsibilities & Deliverables
                            </span>
                          </div>
                          <ul className="space-y-2">
                            {item.keyContributions.map((highlight, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-700 leading-relaxed"
                              >
                                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Skills / Tech Stack Chips */}
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 font-semibold mb-2 block">
                            Core Competencies & Tooling
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {item.skills.map((skill, sIdx) => (
                              <span
                                key={sIdx}
                                className="rounded-full border border-black/[0.07] bg-zinc-50 px-2.5 py-1 text-[11px] font-mono text-zinc-700 transition-colors hover:border-black/20 hover:bg-zinc-100"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                      </div>
                    )}

                    {/* Card Bottom: Expand / Collapse Indicator */}
                    <div className="mt-4 pt-3 border-t border-black/[0.04] flex items-center justify-between text-[11px] text-zinc-400">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                        {item.skills.length} Competencies
                      </span>
                      <div className="flex items-center gap-1 group-hover:text-primary transition-colors font-medium">
                        <span>{isExpanded ? "Collapse highlights" : "View deliverables & tech stack"}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
