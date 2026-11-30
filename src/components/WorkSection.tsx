"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useAudio } from "@/context/AudioContext";
import { FEATURED_PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { getLenis, scrollToTarget } from "@/lib/scroll";

/**
 * ============================================================================
 * WORK SECTION COMPONENT
 * ============================================================================
 * Minimalist editorial work showcase featuring:
 * 1. Top Bar: Section title, slide counter ("01 / 04"), and Prev/Next arrows.
 * 2. Continuous horizontal pinned scroll with high-impact project cards.
 * 3. Bottom Bar: Real-time pagination pill indicators, link to /work directory page,
 *    and continuous scroll hint.
 */
export function WorkSection() {
  const router = useRouter();
  const { playUiSound } = useAudio();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const maxTranslateXRef = useRef(0);
  const currentIndexRef = useRef(0);

  // Active slide index (0 to 3) for carousel pagination
  const [currentIndex, setCurrentIndex] = useState(0);

  // Calculated dynamic height for the pinned scroll section
  const [containerHeight, setContainerHeight] = useState<number | null>(null);

  // Mouse drag-to-scroll tracking refs
  const isDragging = useRef(false);
  const startX = useRef(0);

  /**
   * Updates track horizontal translation and current slide index based on vertical scroll
   */
  const handleScroll = useCallback(() => {
    if (!sectionRef.current || !trackRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const sectionHeight = sectionRef.current.offsetHeight;
    const windowHeight = window.innerHeight;
    const scrollableDistance = sectionHeight - windowHeight;

    if (scrollableDistance <= 0) return;

    // scrolledDistance is 0 when the top of #work hits viewport top,
    // and equals scrollableDistance when the end of the pinned section is reached
    const scrolledDistance = -rect.top;
    const progress = Math.max(0, Math.min(1, scrolledDistance / scrollableDistance));

    const maxScroll = maxTranslateXRef.current;
    const currentX = progress * maxScroll;

    trackRef.current.style.transform = `translate3d(-${currentX}px, 0, 0)`;

    // Calculate active slide index (0 to FEATURED_PROJECTS.length - 1)
    const activeIdx = Math.min(
      FEATURED_PROJECTS.length - 1,
      Math.round(progress * (FEATURED_PROJECTS.length - 1))
    );

    if (activeIdx !== currentIndexRef.current) {
      currentIndexRef.current = activeIdx;
      setCurrentIndex(activeIdx);
    }
  }, []);

  /**
   * Recalculates horizontal rail dimensions and outer container height on mount and resize
   */
  const updateMeasurements = useCallback(() => {
    if (!trackRef.current || !sectionRef.current) return;
    const trackWidth = trackRef.current.scrollWidth;
    const viewportWidth = window.innerWidth;
    const maxScroll = Math.max(0, trackWidth - viewportWidth);
    maxTranslateXRef.current = maxScroll;

    // Multiplier (1.15) gives a natural, readable pacing across projects
    const scrollableDistance = Math.round(maxScroll * 1.15);
    setContainerHeight(window.innerHeight + scrollableDistance);

    handleScroll();
  }, [handleScroll]);

  // Setup ResizeObserver and scroll listeners
  useEffect(() => {
    updateMeasurements();

    const handleWindowResize = () => {
      updateMeasurements();
    };

    window.addEventListener("resize", handleWindowResize);
    window.addEventListener("scroll", handleScroll, { passive: true });

    const lenis = getLenis();
    if (lenis && typeof lenis.on === "function") {
      lenis.on("scroll", handleScroll);
    }

    // ResizeObserver tracks dynamic font / layout adjustments
    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && trackRef.current) {
      resizeObserver = new ResizeObserver(() => {
        updateMeasurements();
      });
      resizeObserver.observe(trackRef.current);
    }

    // Convert horizontal trackpad wheel deltaX to vertical page scroll when inside pinned section
    const handleWheel = (e: WheelEvent) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionHeight = sectionRef.current.offsetHeight;
      const scrollableDistance = sectionHeight - window.innerHeight;
      if (rect.top <= 0 && rect.top >= -scrollableDistance) {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 5) {
          window.scrollBy({ top: e.deltaX, behavior: "auto" });
        }
      }
    };
    window.addEventListener("wheel", handleWheel, { passive: true });

    return () => {
      window.removeEventListener("resize", handleWindowResize);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", handleWheel);
      resizeObserver?.disconnect();
      if (lenis && typeof lenis.off === "function") {
        lenis.off("scroll", handleScroll);
      }
    };
  }, [handleScroll, updateMeasurements]);

  /**
   * Smoothly scrolls page to vertical position corresponding to requested project slide
   * @param index Target slide index
   */
  const scrollToIndex = (index: number) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const sectionHeight = sectionRef.current.offsetHeight;
    const scrollableDistance = sectionHeight - window.innerHeight;

    if (scrollableDistance <= 0) return;

    const targetProgress = index / (FEATURED_PROJECTS.length - 1);
    const targetY = sectionTop + targetProgress * scrollableDistance;

    playUiSound("hover");
    scrollToTarget(targetY, { duration: 1.0 });
  };

  /**
   * Advances to next case study or continues down into testimonials
   */
  const handleNext = () => {
    playUiSound("click");
    if (currentIndex >= FEATURED_PROJECTS.length - 1) {
      scrollToTarget("testimonials", { offset: -70, duration: 1.2 });
    } else {
      scrollToIndex(currentIndex + 1);
    }
  };

  /**
   * Returns to previous case study or continues up to clients/hero
   */
  const handlePrev = () => {
    playUiSound("click");
    if (currentIndex <= 0) {
      scrollToTarget(0, { duration: 1.2 });
    } else {
      scrollToIndex(currentIndex - 1);
    }
  };

  /**
   * Mouse drag initiates horizontal pan by scrolling the window
   */
  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("button, a")) return;
    isDragging.current = true;
    startX.current = e.pageX;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const diff = startX.current - e.pageX;
    startX.current = e.pageX;
    window.scrollBy({ top: diff * 1.2, behavior: "auto" });
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      style={{ height: containerHeight ? `${containerHeight}px` : "380vh" }}
      className="relative w-full bg-white text-zinc-900 select-none"
      aria-label="Selected Work"
    >
      {/* Sticky Full-Viewport Stage */}
      <div className="sticky top-0 h-screen h-[100dvh] w-full flex flex-col justify-between overflow-hidden pt-20 sm:pt-24 pb-5 sm:pb-6 bg-white text-zinc-900">
        
        {/* =================================================================== */}
        {/* 1. TOP HEADER: Section Title + Counter & Navigation Arrows          */}
        {/* =================================================================== */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 md:px-12 w-full shrink-0">
          <div className="flex items-center justify-between gap-4">
            <div>
              {/* Eyebrow Label matching site theme */}
              <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 dark:bg-zinc-900/80 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.22em] text-zinc-600 dark:border-white/10 dark:text-zinc-300 shadow-xs backdrop-blur-md mb-3">
                <span className="h-1.5 w-1.5 rounded-full bg-[#adff2f]" />
                Selected Work (0{FEATURED_PROJECTS.length})
              </div>

              {/* Section Headline */}
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.03em] text-primary leading-tight">
                Crafted with purpose,{" "}
                <span className="text-zinc-400 font-normal">
                  validated by data.
                </span>
              </h2>
            </div>

            {/* Navigation Controls: Slide Counter + Prev / Next Arrows */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3 py-1 font-mono text-xs text-zinc-700 shadow-2xs">
                <span className="text-zinc-950 font-bold">
                  0{currentIndex + 1}
                </span>
                <span className="text-zinc-300">/</span>
                <span className="text-zinc-500">
                  0{FEATURED_PROJECTS.length}
                </span>
              </div>

              {/* Previous Button */}
              <button
                onClick={handlePrev}
                onMouseEnter={() => playUiSound("hover")}
                aria-label="Previous case study"
                className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-black/10 bg-white text-zinc-700 shadow-2xs transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white active:scale-90"
              >
                <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>

              {/* Next Button */}
              <button
                onClick={handleNext}
                onMouseEnter={() => playUiSound("hover")}
                aria-label="Next case study"
                className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-black/10 bg-white text-zinc-700 shadow-2xs transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white active:scale-90"
              >
                <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* =================================================================== */}
        {/* 2. CENTER RAIL: HORIZONTAL CAROUSEL CARDS (PINNED SCROLL)           */}
        {/* =================================================================== */}
        <div
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className="relative z-10 w-full flex-1 min-h-0 flex items-center overflow-hidden cursor-grab active:cursor-grabbing"
        >
          <div
            ref={trackRef}
            className="flex items-center gap-6 sm:gap-8 lg:gap-10 py-3 sm:py-5 will-change-transform"
            style={{
              paddingLeft: "max(1.5rem, calc((100vw - 80rem) / 2 + 3rem))",
              paddingRight: "max(1.5rem, calc((100vw - 80rem) / 2 + 3rem))",
              transform: "translate3d(0, 0, 0)",
            }}
          >
            {FEATURED_PROJECTS.map((project, idx) => (
              <div
                key={project.id}
                className="flex-shrink-0 w-[86vw] sm:w-[72vw] md:w-[62vw] lg:w-[50vw] xl:w-[44vw] max-w-[700px] flex flex-col justify-center"
              >
                <ProjectCard
                  project={project}
                  priority={idx === 0}
                  className="w-full shadow-sm hover:shadow-2xl"
                  onOpen={(p) => {
                    playUiSound("click");
                    router.push(`/work/${p.id}`);
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* =================================================================== */}
        {/* 3. BOTTOM BAR: Pagination Indicator & Archive Modal Trigger        */}
        {/* =================================================================== */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 md:px-12 w-full flex items-center justify-between shrink-0 pt-2 pb-1">
          {/* Left: Indicator pills for active slide */}
          <div className="flex items-center gap-1.5">
            {FEATURED_PROJECTS.map((_, i) => (
              <button
                key={i}
                onClick={() => scrollToIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  currentIndex === i
                    ? "w-7 sm:w-8 bg-primary shadow-xs"
                    : "w-2 bg-black/15 hover:bg-black/35"
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>

          {/* Center: Prominent "View All Work" Link to /work directory */}
          <Link
            href="/work"
            id="light-view-all-work-btn"
            onClick={() => {
              playUiSound("click");
            }}
            onMouseEnter={() => playUiSound("hover")}
            className="group relative inline-flex items-center gap-2.5 rounded-full border border-primary/25 bg-white px-6 py-2 sm:px-7 sm:py-2.5 text-xs sm:text-sm font-bold text-zinc-950 shadow-sm backdrop-blur-xl transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white hover:scale-105 active:scale-95"
          >
            <span>View All Work</span>
            <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-mono group-hover:bg-primary-dark group-hover:text-white transition-colors">
              11+
            </span>
            <ArrowUpRight className="h-4 w-4 stroke-[2.5] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          {/* Right: Continuous scroll hint */}
          <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-zinc-500">
            <span>Scroll down to explore</span>
            <span className="text-zinc-950 font-bold">↓</span>
          </div>
        </div>

      </div>
    </section>
  );
}
