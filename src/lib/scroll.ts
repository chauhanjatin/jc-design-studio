export interface LenisInstance {
  scrollTo: (target: number | string, options?: { offset?: number; duration?: number }) => void;
  stop: () => void;
  start: () => void;
  on?: (event: string, cb: () => void) => void;
  off?: (event: string, cb: () => void) => void;
}

export function getLenis(): LenisInstance | undefined {
  if (typeof window === "undefined") return undefined;
  return (window as unknown as { lenis?: LenisInstance }).lenis;
}

/**
 * Smoothly scrolls to an element ID (e.g. "work") or numeric Y offset using Lenis when available.
 */
export function scrollToTarget(
  target: number | string,
  options: { offset?: number; duration?: number } = {}
) {
  if (typeof window === "undefined") return;

  const { offset = 0, duration = 1.1 } = options;
  const lenis = getLenis();

  if (lenis) {
    const lenisTarget =
      typeof target === "string" && !target.startsWith("#") ? `#${target}` : target;
    lenis.scrollTo(lenisTarget, { offset, duration });
    return;
  }

  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: "smooth" });
    return;
  }

  const elementId = target.replace(/^#/, "");
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
}
