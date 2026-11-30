import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCaseStudyById, getAllProjectIds } from "@/data/caseStudies";
import {
  CaseStudyPageView,
  buildCaseStudyMetadata,
} from "@/components/case-study/CaseStudyPageView";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjectIds().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return buildCaseStudyMetadata(
    getCaseStudyById(slug),
    "Project Not Found | Jatin Chauhan"
  );
}

export default async function ProjectSlugPage({ params }: PageProps) {
  const { slug } = await params;
  const caseStudy = getCaseStudyById(slug);

  if (!caseStudy) {
    notFound();
  }

  return <CaseStudyPageView caseStudy={caseStudy} />;
}
