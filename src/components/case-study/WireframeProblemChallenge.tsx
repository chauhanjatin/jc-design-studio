"use client";

import React from "react";
import { CaseStudy } from "@/data/caseStudies";
import { AlertCircle, Target } from "lucide-react";

interface WireframeProblemChallengeProps {
  caseStudy: CaseStudy;
}

/**
 * ============================================================================
 * WIREFRAME PROBLEM & CHALLENGE COMPONENT (FAITHFUL TO USER SKETCH)
 * ============================================================================
 * Layout:
 * 2 Side-by-Side Columns:
 * - Left: "Problem Statement" heading with a rounded box containing problem text
 * - Right: "Challenge" heading with a rounded box containing challenge text
 */
export function WireframeProblemChallenge({ caseStudy }: WireframeProblemChallengeProps) {
  return (
    <section
      id="problem-challenge"
      className="py-16 sm:py-20 md:py-24 bg-white scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-stretch">
          
          {/* ================================================================= */}
          {/* LEFT: "Problem Statement" (As Drawn in Sketch)                     */}
          {/* ================================================================= */}
          <div className="flex flex-col space-y-4">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-rose-600" />
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 font-sans">
                Problem Statement
              </h2>
            </div>

            {/* Rounded Box with Text */}
            <div className="flex-1 rounded-2xl sm:rounded-3xl border border-black/[0.1] bg-zinc-50/60 p-7 sm:p-8 md:p-9 space-y-6 flex flex-col justify-between">
              <div>
                <p className="text-base sm:text-lg text-zinc-800 leading-relaxed font-medium mb-6">
                  {caseStudy.challenge.problemStatement}
                </p>

                {/* Specific Friction Points */}
                <div className="space-y-4 pt-4 border-t border-black/[0.08]">
                  {caseStudy.challenge.points.map((pt) => (
                    <div key={pt.index} className="space-y-1">
                      <div className="flex items-center gap-2 text-xs font-mono font-bold text-zinc-900">
                        <span>{pt.index} —</span>
                        <span>{pt.title}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed pl-6">
                        {pt.friction}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Note */}
              <div className="pt-4 border-t border-black/[0.08] font-mono text-xs text-rose-700">
                Key Pain: {caseStudy.challenge.points[0]?.impact}
              </div>
            </div>
          </div>

          {/* ================================================================= */}
          {/* RIGHT: "Challenge" (As Drawn in Sketch)                            */}
          {/* ================================================================= */}
          <div className="flex flex-col space-y-4">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-primary" />
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 font-sans">
                Challenge
              </h2>
            </div>

            {/* Rounded Box with Text */}
            <div className="flex-1 rounded-2xl sm:rounded-3xl border border-black/[0.1] bg-zinc-50/60 p-7 sm:p-8 md:p-9 space-y-6 flex flex-col justify-between">
              <div>
                <blockquote className="font-title italic text-xl sm:text-2xl text-zinc-900 leading-snug mb-6">
                  &ldquo;{caseStudy.challenge.howMightWe}&rdquo;
                </blockquote>

                {/* Key Objectives */}
                <div className="space-y-4 pt-4 border-t border-black/[0.08]">
                  {caseStudy.overview.pillars.map((pillar, idx) => (
                    <div key={pillar.title} className="space-y-1">
                      <div className="flex items-center gap-2 text-xs font-mono font-bold text-primary">
                        <span>0{idx + 1} —</span>
                        <span>{pillar.title}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed pl-6">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Note */}
              <div className="pt-4 border-t border-black/[0.08] font-mono text-xs text-zinc-500">
                Core Hurdle: {caseStudy.challenge.keyBottleneck}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
