"use client";

import React from "react";
import { CaseStudy } from "@/data/caseStudies";

interface WireframeOverviewProps {
  caseStudy: CaseStudy;
}

/**
 * ============================================================================
 * WIREFRAME OVERVIEW COMPONENT (FAITHFUL TO USER SKETCH)
 * ============================================================================
 * Heading: "Project Overview"
 * Followed by 2-3 lines of clean, airy description text with generous breathing space.
 */
export function WireframeOverview({ caseStudy }: WireframeOverviewProps) {
  return (
    <section
      id="overview"
      className="py-16 sm:py-20 md:py-24 bg-white scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl space-y-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 font-sans">
            Project Overview
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-zinc-600 leading-relaxed font-normal">
            {caseStudy.overview.summary}
          </p>

          <p className="text-sm sm:text-base text-zinc-500 leading-relaxed font-normal pt-1">
            {caseStudy.overview.context}
          </p>
        </div>
      </div>
    </section>
  );
}
