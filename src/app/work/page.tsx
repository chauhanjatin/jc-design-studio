"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  LayoutGrid,
  List,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CtaSection } from "@/components/CtaSection";
import { useAudio } from "@/context/AudioContext";
import { ALL_PROJECTS, CATEGORY_FILTERS } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";

/**
 * ============================================================================
 * ALL WORK DIRECTORY & SHOWCASE (EDITORIAL VARIANT)
 * ============================================================================
 * High-end studio directory featuring:
 * 1. Curated Asymmetric Bento Wall with 4 bespoke card archetypes:
 *    - Split Horizontal (Hero pairs)
 *    - Tall Mobile Showcase (Portrait framing)
 *    - Balanced Landscape Dashboard (SaaS & FinTech)
 *    - Grand Spotlight Card (Dark luxury finale)
 * 2. Floating Filter Dock with live counts, instant keyword search,
 *    and a View Mode Switcher (Bento Wall vs. Swiss Directory Table).
 * 3. Interactive live mockup hover previews in Directory List mode.
 * 4. Micro-interactions with spatial audio feedback.
 */
export default function WorkPage() {
  const router = useRouter();
  const { playUiSound } = useAudio();

  // Active category filter pill
  const [activeFilter, setActiveFilter] = useState<string>("All");

  // View mode toggle: "grid" (Bento) or "list" (Swiss Directory Table)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Hovered project for directory list preview
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);

  // Set browser title on mount
  React.useEffect(() => {
    document.title = "All Work & Case Studies | Jatin Chauhan — UX/UI Designer";
  }, []);

  // Filter computation
  const filteredProjects = useMemo(() => {
    return ALL_PROJECTS.filter((project) => {
      return activeFilter === "All" || project.categoryFilter === activeFilter;
    });
  }, [activeFilter]);

  const handleFilterClick = (filter: string) => {
    playUiSound("hover");
    setActiveFilter(filter);
  };

  const handleViewModeToggle = (mode: "grid" | "list") => {
    playUiSound("click");
    setViewMode(mode);
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-white text-[#090a0f] selection:bg-primary selection:text-white">
      {/* Global Sticky Navigation */}
      <Navbar />

      <main className="flex-1 w-full pt-10 sm:pt-14 pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 md:px-12">
          
          {/* =============================================================== */}
          {/* 1. TOP HEADER & STUDIO TITLE                                     */}
          {/* =============================================================== */}
          <div className="mb-10 sm:mb-14">
            
            {/* Top Eyebrow Tag */}
            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 dark:bg-zinc-900/80 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.22em] text-zinc-600 dark:border-white/10 dark:text-zinc-300 shadow-xs backdrop-blur-md mb-6 sm:mb-8">
              <span className="h-1.5 w-1.5 rounded-full bg-[#adff2f]" />
              Work • Jatin Chauhan • Senior UX/UI Designer
            </div>

            {/* Editorial Title */}
            <div className="pb-2">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.035em] text-primary leading-[1.05]">
                Index of Selected Works.
              </h1>
              <p className="mt-3 text-base sm:text-lg text-zinc-600 max-w-2xl font-normal leading-relaxed">
                A curated collection of digital interfaces, enterprise SaaS dashboards, mobile companion apps,
                and multi-brand design token architectures.
              </p>
            </div>
          </div>

          {/* =============================================================== */}
          {/* 2. FLOATING CONTROL DOCK (FILTERS + SEARCH + VIEW SWITCHER)      */}
          {/* =============================================================== */}
          <div className="sticky top-20 z-30 mb-10 sm:mb-12 rounded-2xl sm:rounded-full border border-black/[0.08] bg-white/90 p-2 sm:p-2.5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] backdrop-blur-xl transition-all">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              
              {/* Left: Category Filter Tabs */}
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none py-0.5 px-1">
                {CATEGORY_FILTERS.map((cat) => {
                  const count =
                    cat === "All"
                      ? ALL_PROJECTS.length
                      : ALL_PROJECTS.filter((p) => p.categoryFilter === cat).length;
                  const isActive = activeFilter === cat;

                  return (
                    <button
                      key={cat}
                      onClick={() => handleFilterClick(cat)}
                      className={`group inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 select-none whitespace-nowrap cursor-pointer ${
                        isActive
                          ? "bg-primary text-white shadow-sm shadow-primary/25 font-semibold"
                          : "bg-transparent text-zinc-600 hover:text-primary hover:bg-black/[0.04]"
                      }`}
                    >
                      <span>{cat}</span>
                      <span
                        className={`rounded-full px-1.5 py-0.2 text-[10px] font-mono transition-colors ${
                          isActive
                            ? "bg-primary-dark text-white/90"
                            : "bg-black/[0.06] text-zinc-500 group-hover:text-zinc-800"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right: View Mode Switcher */}
              <div className="flex items-center gap-2.5 px-1 shrink-0">
                {/* View Mode Toggle (Grid vs. List) */}
                <div className="flex items-center rounded-full border border-black/[0.08] bg-zinc-100/70 p-1 shrink-0">
                  <button
                    onClick={() => handleViewModeToggle("grid")}
                    title="Bento Grid View"
                    className={`rounded-full p-1.5 transition-all ${
                      viewMode === "grid"
                        ? "bg-white text-zinc-950 shadow-xs"
                        : "text-zinc-400 hover:text-zinc-700"
                    }`}
                  >
                    <LayoutGrid className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => handleViewModeToggle("list")}
                    title="Swiss Directory Table View"
                    className={`rounded-full p-1.5 transition-all ${
                      viewMode === "list"
                        ? "bg-white text-zinc-950 shadow-xs"
                        : "text-zinc-400 hover:text-zinc-700"
                    }`}
                  >
                    <List className="h-3.5 w-3.5" />
                  </button>
                </div>

              </div>
            </div>
          </div>

          {/* =============================================================== */}
          {/* 3. ZERO RESULTS FALLBACK                                         */}
          {/* =============================================================== */}
          {filteredProjects.length === 0 && (
            <div className="my-16 flex flex-col items-center justify-center rounded-3xl border border-dashed border-black/15 bg-white p-12 text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 text-zinc-400">
                <LayoutGrid className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-zinc-950">No projects found</h3>
              <p className="mt-1 text-sm text-zinc-500 max-w-sm">
                No case studies found in this category. Try clearing filters.
              </p>
              <button
                onClick={() => setActiveFilter("All")}
                className="mt-6 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-white hover:bg-primary-hover shadow-sm shadow-primary/25 transition-all cursor-pointer active:scale-95"
              >
                Reset All Filters
              </button>
            </div>
          )}

          {/* =============================================================== */}
          {/* 4. VIEW MODE 1: EDITORIAL SHOWCASE GRID                         */}
          {/* =============================================================== */}
          {viewMode === "grid" && filteredProjects.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
              {filteredProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  priority={idx < 2}
                  className="w-full"
                  onOpen={(p) => {
                    playUiSound("click");
                    router.push(`/work/${p.id}`);
                  }}
                />
              ))}
            </div>
          )}

          {/* =============================================================== */}
          {/* 5. VIEW MODE 2: SWISS DIRECTORY INDEX (LIST VIEW WITH PREVIEWS)  */}
          {/* =============================================================== */}
          {viewMode === "list" && filteredProjects.length > 0 && (
            <div className="relative rounded-3xl border border-black/[0.08] bg-white overflow-hidden shadow-xs">
              
              {/* Directory Header */}
              <div className="hidden md:grid grid-cols-12 gap-4 px-6 sm:px-8 py-4 border-b border-black/[0.08] text-xs font-mono uppercase tracking-wider text-zinc-400 bg-zinc-50/60">
                <span className="col-span-1">#</span>
                <span className="col-span-4">Project & Narrative</span>
                <span className="col-span-3">Discipline & Filter</span>
                <span className="col-span-2">Key Metric</span>
                <span className="col-span-1">Year</span>
                <span className="col-span-1 text-right">Action</span>
              </div>

              {/* Directory Rows */}
              <div className="divide-y divide-black/[0.06]">
                {filteredProjects.map((project) => {
                  const isHovered = hoveredProjectId === project.id;

                  return (
                    <div
                      key={project.id}
                      onMouseEnter={() => {
                        setHoveredProjectId(project.id);
                        playUiSound("hover");
                      }}
                      onMouseLeave={() => setHoveredProjectId(null)}
                      onClick={() => {
                        playUiSound("click");
                        router.push(`/work/${project.id}`);
                      }}
                      className={`group relative flex flex-col md:grid md:grid-cols-12 gap-3 md:gap-4 px-6 sm:px-8 py-5 items-center cursor-pointer transition-colors duration-200 ${
                        isHovered ? "bg-zinc-100/60" : "hover:bg-zinc-50"
                      }`}
                    >
                      {/* Col 1: Index */}
                      <span className="col-span-1 font-mono text-xs text-zinc-400 group-hover:text-zinc-950 font-semibold self-start md:self-center">
                        {project.index}
                      </span>

                      {/* Col 2: Title & Subtitle */}
                      <div className="col-span-4 self-start md:self-center w-full">
                        <div className="flex items-center gap-2">
                          <h3 className="text-base sm:text-lg font-semibold text-zinc-950 group-hover:text-black">
                            {project.title}
                          </h3>
                        </div>
                        <p className="text-xs text-zinc-500 font-mono">
                          {project.subtitle}
                        </p>
                      </div>

                      {/* Col 3: Category */}
                      <div className="col-span-3 self-start md:self-center">
                        <span className="inline-block rounded-full bg-zinc-100 border border-black/[0.06] px-2.5 py-1 text-[11px] font-mono text-zinc-700">
                          {project.category}
                        </span>
                      </div>

                      {/* Col 4: Metrics */}
                      <div className="col-span-2 self-start md:self-center font-mono text-xs text-zinc-600 font-medium">
                        {project.metrics}
                      </div>

                      {/* Col 5: Year */}
                      <div className="col-span-1 self-start md:self-center font-mono text-xs text-zinc-400">
                        {project.year}
                      </div>

                      {/* Col 6: Action Trigger */}
                      <div className="col-span-1 self-start md:self-center text-right w-full flex justify-end">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            playUiSound("click");
                            router.push(`/work/${project.id}`);
                          }}
                          className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-medium text-white transition-all hover:bg-primary-hover shadow-2xs shadow-primary/20 group-hover:scale-105"
                        >
                          <span>Study</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </button>
                      </div>

                      {/* Floating Mockup Preview on Row Hover (Desktop only) */}
                      {isHovered && (
                        <div className="hidden lg:flex absolute right-24 top-1/2 -translate-y-1/2 z-20 pointer-events-none w-56 h-36 rounded-xl border border-black/10 bg-white p-2 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
                          <div className="relative w-full h-full rounded-lg overflow-hidden bg-zinc-50 flex items-start justify-center pt-1.5">
                            <Image
                              src={project.mockup}
                              alt={project.title}
                              fill
                              className="object-contain object-top"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>
      </main>

      {/* Pre-Footer Minimal but Strong CTA */}
      <CtaSection />

      {/* Global Interactive Footer with Contact Inquiry Form */}
      <Footer />
    </div>
  );
}
