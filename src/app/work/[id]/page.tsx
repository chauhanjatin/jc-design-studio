import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCaseStudyById, getAllProjectIds } from "@/data/caseStudies";
import {
  CaseStudyPageView,
  buildCaseStudyMetadata,
} from "@/components/case-study/CaseStudyPageView";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return getAllProjectIds().map((id) => ({ id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  return buildCaseStudyMetadata(getCaseStudyById(id));
}

export default async function CaseStudyDetailPage({ params }: PageProps) {
  const { id } = await params;
  const caseStudy = getCaseStudyById(id);

  if (!caseStudy) {
    notFound();
  }

  return <CaseStudyPageView caseStudy={caseStudy} />;
}
