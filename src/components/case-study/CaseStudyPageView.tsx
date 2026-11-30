import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CtaSection } from "@/components/CtaSection";
import { CaseStudy } from "@/data/caseStudies";
import { WireframeHero } from "@/components/case-study/WireframeHero";
import { WireframeOverview } from "@/components/case-study/WireframeOverview";
import { WireframeProblemChallenge } from "@/components/case-study/WireframeProblemChallenge";
import { WireframeKeyFindings } from "@/components/case-study/WireframeKeyFindings";
import { WireframeSolution } from "@/components/case-study/WireframeSolution";
import { CaseStudyNavigation } from "@/components/case-study/CaseStudyNavigation";

/**
 * Generates SEO & OpenGraph metadata for a case study route.
 */
export function buildCaseStudyMetadata(
  caseStudy: CaseStudy | null,
  notFoundTitle = "Case Study Not Found | Jatin Chauhan"
): Metadata {
  if (!caseStudy) {
    return { title: notFoundTitle };
  }

  return {
    title: `${caseStudy.title} — Case Study | Jatin Chauhan`,
    description: `${caseStudy.subtitle}. ${caseStudy.tagline}`,
    openGraph: {
      title: `${caseStudy.title} — Case Study | Jatin Chauhan`,
      description: caseStudy.subtitle,
      images: [
        {
          url: caseStudy.heroMockup,
          width: 1200,
          height: 630,
          alt: `${caseStudy.title} UX Case Study`,
        },
      ],
    },
  };
}

/**
 * Shared layout view rendered by both `/work/[id]` and `/project/[slug]`.
 */
export function CaseStudyPageView({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-white text-[#090a0f] selection:bg-primary selection:text-white">
      <Navbar />

      <main className="flex-1 w-full">
        <WireframeHero caseStudy={caseStudy} />
        <WireframeOverview caseStudy={caseStudy} />
        <WireframeProblemChallenge caseStudy={caseStudy} />
        <WireframeKeyFindings caseStudy={caseStudy} />
        <WireframeSolution caseStudy={caseStudy} />
        <CaseStudyNavigation caseStudy={caseStudy} />
      </main>

      <CtaSection />
      <Footer />
    </div>
  );
}
