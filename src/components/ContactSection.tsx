"use client";

import React, { useState } from "react";
import { Copy, Check, ArrowUpRight, Calendar, AlertCircle, Mail } from "lucide-react";
import { useAudio } from "@/context/AudioContext";
import { openCalendly } from "@/components/CalendlyModal";
import { SITE_CONFIG } from "@/config/site";
import { SocialLinks } from "@/components/SocialLinks";

export function ContactSection() {
  const { playUiSound } = useAudio();
  const contactEmail = SITE_CONFIG.email;

  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    website: "", // Hidden honeypot field
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  /**
   * Copies email address to clipboard
   */
  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(contactEmail);
    setCopied(true);
    playUiSound("chime");
    setTimeout(() => setCopied(false), 2400);
  };

  /**
   * Submits inquiry to /api/contact to email chauhanjatin.25@gmail.com
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    playUiSound("click");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = (await response.json().catch(() => ({}))) as { error?: string };

      if (!response.ok) {
        setSubmitError(
          data.error || "Unable to send your message right now. Please try emailing directly."
        );
        return;
      }

      setIsSubmitted(true);
      playUiSound("chime");
    } catch {
      setSubmitError(
        "Network error while sending your message. Please try again or email directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const mailtoFallbackHref = `mailto:${contactEmail}?subject=${encodeURIComponent(
    `Project Inquiry from ${formData.name || "Portfolio Visitor"}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
  )}`;

  return (
    <section className="relative w-full pt-8 sm:pt-12 pb-20 sm:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 md:px-12 w-full">

        {/* Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          {/* Top Eyebrow Tag */}
          <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 dark:bg-zinc-900/80 px-4 py-1.5 text-xs font-mono uppercase tracking-[0.22em] text-zinc-600 dark:border-white/10 dark:text-zinc-300 shadow-xs backdrop-blur-md mb-6 sm:mb-8">
            <span className="h-1.5 w-1.5 rounded-full bg-[#adff2f]" />
            Contact • Jatin Chauhan • Senior UX/UI Designer
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-950 mb-4 leading-[1.1]">
            Let&apos;s build something <br className="hidden sm:inline" />
            <span className="text-primary">extraordinary.</span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed">
            Have a project in mind, a question, or an opportunity to discuss? Send a note below or reach out directly.
          </p>
        </div>

        {/* 2-Column Clean Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">

          {/* Left Column: Direct Contact & Socials */}
          <div className="lg:col-span-5 space-y-8">

            {/* Email Contact */}
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 font-semibold block mb-2">
                Direct Email
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={`mailto:${contactEmail}?subject=Project%20Inquiry%20-%20JC%20Studio`}
                  onMouseEnter={() => playUiSound("hover")}
                  className="text-lg sm:text-xl font-medium text-zinc-950 hover:text-primary transition-colors"
                >
                  {contactEmail}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  onMouseEnter={() => playUiSound("hover")}
                  aria-label="Copy email address"
                  className="p-2 rounded-lg border border-black/10 bg-white hover:bg-zinc-100 text-zinc-700 transition-colors shadow-2xs cursor-pointer"
                  title="Copy email"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-600 animate-in zoom-in" />
                  ) : (
                    <Copy className="h-4 w-4 opacity-75 hover:opacity-100" />
                  )}
                </button>
              </div>
            </div>

            {/* Schedule a Call Card */}
            <div className="rounded-2xl border border-black/[0.08] bg-zinc-50/70 p-4 sm:p-5 flex flex-col gap-2.5">
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 font-semibold block">
                Schedule a Call
              </span>
              <p className="text-xs text-zinc-600 leading-relaxed">
                Prefer a direct conversation? Choose a 30-minute slot on Calendly for an intro or design strategy session.
              </p>
              <button
                type="button"
                onClick={() => {
                  playUiSound("click");
                  openCalendly({
                    prefill: { name: formData.name, email: formData.email },
                    source: "contact-card",
                  });
                }}
                onMouseEnter={() => playUiSound("hover")}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-zinc-950 hover:bg-primary text-white text-xs font-semibold px-4 py-2 transition-all shadow-xs cursor-pointer w-fit"
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>Book on Calendly</span>
              </button>
            </div>

            {/* Location & Timezone */}
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 font-semibold block mb-1">
                Location
              </span>
              <p className="text-sm text-zinc-700">
                {SITE_CONFIG.location}
              </p>
              <p className="text-xs text-zinc-500 mt-0.5">
                Available worldwide for remote collaborations.
              </p>
            </div>

            {/* Social Links */}
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 font-semibold block mb-3">
                Social Profiles
              </span>
              <SocialLinks size="md" className="gap-5 text-zinc-800" />
            </div>

          </div>

          {/* Right Column: Clean Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-black/[0.08] bg-white p-6 sm:p-9 shadow-xs">

              {isSubmitted ? (
                /* Success Feedback State */
                <div className="rounded-2xl border border-emerald-500/20 bg-emerald-50/70 p-8 text-center animate-in fade-in zoom-in-95 duration-300">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white mb-4 shadow-sm">
                    <Check className="h-6 w-6 stroke-[2.5]" />
                  </div>
                  <h3 className="text-xl font-semibold text-zinc-950 mb-1.5">
                    Message Sent Successfully
                  </h3>
                  <p className="text-sm text-zinc-600 mb-6 max-w-sm mx-auto leading-relaxed">
                    Thank you for reaching out, {formData.name}! I will review your note and respond within 24 hours.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        playUiSound("click");
                        openCalendly({
                          prefill: { name: formData.name, email: formData.email },
                          source: "contact-submitted",
                        });
                      }}
                      onMouseEnter={() => playUiSound("hover")}
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-white hover:bg-primary-hover transition-all shadow-xs cursor-pointer"
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      <span>Book a Call on Calendly</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsSubmitted(false);
                        setSubmitError(null);
                        setFormData({ name: "", email: "", message: "", website: "" });
                      }}
                      onMouseEnter={() => playUiSound("hover")}
                      className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-white px-5 py-2 text-xs font-semibold text-zinc-900 hover:bg-primary hover:text-white transition-all shadow-2xs cursor-pointer"
                    >
                      <span>Send another message</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* 3-Field Clean Form */
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  {/* Hidden honeypot field to filter automated bots */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="simple-contact-website">Website</label>
                    <input
                      id="simple-contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    />
                  </div>

                  {/* Name Input */}
                  <div>
                    <label
                      htmlFor="simple-contact-name"
                      className="block font-mono text-xs uppercase tracking-wider text-zinc-600 font-medium mb-1.5"
                    >
                      Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="simple-contact-name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={120}
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) => {
                        setSubmitError(null);
                        setFormData({ ...formData, name: e.target.value });
                      }}
                      placeholder="Jane Doe"
                      className="w-full rounded-xl border border-black/10 bg-zinc-50/60 px-4 py-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary transition-colors shadow-2xs"
                    />
                  </div>

                  {/* Email Input */}
                  <div>
                    <label
                      htmlFor="simple-contact-email"
                      className="block font-mono text-xs uppercase tracking-wider text-zinc-600 font-medium mb-1.5"
                    >
                      Email <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="simple-contact-email"
                      name="email"
                      type="email"
                      required
                      maxLength={200}
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => {
                        setSubmitError(null);
                        setFormData({ ...formData, email: e.target.value });
                      }}
                      placeholder="jane@company.com"
                      className="w-full rounded-xl border border-black/10 bg-zinc-50/60 px-4 py-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary transition-colors shadow-2xs"
                    />
                  </div>

                  {/* Message Input */}
                  <div>
                    <label
                      htmlFor="simple-contact-message"
                      className="block font-mono text-xs uppercase tracking-wider text-zinc-600 font-medium mb-1.5"
                    >
                      Message <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      id="simple-contact-message"
                      name="message"
                      required
                      minLength={5}
                      maxLength={5000}
                      rows={5}
                      value={formData.message}
                      onChange={(e) => {
                        setSubmitError(null);
                        setFormData({ ...formData, message: e.target.value });
                      }}
                      placeholder="Tell me about your project, timeline, or what you'd like to build..."
                      className="w-full resize-none rounded-xl border border-black/10 bg-zinc-50/60 px-4 py-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary transition-colors shadow-2xs leading-relaxed"
                    />
                  </div>

                  {/* Delivery Error Banner with Direct Email Fallback */}
                  {submitError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-rose-500/25 bg-rose-50/80 p-3.5 text-xs text-rose-900 space-y-2.5"
                    >
                      <div className="flex items-start gap-2">
                        <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                        <p className="leading-relaxed">{submitError}</p>
                      </div>
                      <a
                        href={mailtoFallbackHref}
                        onClick={() => playUiSound("click")}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white border border-rose-500/25 px-3.5 py-1.5 font-semibold text-rose-900 hover:bg-rose-100 transition-colors"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Send via Email App</span>
                      </a>
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      onMouseEnter={() => playUiSound("hover")}
                      className="group flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-primary-hover hover:shadow-lg hover:shadow-primary/25 active:scale-[0.99] disabled:opacity-60 shadow-md shadow-primary/20 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <span>Sending message...</span>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
