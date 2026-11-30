import type { Metadata } from "next";
import { Geist, Geist_Mono, Anton } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { SoundToggle } from "@/components/SoundToggle";
import { CustomCursor } from "@/components/CustomCursor";

/**
 * ============================================================================
 * FONT DEFINITIONS
 * ============================================================================
 * - Geist Sans: Clean Swiss geometric sans-serif for body copy and headings.
 * - Geist Mono: Precise monospace font for metrics, timestamps, and tags.
 * - Instrument Serif: High-fashion editorial serif loaded from local TTF files.
 * - Anton: Bold condensed display typeface for high-impact project titles.
 */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const instrumentSerif = localFont({
  src: [
    {
      path: "../fonts/InstrumentSerif-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/InstrumentSerif-Italic.ttf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
});

/**
 * ============================================================================
 * ROOT METADATA
 * ============================================================================
 * Global OpenGraph and SEO metadata applied across the site.
 */
export const metadata: Metadata = {
  title: "JC Design Studio | Jatin Chauhan — Senior UX/UI Designer",
  description:
    "Portfolio of Jatin Chauhan, Senior UX/UI Designer. Crafting intuitive user interfaces, high-impact prototypes, wireframes, and scalable design systems.",
  keywords: [
    "Jatin Chauhan",
    "JC Design Studio",
    "UX/UI Designer",
    "Design Systems",
    "Interaction Design",
    "Prototype",
    "Wireframing",
    "UX Research",
  ],
  authors: [{ name: "Jatin Chauhan" }],
  icons: {
    icon: "/images/jc-logo.png",
    apple: "/images/jc-logo.png",
  },
};

/**
 * ============================================================================
 * ROOT LAYOUT
 * ============================================================================
 * Wraps every page with:
 * 1. Global typography CSS variables & light theme class.
 * 2. Vertical architectural grid guidelines background.
 * 3. <Providers /> which houses Lenis SmoothScroll and Web Audio contexts.
 * 4. Fixed floating <SoundToggle /> ambient sound widget.
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} ${anton.variable} antialiased light`}
      suppressHydrationWarning
    >
      <body className="relative min-h-screen flex flex-col bg-[#fff] text-[#090a0f] selection:bg-primary selection:text-white">
        {/* Full-site vertical architectural grid lines background */}
        <div
          className="pointer-events-none fixed inset-0 z-0 select-none overflow-hidden"
          aria-hidden="true"
        >
          <div className="h-full w-full grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 divide-x divide-black/[0.07] border-x border-black/[0.07]">
            <div className="h-full" />
            <div className="h-full" />
            <div className="h-full" />
            <div className="h-full" />
            <div className="h-full hidden sm:block" />
            <div className="h-full hidden sm:block" />
            <div className="h-full hidden lg:block" />
            <div className="h-full hidden lg:block" />
            <div className="h-full hidden xl:block" />
            <div className="h-full hidden xl:block" />
          </div>
        </div>

        {/* Dynamic page content wrapped with context providers */}
        <div className="relative z-10 flex min-h-screen flex-1 flex-col">
          <Providers>
            {children}
            {/* Ambient sound toggle widget pinned to the left edge */}
            <SoundToggle />
            {/* Bespoke fluid interactive cursor */}
            <CustomCursor />
          </Providers>
        </div>
      </body>
    </html>
  );
}
