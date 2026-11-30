"use client";

import React from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Download, Calendar } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CtaSection } from "@/components/CtaSection";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { useAudio } from "@/context/AudioContext";
import { openCalendly } from "@/components/CalendlyModal";
import { SITE_CONFIG } from "@/config/site";
import { scrollToTarget } from "@/lib/scroll";

export default function AboutPage() {
  const { playUiSound } = useAudio();

  const handleScrollToExperience = () => {
    playUiSound("click");
    scrollToTarget("experience", { offset: -70, duration: 1.2 });
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-white text-[#090a0f] selection:bg-primary selection:text-white">
      {/* Sticky Top Navbar */}
      <Navbar />

      <main className="flex-1 w-full pt-8 sm:pt-14">

        {/* =============================================================== */}
        {/* HERO SECTION: INNER PAGE EDITORIAL HEADER                      */}
        {/* =============================================================== */}
        <section className="relative w-full min-h-[70vh] sm:min-h-[75vh] lg:min-h-[80vh] flex flex-col justify-center py-20 sm:py-28 md:py-32 lg:py-0 select-none">
          <div className="mx-auto max-w-7xl px-4 sm:px-8 md:px-12 w-full">

            {/* Top Eyebrow Tag */}
            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 dark:bg-zinc-900/80 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.22em] text-zinc-600 dark:border-white/10 dark:text-zinc-300 shadow-xs backdrop-blur-md mb-6 sm:mb-8">
              <span className="h-1.5 w-1.5 rounded-full bg-[#adff2f]" />
              About Jatin Chauhan • Senior UX/UI Designer
            </div>

            {/* Scaled Editorial Headline */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[4rem] font-semibold tracking-[-0.03em] text-primary leading-[1.1] mb-6 sm:mb-8 max-w-5xl">
              Shaping digital products with empathy,{" "}
              <span className="text-zinc-400 font-normal">
                structural clarity, and purpose.
              </span>
            </h1>

            {/* Concise Bio Sentence */}
            <p className="text-lg sm:text-xl md:text-2xl text-zinc-600 leading-relaxed font-normal max-w-3xl mb-12 sm:mb-14">
              Senior UX/UI & Product Designer with over 13 years crafting scalable design systems,
              intuitive interfaces, and high-impact digital products across India 🇮🇳, the United Kingdom 🇬🇧, and the United States 🇺🇸.
            </p>

            {/* Horizontal Statistics Strip */}
            <div className="pt-10 sm:pt-12 pb-6 sm:pb-8 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10 max-w-4xl mb-12 sm:mb-14">
              <div className="flex flex-col">
                <span className="text-4xl sm:text-5xl font-semibold tracking-tight text-primary font-sans leading-none">
                  13+
                </span>
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-500 mt-3 font-medium">
                  Years Craft
                </span>
              </div>

              <div className="flex flex-col sm:border-l sm:border-black/[0.08] sm:pl-10">
                <span className="text-4xl sm:text-5xl font-semibold tracking-tight text-primary font-sans leading-none">
                  7
                </span>
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-500 mt-3 font-medium">
                  Industry Roles
                </span>
              </div>

              <div className="flex flex-col sm:border-l sm:border-black/[0.08] sm:pl-10">
                <span className="text-4xl sm:text-5xl font-semibold tracking-tight text-primary font-sans leading-none">
                  50+
                </span>
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-500 mt-3 font-medium">
                  Shipped Products
                </span>
              </div>

              <div className="flex flex-col sm:border-l sm:border-black/[0.08] sm:pl-10">
                <span className="text-4xl sm:text-5xl font-semibold tracking-tight text-primary font-sans leading-none">
                  3
                </span>
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-500 mt-3 font-medium">
                  Global Markets
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <a
                href={SITE_CONFIG.resumeUrl}
                download="Jatin-Chauhan-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  playUiSound("click");
                }}
                onMouseEnter={() => playUiSound("hover")}
                className="group flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-xs sm:text-sm font-semibold text-white shadow-md shadow-primary/20 transition-all hover:bg-primary-hover active:scale-95 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
                <span>Download Resume</span>
              </a>

              <button
                onClick={handleScrollToExperience}
                onMouseEnter={() => playUiSound("hover")}
                className="group flex items-center gap-2 rounded-full border border-black/15 bg-white px-6 py-3.5 text-xs sm:text-sm font-medium text-zinc-800 transition-all hover:border-black/30 hover:bg-zinc-50 active:scale-95 cursor-pointer"
              >
                <span>View Experience</span>
                <ArrowDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  playUiSound("click");
                  openCalendly({ source: "about" });
                }}
                onMouseEnter={() => playUiSound("hover")}
                className="group flex items-center gap-2 rounded-full border border-black/15 bg-white px-6 py-3.5 text-xs sm:text-sm font-medium text-zinc-800 transition-all hover:border-primary/40 hover:text-primary hover:bg-zinc-50 active:scale-95 cursor-pointer"
              >
                <Calendar className="h-3.5 w-3.5 text-primary transition-transform duration-200 group-hover:scale-110" />
                <span>Book a Call</span>
              </button>

              <Link
                href="/contact"
                onMouseEnter={() => playUiSound("hover")}
                className="group flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-6 py-3.5 text-xs sm:text-sm font-medium text-zinc-800 transition-all hover:border-black/30 hover:bg-zinc-50 active:scale-95"
              >
                <span>Get in touch</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

          </div>
        </section>

        {/* =============================================================== */}
        {/* EXPERIENCE SECTION (Matching attached image faithfully)         */}
        {/* =============================================================== */}
        <ExperienceTimeline defaultSort="screenshot" />

      </main>

      {/* =============================================================== */}
      {/* PRE-FOOTER CALL TO ACTION                                       */}
      {/* =============================================================== */}
      <CtaSection />

      {/* Global Contact Footer */}
      <Footer />
    </div>
  );
}
