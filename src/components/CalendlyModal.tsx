"use client";

import React, {
  useEffect,
  useState,
  useRef,
  useCallback,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import Script from "next/script";
import { X, ExternalLink, Calendar, Loader2, CheckCircle2 } from "lucide-react";
import { useAudio } from "@/context/AudioContext";
import { SITE_CONFIG } from "@/config/site";
import { getLenis } from "@/lib/scroll";

export interface OpenCalendlyOptions {
  url?: string;
  prefill?: {
    name?: string;
    email?: string;
  };
  source?: string;
}

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (options: {
        url: string;
        parentElement: HTMLElement;
        prefill?: {
          name?: string;
          email?: string;
        };
        utm?: Record<string, string>;
      }) => void;
      initPopupWidget?: (options: { url: string }) => void;
      closePopupWidget?: () => void;
    };
  }
}

const emptySubscribe = () => () => { };

/**
 * Global helper to trigger the Calendly modal from anywhere in the app.
 */
export function openCalendly(options?: OpenCalendlyOptions) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent<OpenCalendlyOptions>("open-calendly", { detail: options })
    );
  }
}

interface CalendlyModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  url?: string;
}

export const DEFAULT_CALENDLY_URL = SITE_CONFIG.calendlyUrl;

/**
 * Builds a clean Calendly embed URL with theme colors and optional prefill details.
 */
function buildCalendlyEmbedUrl(
  baseUrl: string,
  options?: {
    hostname?: string;
    prefill?: OpenCalendlyOptions["prefill"];
    forWidgetScript?: boolean;
  }
): string {
  try {
    const parsed = new URL(baseUrl);
    if (!options?.forWidgetScript) {
      if (options?.hostname) {
        parsed.searchParams.set("embed_domain", options.hostname);
      }
      parsed.searchParams.set("embed_type", "Inline");
    }
    parsed.searchParams.set("hide_landing_page_details", "0");
    parsed.searchParams.set("hide_gdpr_banner", "1");
    parsed.searchParams.set("primary_color", "210124");
    parsed.searchParams.set("text_color", "090a0f");
    parsed.searchParams.set("background_color", "ffffff");

    if (options?.prefill?.name?.trim()) {
      parsed.searchParams.set("name", options.prefill.name.trim());
    }
    if (options?.prefill?.email?.trim()) {
      parsed.searchParams.set("email", options.prefill.email.trim());
    }

    return parsed.toString();
  } catch {
    return baseUrl;
  }
}

/**
 * ============================================================================
 * CALENDLY BOOKING MODAL
 * ============================================================================
 * Global in-app scheduling modal powered by Calendly (https://calendly.com).
 * Features:
 * - Mounted via React portal to `document.body` so sticky/blur headers never clip it.
 * - Uses Calendly's official `widget.js` (`initInlineWidget`) with clean iframe fallback.
 * - Listens to Calendly `postMessage` events (`calendly.event_scheduled`, etc.).
 * - Pauses Lenis smooth scroll while open and ensures full iframe interactivity.
 * - Keyboard (Esc) and backdrop dismissal with Web Audio micro-feedback.
 */
