"use client";

import React from "react";
import { AudioProvider } from "@/context/AudioContext";
import { SmoothScroll } from "./SmoothScroll";
import { CalendlyModal } from "./CalendlyModal";

/**
 * ============================================================================
 * PROVIDERS COMPONENT
 * ============================================================================
 * Consolidates client-side React context providers and global overlays:
 * 1. AudioProvider: manages Web Audio context, sound FX, speech synthesis, and ambient music.
 * 2. SmoothScroll: initializes Lenis inertial smooth scrolling across the entire page.
 * 3. CalendlyModal: global in-app scheduling modal triggered via `openCalendly()`.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AudioProvider>
      <SmoothScroll>
        {children}
        <CalendlyModal />
      </SmoothScroll>
    </AudioProvider>
  );
}
