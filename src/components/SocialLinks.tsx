"use client";

import React from "react";
import { useAudio } from "@/context/AudioContext";
import { SITE_CONFIG } from "@/config/site";

interface SocialLinksProps {
  size?: "sm" | "md";
  className?: string;
}

/**
 * Shared social media icon links (LinkedIn, Dribbble, Instagram, Behance).
 * URLs are configured centrally in `src/config/site.ts`.
 */
export function SocialLinks({ size = "sm", className = "" }: SocialLinksProps) {
  const { playUiSound } = useAudio();
  const iconSize = size === "md" ? "w-5 h-5" : "w-4 h-4";
  const strokeWidth = size === "md" ? 1.7 : 1.8;

  const linkClass =
    size === "md"
      ? "hover:text-primary transition-all duration-200 hover:scale-110"
      : "hover:text-zinc-950 transition-all duration-200 hover:scale-110 p-1";

  return (
    <div className={`flex items-center ${className}`}>
      {/* LinkedIn */}
      <a
        href={SITE_CONFIG.socials.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => playUiSound("click")}
        onMouseEnter={() => playUiSound("hover")}
        aria-label="LinkedIn"
        title="LinkedIn"
        className={linkClass}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={iconSize}
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" />
          <line x1="7.5" y1="10.5" x2="7.5" y2="16.5" />
          <circle cx="7.5" cy="7.2" r="1" fill="currentColor" stroke="none" />
          <path d="M11.5 16.5v-6" />
          <path d="M11.5 13.2c0-1.4 1-2.2 2.3-2.2 1.3 0 2.2.8 2.2 2.2v3.3" />
        </svg>
      </a>

      {/* Dribbble */}
      <a
        href={SITE_CONFIG.socials.dribbble}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => playUiSound("click")}
        onMouseEnter={() => playUiSound("hover")}
        aria-label="Dribbble"
        title="Dribbble"
        className={linkClass}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={iconSize}
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
          <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
          <path d="M8.5 2.5c4.77 5.75 6.64 11.23 7.73 19" />
        </svg>
      </a>

      {/* Instagram */}
      <a
        href={SITE_CONFIG.socials.instagram}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => playUiSound("click")}
        onMouseEnter={() => playUiSound("hover")}
        aria-label="Instagram"
        title="Instagram"
        className={linkClass}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={iconSize}
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      </a>

      {/* Behance */}
      <a
        href={SITE_CONFIG.socials.behance}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => playUiSound("click")}
        onMouseEnter={() => playUiSound("hover")}
        aria-label="Behance"
        title="Behance"
        className={linkClass}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={iconSize}
        >
          <path d="M3 7h5.2a2.4 2.4 0 0 1 0 4.8H3V7Z" />
          <path d="M3 11.8h5.6a2.6 2.6 0 0 1 0 5.2H3v-5.2Z" />
          <path d="M15.2 8.2h4.6" />
          <path d="M21 14a3.3 3.3 0 1 0-1.1 2.4" />
          <path d="M14.4 14H21" />
        </svg>
      </a>
    </div>
  );
}
