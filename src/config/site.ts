/**
 * ============================================================================
 * CENTRAL SITE CONFIGURATION
 * ============================================================================
 * Single place to update studio details, contact links, availability status,
 * resume URL, and Calendly scheduling link.
 */
export const SITE_CONFIG = {
  brandName: "JC Design Studio",
  personName: "Jatin Chauhan",
  role: "Senior UX/UI Designer",
  tagline: "UX/UI & Product Strategy",
  email: "chauhanjatin.25@gmail.com",
  location: "Surat, India • IST (UTC+5:30)",
  availability: "Available for Q4 / Q1 Projects",
  resumeUrl: "/Jatin-Chauhan-Resume.pdf",
  calendlyUrl:
    process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/chauhanjatin720",
  socials: {
    linkedin: "https://linkedin.com",
    dribbble: "https://dribbble.com",
    instagram: "https://instagram.com",
    behance: "https://behance.net",
  },
} as const;
