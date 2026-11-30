"use client";

import React from "react";
import Image from "next/image";
import { useAudio } from "@/context/AudioContext";

interface Client {
  name: string;
  category: string;
  logo: string;
}

const CLIENTS: Client[] = [
  { name: "CogentShift", category: "Technology", logo: "/images/clients/cogentshift.webp" },
  { name: "Demysti5", category: "Consulting", logo: "/images/clients/demysti5.webp" },
  { name: "Instant Smiles", category: "Healthcare", logo: "/images/clients/instantsmile.webp" },
  { name: "Youniverse Home Care", category: "Healthcare", logo: "/images/clients/youniversalhomecare.webp" },
  { name: "Arouzed", category: "Lifestyle", logo: "/images/clients/arouzed.webp" },
  { name: "UniqLearn", category: "EdTech", logo: "/images/clients/uniqlearn.png" },
  { name: "LearnBud AI", category: "Artificial Intelligence", logo: "/images/clients/learnbud.png" },
  { name: "Workiesta", category: "Productivity", logo: "/images/clients/wokista.png" },
  { name: "Voicing AI", category: "Voice AI", logo: "/images/clients/voicingai.png" },
  { name: "Integrative Dermatology", category: "Medical Aesthetics", logo: "/images/clients/dermatology.png" },
  { name: "Trudentz", category: "Dental Care", logo: "/images/clients/trudentz.png" },
  { name: "Salviali", category: "Wellness & Medicine", logo: "/images/clients/salviali.png" },
];

export function TrustedClientsSection() {
  const { playUiSound } = useAudio();

  return (
    <section
      id="clients"
      className="relative w-full py-16 sm:py-20 overflow-hidden bg-black/[0.015] dark:bg-white/[0.01] select-none"
      aria-label="Trusted Clients"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 md:px-12 mb-8 sm:mb-12">
        <div className="flex flex-col items-center text-center">
          {/* Eyebrow Label matching site theme */}
          <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 dark:bg-zinc-900/80 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.22em] text-zinc-600 dark:border-white/10 dark:text-zinc-300 shadow-xs backdrop-blur-md mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[#adff2f]" />
            Trusted Clients
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-zinc-950 dark:text-white">
            Trusted by Ambitious Brands & Startups
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 max-w-lg">
            Collaborating with industry pioneers to craft memorable digital experiences. Hover over any logo to reveal its brand colors.
          </p>
        </div>
      </div>

      {/* Infinite Logo Marquee Track with edge fade mask */}
      <div className="relative w-full overflow-hidden marquee-wrapper mask-edge-fade">
        <div className="flex w-max">
          {/* First Group */}
          <div className="animate-logo-scroll flex shrink-0 items-center gap-4 sm:gap-6 md:gap-8 pr-4 sm:pr-6 md:pr-8">
            {CLIENTS.map((client, idx) => (
              <div
                key={`group1-${client.name}-${idx}`}
                className="client-item group relative flex h-16 w-32 sm:h-20 sm:w-40 md:w-44 shrink-0 items-center justify-center rounded-2xl border border-transparent px-2 sm:px-3 py-2 transition-all duration-300 hover:border-black/5 hover:bg-black/[0.02] dark:hover:border-white/10 dark:hover:bg-white/[0.03]"
                onMouseEnter={() => playUiSound("hover")}
                title={client.name}
              >
                <Image
                  src={client.logo}
                  alt={`${client.name} logo`}
                  width={200}
                  height={64}
                  className="client-logo max-h-10 sm:max-h-13 md:max-h-14 max-w-[140px] sm:max-w-[175px] md:max-w-[190px] w-auto h-auto object-contain pointer-events-none"
                />
              </div>
            ))}
          </div>

          {/* Second Duplicate Group for seamless infinite looping */}
          <div
            aria-hidden="true"
            className="animate-logo-scroll flex shrink-0 items-center gap-4 sm:gap-6 md:gap-8 pr-4 sm:pr-6 md:pr-8"
          >
            {CLIENTS.map((client, idx) => (
              <div
                key={`group2-${client.name}-${idx}`}
                className="client-item group relative flex h-16 w-32 sm:h-20 sm:w-40 md:w-44 shrink-0 items-center justify-center rounded-2xl border border-transparent px-2 sm:px-3 py-2 transition-all duration-300 hover:border-black/5 hover:bg-black/[0.02] dark:hover:border-white/10 dark:hover:bg-white/[0.03]"
                onMouseEnter={() => playUiSound("hover")}
                title={client.name}
              >
                <Image
                  src={client.logo}
                  alt={`${client.name} logo`}
                  width={200}
                  height={64}
                  className="client-logo max-h-10 sm:max-h-13 md:max-h-14 max-w-[140px] sm:max-w-[175px] md:max-w-[190px] w-auto h-auto object-contain pointer-events-none"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
