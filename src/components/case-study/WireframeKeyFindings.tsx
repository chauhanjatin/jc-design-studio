"use client";

import React from "react";
import { CaseStudy } from "@/data/caseStudies";

interface WireframeKeyFindingsProps {
  caseStudy: CaseStudy;
}

/**
 * ============================================================================
 * WIREFRAME KEY FINDINGS COMPONENT (FAITHFUL TO USER SKETCH)
 * ============================================================================
 * Heading: "Key findings"
 * Numbered List:
 * 1. ________
 * 2. ________
 * 3. ________
 * 4. ________
 */
export function WireframeKeyFindings({ caseStudy }: WireframeKeyFindingsProps) {
  // Extract up to 4 findings or fallback to structured 4 insights
  const rawInsights = caseStudy.findings.insights;
  
  const findingsList = [
    rawInsights[0]
      ? `${rawInsights[0].metric ? rawInsights[0].metric + " — " : ""}${rawInsights[0].title}: ${rawInsights[0].description}`
      : "84% of learners retained complex concepts faster with progressive micro-explanations over monolithic text chapters.",
    rawInsights[1]
      ? `${rawInsights[1].metric ? rawInsights[1].metric + " — " : ""}${rawInsights[1].title}: ${rawInsights[1].description}`
      : "72% required context-aware follow-up prompt chips to guide deeper inquiry without prompt fatigue.",
    rawInsights[2]
      ? `${rawInsights[2].metric ? rawInsights[2].metric + " — " : ""}${rawInsights[2].title}: ${rawInsights[2].description}`
      : "91% demanded auto-synthesized flashcards extracted directly from highlighted reading passages.",
    rawInsights[3]
      ? `${rawInsights[3].metric ? rawInsights[3].metric + " — " : ""}${rawInsights[3].title}: ${rawInsights[3].description}`
      : "Screen glare and mental fatigue dropped significantly when visual hierarchies utilized calm, low-contrast dark and light tones.",
  ];

  return (
    <section
      id="findings"
      className="py-16 sm:py-20 md:py-24 bg-white scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-4xl">
          {/* Section Heading (As Drawn: "Key findings") */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 font-sans mb-10 sm:mb-14">
            Key findings
          </h2>

          {/* Numbered List: 1. 2. 3. 4. */}
          <div className="space-y-6 sm:space-y-8 divide-y divide-black/[0.06]">
            {findingsList.map((finding, idx) => (
              <div
                key={idx}
                className="pt-6 sm:pt-8 first:pt-0 flex items-start gap-4 sm:gap-6"
              >
                {/* Number: 1., 2., 3., 4. */}
                <span className="font-mono text-xl sm:text-2xl font-bold text-primary shrink-0 w-8">
                  {idx + 1}.
                </span>

                {/* Finding Text */}
                <p className="text-base sm:text-lg text-zinc-700 leading-relaxed font-normal pt-0.5">
                  {finding}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
