import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

/**
 * ============================================================================
 * PAGE METADATA & SEO CONFIGURATION
 * ============================================================================
 */
export const metadata: Metadata = {
  title: "Contact & Project Inquiry | Jatin Chauhan — UX/UI Designer",
  description:
    "Get in touch with Jatin Chauhan, Senior UX/UI & Product Designer. Inquire about web & mobile app design, scalable design systems, and product strategy collaborations.",
  openGraph: {
    title: "Contact Jatin Chauhan — Senior UX/UI & Product Designer",
    description:
      "Available for Q4 / Q1 UX/UI design projects, design systems, and mobile/web application design collaborations worldwide.",
  },
};

/**
 * ============================================================================
 * DEDICATED CONTACT PAGE
 * ============================================================================
 * Standalone contact & project inquiry page featuring:
 * 1. Global Navbar with "Contact" highlighted as active.
 * 2. High-impact editorial contact section with project inquiry form,
 *    direct email copy utility, and collaboration process roadmap.
 * 3. Studio footer with brand wordmark.
 */
export default function ContactPage() {
  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-white text-[#090a0f] selection:bg-primary selection:text-white">
      {/* Global Sticky Top Navigation */}
      <Navbar />

      {/* Main Contact Section */}
      <main className="flex-1 w-full">
        <ContactSection />
      </main>

      {/* Studio Footer */}
      <Footer />
    </div>
  );
}
