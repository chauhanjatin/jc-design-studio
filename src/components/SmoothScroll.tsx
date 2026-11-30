"use client";

import React, { useEffect, useRef } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * ============================================================================
 * SMOOTH SCROLL COMPONENT (LENIS WRAPPER)
 * ============================================================================
 * Provides silky, momentum-based inertial scrolling across the entire document.
 * 
 * Key configuration parameters:
 * - lerp (0.055): Produces elastic gliding and smooth spring deceleration.
 * - wheelMultiplier (1.2): Responsive mouse wheel notch translation.
 * - touchMultiplier (1.8): Enhanced touch glide on trackpads and mobile.
 * - autoRaf (true): Uses native requestAnimationFrame loop.
 * - Exposes `window.lenis` globally so navigation buttons and links can call
 *   `window.lenis.scrollTo(target, options)` programmatically.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis with elastic inertia momentum settings
    const lenis = new Lenis({
      lerp: 0.055,                 // Elastic gliding & spring deceleration
      wheelMultiplier: 1.2,        // Responsive touch to mouse wheel
      touchMultiplier: 1.8,        // Touch multiplier for trackpads
      syncTouch: true,             // Smooth inertia on touch / trackpads
      syncTouchLerp: 0.075,
      touchInertiaExponent: 1.7,
      autoRaf: true,               // Native requestAnimationFrame loop
      respectReducedMotion: false, // Ensures smoothing is preserved across devices
      infinite: false,
    });

    lenisRef.current = lenis;

    // Expose lenis instance globally for navigation scroll calls
    (window as unknown as { lenis?: Lenis }).lenis = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
      delete (window as unknown as { lenis?: Lenis }).lenis;
    };
  }, []);

  return <>{children}</>;
}
