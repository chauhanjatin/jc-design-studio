"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";

function subscribePointerMedia(callback: () => void) {
  const mediaQuery = window.matchMedia("(pointer: fine)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getPointerMediaSnapshot() {
  return window.matchMedia("(pointer: fine)").matches;
}

/**
 * Dual-tier desktop custom cursor (precision dot + interpolated elastic ring).
 * Automatically disabled on touch devices via `(pointer: fine)` media query.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const rafId = useRef<number | null>(null);

  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  const isPointerDevice = useSyncExternalStore(
    subscribePointerMedia,
    getPointerMediaSnapshot,
    () => false
  );

  useEffect(() => {
    if (!isPointerDevice) return;

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };

      if (!isVisible) {
        setIsVisible(true);
        ringPos.current = { x: e.clientX, y: e.clientY };
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      if (target) {
        const interactive = target.closest(
          'a, button, input, textarea, select, [role="button"], [data-cursor="hover"], .cursor-pointer'
        );
        setIsHovered(!!interactive);
      }
    };

    const onMouseDown = () => setIsClicked(true);
    const onMouseUp = () => setIsClicked(false);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    const render = () => {
      const ease = 0.18;
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * ease;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * ease;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }

      rafId.current = requestAnimationFrame(render);
    };

    rafId.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [isPointerDevice, isVisible]);

  if (!isPointerDevice) return null;

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      aria-hidden="true"
    >
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-zinc-950 dark:bg-white shadow-[0_0_10px_rgba(0,0,0,0.2)] transition-transform duration-75 will-change-transform"
        style={{
          transform: "translate3d(-100px, -100px, 0)",
          transformOrigin: "center center",
          scale: isClicked ? "0.6" : isHovered ? "1.4" : "1",
        }}
      />

      <div
        ref={ringRef}
        className="fixed top-0 left-0 -ml-5 -mt-5 h-10 w-10 rounded-full will-change-transform transition-[width,height,margin,border-color,background-color] duration-300 ease-out"
        style={{
          transform: "translate3d(-100px, -100px, 0)",
          transformOrigin: "center center",
        }}
      >
        <div
          className={`h-full w-full rounded-full border transition-all duration-300 ease-out ${
            isHovered
              ? "scale-140 border-primary/40 bg-primary/[0.08] backdrop-blur-[1px] shadow-[0_0_20px_rgba(33,1,36,0.12)]"
              : isClicked
              ? "scale-75 border-zinc-950/50 bg-zinc-950/15"
              : "scale-100 border-zinc-900/25 bg-zinc-900/[0.02]"
          }`}
        />
      </div>
    </div>
  );
}