export function CalendlyModal({
  isOpen: controlledIsOpen,
  onClose: controlledOnClose,
  url = DEFAULT_CALENDLY_URL,
}: CalendlyModalProps) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const [activeOptions, setActiveOptions] = useState<OpenCalendlyOptions | undefined>();
  const [isLoading, setIsLoading] = useState(true);
  const [showFallbackHint, setShowFallbackHint] = useState(false);
  const [isScheduled, setIsScheduled] = useState(false);
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [useIframeFallback, setUseIframeFallback] = useState(false);

  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const { playUiSound } = useAudio();
  const widgetContainerRef = useRef<HTMLDivElement>(null);

  const isControlled = controlledIsOpen !== undefined;
  const isOpen = isControlled ? controlledIsOpen : internalIsOpen;
  const resolvedBaseUrl = activeOptions?.url || url || DEFAULT_CALENDLY_URL;
  const hasCalendlyWidget =
    scriptLoaded ||
    (isClient && typeof window !== "undefined" && Boolean(window.Calendly?.initInlineWidget));

  const resetModalState = useCallback(() => {
    setIsLoading(true);
    setShowFallbackHint(false);
    setIsScheduled(false);
    setUseIframeFallback(false);
  }, []);

  const handleClose = useCallback(() => {
    playUiSound("click");
    resetModalState();
    if (isControlled && controlledOnClose) {
      controlledOnClose();
    } else {
      setInternalIsOpen(false);
    }
  }, [controlledOnClose, isControlled, playUiSound, resetModalState]);

  // Listen to global open-calendly events from anywhere in the app
  useEffect(() => {
    const handleOpenEvent = (event: Event) => {
      const customEvent = event as CustomEvent<OpenCalendlyOptions | undefined>;
      setActiveOptions(customEvent.detail);
      resetModalState();
      if (!isControlled) {
        setInternalIsOpen(true);
      }
    };

    window.addEventListener("open-calendly", handleOpenEvent);
    return () => window.removeEventListener("open-calendly", handleOpenEvent);
  }, [isControlled, resetModalState]);

  // Lock background scroll & pause Lenis while modal is open
  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    const lenis = getLenis();
    lenis?.stop();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    const hintTimer = window.setTimeout(() => {
      setShowFallbackHint(true);
    }, 5000);

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
      window.clearTimeout(hintTimer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleClose]);

  // Listen to Calendly postMessage events (loaded, date selected, scheduled)
  useEffect(() => {
    if (!isOpen) return;

    const handleCalendlyMessage = (e: MessageEvent) => {
      if (e.origin !== "https://calendly.com") return;
      const eventName = e.data?.event;
      if (typeof eventName !== "string" || !eventName.startsWith("calendly.")) {
        return;
      }

      if (
        eventName === "calendly.profile_page_viewed" ||
        eventName === "calendly.event_type_viewed" ||
        eventName === "calendly.page_height"
      ) {
        setIsLoading(false);
      }

      if (eventName === "calendly.event_scheduled") {
        setIsScheduled(true);
        playUiSound("chime");
      }
    };

    window.addEventListener("message", handleCalendlyMessage);
    return () => window.removeEventListener("message", handleCalendlyMessage);
  }, [isOpen, playUiSound]);

  // Initialize official Calendly inline widget when open & script ready; fallback to iframe otherwise
  useEffect(() => {
    if (!isOpen) return;

    const container = widgetContainerRef.current;
    if (!container) return;

    if (typeof window !== "undefined" && window.Calendly?.initInlineWidget) {
      container.innerHTML = "";

      const widgetUrl = buildCalendlyEmbedUrl(resolvedBaseUrl, {
        forWidgetScript: true,
        prefill: activeOptions?.prefill,
      });

      window.Calendly.initInlineWidget({
        url: widgetUrl,
        parentElement: container,
        prefill: activeOptions?.prefill,
      });

      const iframe = container.querySelector("iframe");
      if (iframe) {
        iframe.classList.add("calendly-embed-frame");
        iframe.addEventListener("load", () => setIsLoading(false), { once: true });
      }
      return;
    }

    // If widget.js hasn't loaded within 1.5s (e.g. blocked or offline), render direct iframe
    const fallbackTimer = window.setTimeout(() => {
      if (!window.Calendly?.initInlineWidget) {
        setUseIframeFallback(true);
      }
    }, 1500);

    return () => window.clearTimeout(fallbackTimer);
  }, [isOpen, scriptLoaded, resolvedBaseUrl, activeOptions]);

  const directUrl = resolvedBaseUrl;
  const fallbackEmbedUrl = buildCalendlyEmbedUrl(resolvedBaseUrl, {
    hostname: isClient ? window.location.hostname : "",
    prefill: activeOptions?.prefill,
    forWidgetScript: false,
  });

  const modalContent = isOpen ? (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="calendly-modal-title"
      data-lenis-prevent
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 md:p-6 bg-black/60 backdrop-blur-md animate-in fade-in duration-200"
      onClick={handleClose}
    >
      <div
        data-lenis-prevent
        className="relative flex flex-col w-full max-w-4xl h-[90vh] max-h-[820px] rounded-3xl bg-white text-zinc-900 border border-black/10 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-black/[0.08] bg-zinc-50/75 shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary shrink-0">
              {isScheduled ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              ) : (
                <Calendar className="h-5 w-5" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2
                  id="calendly-modal-title"
                  className="text-base sm:text-lg font-bold tracking-tight text-zinc-950"
                >
                  {isScheduled ? "Call Scheduled" : "Book a Call"}
                </h2>
                {isScheduled ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-mono text-emerald-800">
                    <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                    <span>Confirmed on Calendly</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-50 px-2 py-0.5 text-[10px] font-mono text-emerald-800">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Live Scheduling</span>
                  </span>
                )}
              </div>
              <p className="text-xs text-zinc-500 mt-0.5">
                {isScheduled
                  ? "A calendar invite has been sent to your email. Looking forward to speaking with you."
                  : "Select an available slot for a 30-minute design intro & strategy session"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={directUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                playUiSound("click");
              }}
              onMouseEnter={() => playUiSound("hover")}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-700 hover:text-black hover:border-black/25 transition-all shadow-2xs"
              title="Open directly in Calendly"
            >
              <span>Open in new tab</span>
              <ExternalLink className="h-3 w-3" />
            </a>

            <button
              type="button"
              onClick={handleClose}
              onMouseEnter={() => playUiSound("hover")}
              aria-label="Close modal"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-zinc-600 hover:text-black hover:bg-zinc-100 transition-colors shadow-2xs cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Modal Body / Calendly Embed */}
        <div
          data-lenis-prevent
          className="relative flex-1 w-full bg-white overflow-hidden"
        >
          {isLoading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white z-10 text-zinc-500 px-6 text-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <span className="font-mono text-xs tracking-wider uppercase text-zinc-400">
                Loading Calendly slots...
              </span>
              {showFallbackHint && (
                <a
                  href={directUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playUiSound("click")}
                  className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-zinc-50 px-4 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-100 transition-colors"
                >
                  <span>Taking too long? Open Calendly directly</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          )}

          {/* Official Calendly Inline Widget Container */}
          <div
            ref={widgetContainerRef}
            className="calendly-inline-widget w-full h-full"
            style={{ minWidth: "320px", height: "100%" }}
          />

          {/* Fallback Direct Iframe if widget.js is blocked or still loading */}
          {!hasCalendlyWidget && useIframeFallback && (
            <iframe
              src={fallbackEmbedUrl}
              width="100%"
              height="100%"
              title="Schedule a Call with Jatin Chauhan"
              className="calendly-embed-frame absolute inset-0 w-full h-full border-0"
              onLoad={() => setIsLoading(false)}
            />
          )}
        </div>

        {/* Footer Note */}
        <div className="px-5 py-2.5 bg-zinc-50 border-t border-black/[0.06] flex items-center justify-between gap-3 text-[11px] font-mono text-zinc-500 shrink-0">
          <span>IST (UTC+5:30) • Automatic timezone detection</span>
          <a
            href={directUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playUiSound("click")}
            className="text-primary hover:underline font-medium shrink-0"
          >
            Direct Calendly Link →
          </a>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="lazyOnload"
        onLoad={() => setScriptLoaded(true)}
      />
      {isClient && modalContent ? createPortal(modalContent, document.body) : null}
    </>
  );
}
