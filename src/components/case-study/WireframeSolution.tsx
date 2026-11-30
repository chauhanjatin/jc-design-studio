"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CaseStudy } from "@/data/caseStudies";
import { X, ZoomIn } from "lucide-react";

interface WireframeSolutionProps {
  caseStudy: CaseStudy;
}

/**
 * Solution narrative paired with an infinite-looping marquee of product screens
 * and a click-to-enlarge fullscreen lightbox.
 */
export function WireframeSolution({ caseStudy }: WireframeSolutionProps) {
  const [activeLightboxImage, setActiveLightboxImage] = useState<string | null>(null);

  const baseSlides =
    caseStudy.slides.length >= 4
      ? caseStudy.slides
      : [...caseStudy.slides, ...caseStudy.slides];

  const scrollDuration = `${Math.max(80, baseSlides.length * 6.5)}s`;

  return (
    <section
      id="solution"
      className="pt-16 sm:pt-20 md:pt-24 pb-20 sm:pb-28 bg-white scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-14">
        <div className="max-w-4xl space-y-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 font-sans">
            Solution
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-zinc-600 leading-relaxed font-normal">
            {caseStudy.solution.architectureSummary}
          </p>
        </div>
      </div>

      {/* Infinite Marquee Screen Gallery */}
      <div className="relative w-full overflow-hidden flex select-none mask-edge-fade marquee-wrapper py-4 sm:py-6 group/marquee">
        {(["track1", "track2"] as const).map((trackId) => (
          <div
            key={trackId}
            aria-hidden={trackId === "track2" ? true : undefined}
            className="flex gap-8 sm:gap-12 md:gap-16 shrink-0 animate-logo-scroll pr-8 sm:pr-12 md:pr-16 items-center hover:[animation-play-state:paused]"
            style={{ animationDuration: scrollDuration }}
          >
            {baseSlides.map((slide, idx) => (
              <div
                key={`${trackId}-${slide.id}-${idx}`}
                onClick={() => setActiveLightboxImage(slide.image)}
                className="relative shrink-0 flex items-center justify-center h-[300px] sm:h-[380px] md:h-[460px] lg:h-[520px] group/item cursor-pointer"
                title={`${slide.title || "Design screen"} — Click to enlarge`}
              >
                <Image
                  src={slide.image}
                  alt={slide.title || "Project screen"}
                  width={1200}
                  height={900}
                  sizes="(max-width: 768px) 90vw, 60vw"
                  draggable={false}
                  className="h-full w-auto max-w-none object-contain select-none transition-transform duration-500 ease-out group-hover/item:scale-[1.03] drop-shadow-[0_12px_30px_rgba(0,0,0,0.08)]"
                />

                <div className="absolute bottom-3 right-3 opacity-0 group-hover/item:opacity-100 transition-opacity bg-black/75 backdrop-blur-md text-white rounded-full p-2 pointer-events-none shadow-md">
                  <ZoomIn className="h-4 w-4" />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Fullscreen Image Lightbox Modal */}
      {activeLightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveLightboxImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 sm:p-8 animate-in fade-in duration-300 cursor-zoom-out"
        >
          <button
            onClick={() => setActiveLightboxImage(null)}
            className="absolute top-6 right-6 rounded-full bg-white/10 hover:bg-white/20 p-3 text-white border border-white/20 transition-all cursor-pointer z-50"
            aria-label="Close fullscreen view"
          >
            <X className="h-6 w-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl h-[88vh] flex items-center justify-center"
          >
            <Image
              src={activeLightboxImage}
              alt="Design screen full preview"
              fill
              sizes="100vw"
              className="object-contain drop-shadow-2xl rounded-lg"
            />
          </div>
        </div>
      )}
    </section>
  );
}
