"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Copy, Check, ArrowUpRight, FileText, Calendar } from "lucide-react";
import { useAudio } from "@/context/AudioContext";
import { openCalendly } from "@/components/CalendlyModal";
import { SITE_CONFIG } from "@/config/site";
import { SocialLinks } from "@/components/SocialLinks";

interface FooterProps {
  brandName?: string;
  contactEmail?: string;
  className?: string;
}

export function Footer({
  brandName = SITE_CONFIG.personName,
  contactEmail = SITE_CONFIG.email,
  className = "",
}: FooterProps) {
  const { playUiSound } = useAudio();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(contactEmail);
    setCopied(true);
    playUiSound("click");
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <footer
      id="footer"
      className={`relative z-10 w-full bg-white text-zinc-900 pt-12 sm:pt-16 md:pt-20 pb-10 overflow-hidden ${className}`}
      aria-label="Footer"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 md:px-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-start pb-14 border-b border-black/[0.08]">

          {/* Left Column: Brand, Bio & Live Status */}
          <div className="md:col-span-5 lg:col-span-5 space-y-5">
            <Link
              href="/"
              onClick={() => playUiSound("click")}
              className="inline-flex items-center gap-3 group"
            >
              <div className="relative flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-white p-1 shadow-2xs transition-all duration-300 group-hover:scale-105 group-hover:border-black/30">
                <Image
                  src="/images/jc-logo.png"
                  alt="Jatin Chauhan — Logo"
                  width={44}
                  height={44}
                  priority
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:rotate-6"
                />
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-base font-bold tracking-tight text-zinc-950">
                  JC Design Studio
                </span>
                <span className="text-[11px] uppercase tracking-wider text-zinc-500 font-mono">
                  Jatin Chauhan • Senior UX/UI Designer
                </span>
              </div>
            </Link>

            <p className="text-sm text-zinc-600 leading-relaxed max-w-md font-normal">
              Senior Product &amp; UX/UI Designer with over 13 years crafting intuitive digital products, scalable design systems, and high-converting web and mobile experiences.
            </p>
          </div>

          {/* Middle Column: Clean Navigation */}
          <div className="md:col-span-3 lg:col-span-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400 font-semibold block mb-4">
              Navigation
            </span>
            <ul className="space-y-3">
              {[
                { label: "Selected Work", href: "/work" },
                { label: "About & Experience", href: "/about" },
                { label: "Contact Inquiry", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => playUiSound("click")}
                    className="text-sm text-zinc-600 hover:text-zinc-950 transition-colors font-medium inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={SITE_CONFIG.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playUiSound("click")}
                  className="inline-flex items-center gap-1.5 text-sm text-zinc-600 hover:text-zinc-950 transition-colors font-medium"
                >
                  <FileText className="h-3.5 w-3.5 text-zinc-400" />
                  <span>Resume (PDF)</span>
                  <ArrowUpRight className="h-3 w-3 text-zinc-400" />
                </a>
              </li>
            </ul>
          </div>

          {/* Right Column: Direct Contact & Social */}
          <div className="md:col-span-4 lg:col-span-4 space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400 font-semibold block mb-2">
              Start a Conversation
            </span>

            {/* Direct Email with One-Click Copy */}
            <div className="flex items-center gap-2">
              <a
                href={`mailto:${contactEmail}?subject=Project%20Inquiry%20-%20Jatin%20Chauhan`}
                className="text-sm sm:text-base text-zinc-950 font-medium tracking-tight hover:text-primary transition-colors truncate"
                title="Send an email"
              >
                {contactEmail}
              </a>

              <button
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="flex items-center justify-center p-1.5 rounded-md border border-black/10 bg-white text-zinc-600 hover:text-black hover:bg-zinc-100 shadow-2xs transition-colors shrink-0 cursor-pointer"
                title="Copy email to clipboard"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                ) : (
                  <Copy className="h-3.5 w-3.5 opacity-75 hover:opacity-100" />
                )}
              </button>

              {copied && (
                <span className="font-mono text-xs text-emerald-600 animate-in fade-in">
                  Copied!
                </span>
              )}
            </div>

            {/* CTA Buttons Row */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  playUiSound("click");
                  openCalendly({ source: "footer" });
                }}
                onMouseEnter={() => playUiSound("hover")}
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition-all duration-200 hover:bg-primary-hover active:scale-95 cursor-pointer"
              >
                <Calendar className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-110" />
                <span>Book a Call</span>
              </button>

              <Link
                href="/contact"
                onClick={() => playUiSound("click")}
                onMouseEnter={() => playUiSound("hover")}
                className="group inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition-all duration-200 hover:bg-primary active:scale-95 cursor-pointer"
              >
                <span>Get in touch</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            {/* Social Channels (Positioned below CTA buttons) */}
            <SocialLinks size="sm" className="gap-3 pt-1 text-zinc-500" />
          </div>
        </div>

        {/* Bottom Credits & Human Context */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <div>
            <span>© {new Date().getFullYear()} {brandName}. Designed &amp; built with intention.</span>
          </div>
          <div className="flex items-center gap-4">
            <span>{SITE_CONFIG.location}</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">Crafted in Figma &amp; Next.js</span>
          </div>
        </div>

        {/* Subtle, elegant typographic brand sign-off */}
        <div className="pt-10 pb-2 text-center">
          <p className="font-serif italic text-zinc-300 text-sm tracking-wide">
            Crafting thoughtful digital interfaces since 2012
          </p>
        </div>
      </div>
    </footer>
  );
}
