"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Calendar } from "lucide-react";
import { useAudio } from "@/context/AudioContext";
import { openCalendly } from "@/components/CalendlyModal";
import { SITE_CONFIG } from "@/config/site";
import { scrollToTarget } from "@/lib/scroll";

/**
 * Editorial landing hero with intro copy, primary CTAs, and portrait card.
 */
export function Hero() {
  const { playUiSound } = useAudio();

  const handleScrollToWork = () => {
    playUiSound("click");
    scrollToTarget("work", { offset: -70, duration: 1.2 });
  };

  return (
    <section className="relative w-full min-h-[calc(100vh-5rem)] flex items-center justify-center bg-white py-12 sm:py-20 lg:py-28 select-none">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 md:px-12 w-full">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Copy & Actions */}
          <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col items-start justify-center text-left">
            <div
              className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 dark:bg-zinc-900/80 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.22em] text-zinc-600 dark:border-white/10 dark:text-zinc-300 shadow-xs backdrop-blur-md mb-6 hero-fade-up"
              style={{ animationDelay: "50ms" }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#adff2f]" />
              {SITE_CONFIG.personName} • {SITE_CONFIG.role}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-[-0.03em] text-primary leading-[1.08] mb-6">
              <span className="block hero-fade-up" style={{ animationDelay: "160ms" }}>
                Designing digital products
              </span>
              <span
                className="block text-zinc-400 font-normal mt-1.5 sm:mt-2 hero-fade-up"
                style={{ animationDelay: "300ms" }}
              >
                with clarity, precision, and purpose.
              </span>
            </h1>

            <p
              className="text-base sm:text-lg text-zinc-600 leading-relaxed mb-10 max-w-xl font-normal hero-fade-up"
              style={{ animationDelay: "440ms" }}
            >
              Over 13 years crafting scalable design systems, intuitive web apps, and thoughtful digital products
              for fast-moving SaaS, healthcare, and AI teams. Based in India, working worldwide.
            </p>

            <div
              className="flex flex-wrap items-center gap-4 sm:gap-5 hero-fade-up"
              style={{ animationDelay: "560ms" }}
            >
              <button
                id="minimal-hero-view-work-btn"
                onClick={handleScrollToWork}
                onMouseEnter={() => playUiSound("hover")}
                className="group flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-white transition-all duration-200 hover:bg-primary-hover hover:shadow-lg hover:shadow-primary/25 active:scale-95 shadow-md shadow-primary/20 cursor-pointer"
              >
                <span>Selected Work</span>
                <ArrowDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
              </button>

              <button
                id="minimal-hero-book-call-btn"
                type="button"
                onClick={() => {
                  playUiSound("click");
                  openCalendly({ source: "hero" });
                }}
                onMouseEnter={() => playUiSound("hover")}
                className="group inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-5 py-3 text-sm font-medium text-zinc-900 transition-all duration-200 hover:border-primary/40 hover:text-primary hover:bg-zinc-50 active:scale-95 shadow-2xs cursor-pointer"
              >
                <Calendar className="h-4 w-4 text-primary transition-transform duration-200 group-hover:scale-110" />
                <span>Book a Call</span>
              </button>

              <Link
                id="minimal-hero-contact-btn"
                href="/contact"
                onClick={() => playUiSound("click")}
                onMouseEnter={() => playUiSound("hover")}
                className="group flex items-center gap-1.5 text-sm font-medium text-zinc-900 hover:text-primary transition-colors cursor-pointer"
              >
                <span>Get in touch</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Studio Portrait */}
          <div className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[360px] sm:max-w-[400px] lg:max-w-[440px] flex flex-col items-center">
              <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-black/8 bg-zinc-50 shadow-[0_20px_50px_rgba(0,0,0,0.05)] transition-all duration-300 hover:border-black/15">
                <div className="relative h-full w-full">
                  <Image
                    src="/images/jatin.jpg"
                    alt={`${SITE_CONFIG.personName} Portrait`}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 440px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
