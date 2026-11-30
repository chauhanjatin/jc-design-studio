"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { LayoutGrid } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CtaSection } from "@/components/CtaSection";
import { useAudio } from "@/context/AudioContext";
import { ALL_PROJECTS, CATEGORY_FILTERS } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { SITE_CONFIG } from "@/config/site";

/**
 * Work showcase page displaying all projects in a filterable editorial grid.
 */
export default function WorkPage() {
  const router = useRouter();
  const { playUiSound } = useAudio();
  const [activeFilter, setActiveFilter] = useState<string>("All");

  React.useEffect(() => {
    document.title = "All Work & Case Studies | Jatin Chauhan — UX/UI Designer";
  }, []);

  const filteredProjects = useMemo(() => {
    return ALL_PROJECTS.filter(
      (project) => activeFilter === "All" || project.categoryFilter === activeFilter
    );
  }, [activeFilter]);

  const handleFilterClick = (filter: string) => {
    playUiSound("hover");
    setActiveFilter(filter);
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-white text-[#090a0f] selection:bg-primary selection:text-white">
      <Navbar />

      <main className="flex-1 w-full pt-10 sm:pt-14 pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 md:px-12">
          {/* Header */}
          <div className="mb-6 sm:mb-8">
            <SectionEyebrow className="mb-4 sm:mb-5">
              Work • {SITE_CONFIG.personName} • {SITE_CONFIG.role}
            </SectionEyebrow>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.035em] text-primary leading-[1.05]">
              Index of Selected Works.
            </h1>
            <p className="mt-3 text-base sm:text-lg text-zinc-600 max-w-2xl font-normal leading-relaxed">
              A curated collection of digital interfaces, enterprise SaaS dashboards, mobile companion apps,
              and multi-brand design token architectures.
            </p>
          </div>

          {/* Right-aligned Category Filter Capsules (Borderless) */}
          <div className="mb-8 sm:mb-10 flex flex-wrap items-center justify-start sm:justify-end gap-2">
            {CATEGORY_FILTERS.map((cat) => {
              const count =
                cat === "All"
                  ? ALL_PROJECTS.length
                  : ALL_PROJECTS.filter((p) => p.categoryFilter === cat).length;
              const isActive = activeFilter === cat;

              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleFilterClick(cat)}
                  className={`group inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 select-none whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "bg-primary text-white shadow-sm shadow-primary/25 font-semibold"
                      : "bg-zinc-100/80 text-zinc-600 hover:text-primary hover:bg-zinc-200/70"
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

          {/* Empty State */}
          {filteredProjects.length === 0 ? (
            <div className="my-16 flex flex-col items-center justify-center rounded-3xl border border-dashed border-black/15 bg-white p-12 text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 text-zinc-400">
                <LayoutGrid className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-zinc-950">No projects found</h3>
              <p className="mt-1 text-sm text-zinc-500 max-w-sm">
                No case studies found in this category. Try clearing filters.
              </p>
              <button
                type="button"
                onClick={() => setActiveFilter("All")}
                className="mt-6 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-white hover:bg-primary-hover shadow-sm shadow-primary/25 transition-all cursor-pointer active:scale-95"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            /* Editorial Showcase Grid */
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
        </div>
      </main>

      <CtaSection />
      <Footer />
    </div>
  );
}
