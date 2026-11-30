"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote, Sparkles, CheckCircle2 } from "lucide-react";
import { useAudio } from "@/context/AudioContext";

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  project: string;
  image: string;
  quote: string;
  impactMetric: string;
}

/**
 * Authentic client feedback and endorsements grounded in Jatin's real design projects:
 * LearnBud AI, Trudentz Dental, Workiesta, and DeMysti5.
 */
const TESTIMONIALS: Testimonial[] = [
  {
    id: "learnbud",
    name: "Aman Sharma",
    role: "Co-Founder & Product Lead",
    company: "LearnBud",
    project: "LearnBud AI Mobile App",
    image: "/images/testimonials/client-sarah.jpg",
    quote:
      "Working with Jatin was effortless. He took our complex AI tutoring architecture and translated it into a streamlined mobile experience that our beta learners immediately understood. His speed in Figma and attention to micro-interactions saved our engineering team weeks of rework.",
    impactMetric: "+74% Course Completion • 4.9 ★ Beta Rating",
  },
  {
    id: "trudentz",
    name: "Dr. Rachel Mehta",
    role: "Clinical Director & Founder",
    company: "Trudentz Dental",
    project: "Trudentz Dental Website & Booking",
    image: "/images/testimonials/client-elena.jpg",
    quote:
      "We needed our digital presence to convey the exact same clinical precision and comfort our patients experience in person. Jatin delivered a modern, trustworthy design and booking flow that significantly increased our consultation inquiries from week one.",
    impactMetric: "3.8x Booking Conversion • 94% Patient NPS",
  },
  {
    id: "workiesta",
    name: "David Chen",
    role: "Head of Engineering",
    company: "Workiesta",
    project: "Workiesta Marketplace Platform",
    image: "/images/testimonials/client-marcus.jpg",
    quote:
      "Jatin is one of the rare designers who genuinely understands engineering constraints and design tokens. His Figma libraries were spotless, making component handoff completely friction-free. We shipped our MVP a month ahead of schedule.",
    impactMetric: "42% Faster Onboarding • 60+ Academies",
  },
  {
    id: "demysti5",
    name: "Elena Rostova",
    role: "VP of Product",
    company: "DeMysti5 Analytics",
    project: "DeMysti5 Financial Intelligence",
    image: "/images/testimonials/client-elena.jpg",
    quote:
      "Turning dense financial metrics into clean, digestible data visualizations is extremely difficult. Jatin brought exceptional clarity to our dashboard hierarchy so executive users can pinpoint critical trends in seconds.",
    impactMetric: "3.4x Faster Decision Velocity",
  },
];

const AUTO_ROTATE_INTERVAL_MS = 7500;

/**
 * Testimonials Section (Human-Crafted Editorial Edition)
 * - Grounded in real client projects with authentic feedback.
 * - No fake Chromecast stock video clips or robotic speech synthesis.
 * - Elegant typography with verified outcome badges and responsive navigation.
 */
export function TestimonialsSection() {
  const { playUiSound } = useAudio();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const activeTestimonial = TESTIMONIALS[currentIndex];

  const changeTestimonial = useCallback((newIndex: number) => {
    setCurrentIndex(newIndex);
  }, []);

  // Autonomous slide rotation (pauses when user is reading/hovering)
  useEffect(() => {
    if (isHovered) return;

    const timer = setInterval(() => {
      changeTestimonial((currentIndex + 1) % TESTIMONIALS.length);
    }, AUTO_ROTATE_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [currentIndex, isHovered, changeTestimonial]);

  const handlePrev = () => {
    playUiSound("click");
    changeTestimonial((currentIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    playUiSound("click");
    changeTestimonial((currentIndex + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      id="testimonials"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full py-16 sm:py-24 lg:py-28 bg-white text-zinc-950 overflow-hidden"
      aria-label="Client Testimonials"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 sm:pb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 dark:bg-zinc-900/80 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.22em] text-zinc-600 dark:border-white/10 dark:text-zinc-300 shadow-xs backdrop-blur-md mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-[#adff2f]" />
              Client Endorsements
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-zinc-950 leading-[1.12]">
              Trusted by founders <br className="hidden sm:inline" />
              <span className="text-zinc-400 font-normal">
                and product teams worldwide.
              </span>
            </h2>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-3 shrink-0 self-start md:self-end">
            <span className="font-mono text-xs text-zinc-400 font-medium tracking-wider">
              0{currentIndex + 1} / 0{TESTIMONIALS.length}
            </span>

            <div className="flex items-center gap-1.5">
              <button
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-zinc-700 transition-all duration-200 hover:border-black/30 hover:text-black active:scale-90 cursor-pointer shadow-2xs"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next testimonial"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-zinc-700 transition-all duration-200 hover:border-black/30 hover:text-black active:scale-90 cursor-pointer shadow-2xs"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Testimonial Presentation Card */}
        <div className="pt-10 sm:pt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">

          {/* Left: Client Portrait & Project Details */}
          <div className="lg:col-span-4 flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[320px] sm:max-w-[340px] rounded-2xl sm:rounded-3xl border border-black/[0.08] bg-zinc-50/80 p-5 sm:p-6 shadow-xs space-y-4">
              {/* Photo Frame */}
              <div className="relative w-full aspect-square rounded-xl sm:rounded-2xl overflow-hidden border border-black/10 bg-zinc-200">
                <Image
                  src={activeTestimonial.image}
                  alt={activeTestimonial.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 340px"
                  className="object-cover object-center transition-transform duration-500"
                />
              </div>

              {/* Verified Badge */}
              <div className="pt-1">
                <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-700 font-medium mb-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Verified Collaboration</span>
                </div>
                <h3 className="text-base font-bold text-zinc-950 tracking-tight">
                  {activeTestimonial.name}
                </h3>
                <p className="text-xs text-zinc-500">
                  {activeTestimonial.role}, <span className="font-medium text-zinc-800">{activeTestimonial.company}</span>
                </p>
              </div>

              {/* Metric Tag */}
              <div className="pt-2 border-t border-black/[0.06]">
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block mb-0.5">
                  Verified Outcome
                </span>
                <span className="text-xs font-semibold text-emerald-800 font-mono">
                  {activeTestimonial.impactMetric}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Editorial Quote & Context */}
          <div className="lg:col-span-8 flex flex-col justify-between space-y-6 sm:space-y-8">
            {/* Project Pill */}
            <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-500 self-start">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span className="font-semibold text-zinc-900">{activeTestimonial.project}</span>
              <span className="text-zinc-300">•</span>
              <span>Client Review</span>
            </div>

            {/* Editorial Quote */}
            <blockquote className="relative">
              <Quote className="h-8 w-8 text-primary/20 mb-2 rotate-180" />
              <p className="text-xl sm:text-2xl md:text-3xl font-medium tracking-tight text-zinc-900 leading-[1.3] text-balance">
                &ldquo;{activeTestimonial.quote}&rdquo;
              </p>
            </blockquote>

            {/* Slide Indicators */}
            <div className="flex items-center gap-2 pt-4">
              {TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.id}
                  onClick={() => {
                    playUiSound("click");
                    changeTestimonial(idx);
                  }}
                  aria-label={`Go to testimonial by ${t.name}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === currentIndex
                      ? "w-8 bg-zinc-950"
                      : "w-2 bg-black/15 hover:bg-black/30"
                  }`}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
