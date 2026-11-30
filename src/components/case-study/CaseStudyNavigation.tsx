"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowLeft,
  ExternalLink,
  ChevronUp,
  Share2,
  Check,
} from "lucide-react";
import { CaseStudy, getNextCaseStudies } from "@/data/caseStudies";
import { useAudio } from "@/context/AudioContext";
import { scrollToTarget } from "@/lib/scroll";

interface CaseStudyNavigationProps {
  caseStudy: CaseStudy;
}

const NAV_SECTIONS = [
  { id: "hero", label: "Hero" },
  { id: "overview", label: "Overview" },
  { id: "problem-challenge", label: "Problem & Challenge" },
  { id: "findings", label: "Findings" },
  { id: "solution", label: "Solution" },
];

export function CaseStudyNavigation({ caseStudy }: CaseStudyNavigationProps) {
  const { playUiSound } = useAudio();
  const nextProjects = getNextCaseStudies(caseStudy.id, 2);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [copiedLink, setCopiedLink] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll spy to highlight active section in floating dock
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 250;
      setIsScrolled(window.scrollY > 600);

      for (const section of NAV_SECTIONS) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (id: string) => {
    playUiSound("click");
    scrollToTarget(id, { offset: -70, duration: 1.0 });
  };

  const handleShare = () => {
    playUiSound("click");
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleScrollToTop = () => {
    playUiSound("click");
    scrollToTarget(0, { duration: 1.0 });
  };

  return (
    <>
      {/* =================================================================== */}
      {/* 1. FLOATING QUICK-JUMP DOCK (STICKY BOTTOM DOCK)                    */}
      {/* =================================================================== */}
      <aside
        aria-label="Case study section navigation"
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-40 transition-all duration-300 pointer-events-auto ${
          isScrolled ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8 pointer-events-none"
        }`}
      >
        <div className="flex items-center gap-1.5 rounded-full border border-black/10 bg-white/90 p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.12)] backdrop-blur-xl">
          <div className="hidden md:flex items-center gap-1 px-1">
            {NAV_SECTIONS.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <button
                  key={sec.id}
                  onClick={() => handleScrollTo(sec.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "bg-primary text-white shadow-2xs font-semibold"
                      : "text-zinc-600 hover:text-black hover:bg-black/[0.04]"
                  }`}
                >
                  {sec.label}
                </button>
              );
            })}
          </div>

          {/* Quick Prototype Launcher button */}
          <button
            onClick={() => {
              playUiSound("click");
              window.open(caseStudy.prototypeUrl, "_blank", "noopener,noreferrer");
            }}
            title="Launch Prototype"
            className="flex items-center gap-1.5 rounded-full bg-zinc-100 border border-black/[0.08] px-3 py-1.5 text-xs font-semibold text-zinc-900 hover:bg-zinc-200 transition-all cursor-pointer"
          >
            <span>Figma Prototype</span>
            <ExternalLink className="h-3 w-3" />
          </button>

          {/* Share button */}
          <button
            onClick={handleShare}
            title="Share case study link"
            className="rounded-full p-2 text-zinc-600 hover:text-black hover:bg-black/[0.04] transition-all cursor-pointer"
          >
            {copiedLink ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Share2 className="h-3.5 w-3.5" />}
          </button>

          {/* Back to top */}
          <button
            onClick={handleScrollToTop}
            title="Scroll to top"
            className="rounded-full p-2 text-zinc-600 hover:text-black hover:bg-black/[0.04] transition-all cursor-pointer"
          >
            <ChevronUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </aside>

      {/* =================================================================== */}
      {/* 2. NEXT CASE STUDIES (2 COMPACT CARDS)                              */}
      {/* =================================================================== */}
      <section className="py-14 sm:py-18 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-center justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400 font-semibold block">
                EXPLORE MORE WORK
              </span>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 mt-1">
                Next Case Studies
              </h3>
            </div>

            <Link
              href="/work"
              onClick={() => playUiSound("click")}
              className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-zinc-500 hover:text-black transition-colors uppercase tracking-wider"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Projects</span>
            </Link>
          </div>

          {/* 2-Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {nextProjects.map((project) => (
              <Link
                key={project.id}
                href={`/work/${project.id}`}
                onClick={() => playUiSound("click")}
                className="group block rounded-2xl bg-white border border-black/[0.06] p-4 sm:p-5 hover:border-black/20 hover:shadow-lg transition-all duration-300 cursor-pointer"
              >
                {/* Compact Mockup Window */}
                <div className="relative w-full aspect-[16/10] rounded-xl bg-zinc-50 border border-black/[0.06] overflow-hidden flex items-center justify-center p-4 sm:p-6 mb-4">
                  <div
                    className="absolute inset-0 opacity-15 pointer-events-none transition-transform duration-700 group-hover:scale-105"
                    style={{
                      background: `radial-gradient(circle at 50% 50%, ${project.accentGlow || "rgba(0,0,0,0.05)"} 0%, transparent 70%)`,
                    }}
                  />

                  <div className="relative z-10 w-full h-full flex items-center justify-center transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                    <Image
                      src={project.mockup}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 560px"
                      className="object-contain object-center drop-shadow-[0_10px_25px_rgba(0,0,0,0.08)]"
                    />
                  </div>

                  {/* Corner Badge */}
                  <div className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-white text-zinc-950 px-3 py-1.5 text-[11px] font-semibold shadow-sm transition-transform duration-300 group-hover:scale-105">
                    <span>View Study</span>
                    <ArrowRight className="h-3 w-3" />
                  </div>
                </div>

                {/* Meta & Info */}
                <div className="space-y-1.5 px-1">
                  <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                    <span className="uppercase tracking-wider font-semibold">
                      {project.index} — {project.categoryFilter || project.category}
                    </span>
                    <span>{project.year}</span>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <h4 className="text-lg sm:text-xl font-bold tracking-tight text-zinc-950 group-hover:text-primary transition-colors">
                      {project.title}
                    </h4>
                    <ArrowRight className="h-4 w-4 text-zinc-400 group-hover:text-primary group-hover:translate-x-1 transition-all shrink-0" />
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-500 line-clamp-1">
                    {project.subtitle}
                  </p>

                  {/* Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-[11px] font-medium text-zinc-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}
