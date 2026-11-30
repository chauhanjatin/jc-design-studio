"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAudio } from "@/context/AudioContext";
import { openCalendly } from "@/components/CalendlyModal";
import { SITE_CONFIG } from "@/config/site";
import { scrollToTarget } from "@/lib/scroll";

interface NavItem {
  id: string;
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "about", label: "About", href: "/about" },
  { id: "work", label: "Work", href: "/work" },
  { id: "contact", label: "Contact", href: "/contact" },
];

function getActiveNavId(pathname: string | null): string {
  if (!pathname) return "";
  if (pathname === "/about") return "about";
  if (
    pathname.startsWith("/work") ||
    pathname === "/mywork" ||
    pathname.startsWith("/project")
  ) {
    return "work";
  }
  if (pathname === "/contact") return "contact";
  return "";
}

/**
 * Sticky global navigation bar with brand mark, route links, and Book a Call CTA.
 */
export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { playUiSound } = useAudio();
  const activeItem = getActiveNavId(pathname);

  const handleNavClick = (item: NavItem) => {
    playUiSound("click");

    const isSamePage =
      pathname === item.href ||
      (item.id === "work" && pathname === "/mywork");

    if (isSamePage) {
      scrollToTarget(0, { duration: 1.0 });
      return;
    }

    router.push(item.href);
  };

  const handleLogoClick = () => {
    playUiSound("chime");
    if (pathname !== "/") {
      router.push("/");
      return;
    }
    scrollToTarget(0, { duration: 1.3 });
  };

  const renderNavLinks = (isMobile: boolean) =>
    NAV_ITEMS.map((item) => {
      const isActive = activeItem === item.id;
      const baseClasses = isMobile
        ? "rounded-full px-4 py-1.5 text-xs font-medium transition-all"
        : "relative rounded-full px-5 py-2 text-sm font-medium transition-all duration-300";
      const stateClasses = isActive
        ? isMobile
          ? "bg-primary text-white font-semibold"
          : "bg-primary text-white shadow-md shadow-primary/20 font-semibold"
        : isMobile
        ? "text-zinc-600 hover:text-zinc-950"
        : "text-zinc-600 hover:text-zinc-950 hover:bg-black/[0.04]";

      return (
        <a
          key={item.id}
          href={item.href}
          aria-current={isActive ? "page" : undefined}
          data-active={isActive}
          onClick={(e) => {
            e.preventDefault();
            handleNavClick(item);
          }}
          onMouseEnter={isMobile ? undefined : () => playUiSound("hover")}
          className={`${baseClasses} ${stateClasses}`}
        >
          {item.label}
        </a>
      );
    });

  return (
    <header className="sticky top-0 z-40 w-full px-4 py-4 sm:px-8 md:px-12 backdrop-blur-xl bg-white/80 shadow-[0_4px_20px_rgba(0,0,0,0.02)] transition-all">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        {/* Brand Logo & Title */}
        <Link
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLogoClick();
          }}
          className="group flex items-center gap-3 select-none"
        >
          <div className="relative flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-black/15 bg-white p-1 shadow-xs transition-all duration-300 group-hover:scale-105 group-hover:border-black/30">
            <Image
              src="/images/jc-logo.png"
              alt={`${SITE_CONFIG.personName} — Designer Logo`}
              width={48}
              height={48}
              priority
              className="h-full w-full object-contain transition-transform duration-300 group-hover:rotate-6"
            />
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
          </div>

          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-zinc-950 sm:text-lg">
              {SITE_CONFIG.brandName}
            </span>
            <span className="text-[10px] uppercase tracking-widest text-zinc-500">
              {SITE_CONFIG.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Pill Navigation */}
        <nav
          className="hidden md:flex items-center rounded-full border border-black/10 bg-white/90 p-1.5 shadow-xs backdrop-blur-xl"
          aria-label="Main Navigation"
        >
          {renderNavLinks(false)}
        </nav>

        {/* Book a Call CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              playUiSound("click");
              openCalendly({ source: "navbar" });
            }}
            onMouseEnter={() => playUiSound("hover")}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 sm:px-5 py-2 text-xs font-semibold text-white shadow-md shadow-primary/25 transition-all duration-300 hover:bg-primary-hover hover:scale-105 active:scale-95 cursor-pointer"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Book a Call</span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Strip */}
      <div className="mt-3 flex items-center justify-center md:hidden">
        <nav
          className="flex w-full items-center justify-center rounded-full border border-black/10 bg-white/95 p-1 shadow-xs backdrop-blur-lg"
          aria-label="Mobile Navigation"
        >
          {renderNavLinks(true)}
        </nav>
      </div>
    </header>
  );
}
