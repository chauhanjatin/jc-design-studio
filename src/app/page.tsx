import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustedClientsSection } from "@/components/TrustedClientsSection";
import { WorkSection } from "@/components/WorkSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "JC Design Studio | Jatin Chauhan — Senior UX/UI Designer",
  description:
    "Portfolio of Jatin Chauhan, Senior UX/UI & Product Designer. Crafting intuitive user interfaces, scalable design systems, and thoughtful digital products.",
};

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col justify-between selection:bg-primary selection:text-white bg-white text-[#090a0f]">
      <Navbar />

      <main className="flex-1 flex flex-col">
        <Hero />
        <TrustedClientsSection />
        <WorkSection />
        <TestimonialsSection />
      </main>

      <CtaSection />
      <Footer />
    </div>
  );
}
