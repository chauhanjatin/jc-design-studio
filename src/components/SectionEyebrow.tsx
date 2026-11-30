import React from "react";

interface SectionEyebrowProps {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Simple borderless section eyebrow with status indicator dot, aligned flush with headings.
 */
export function SectionEyebrow({
  children,
  tone = "light",
  className = "",
  style,
}: SectionEyebrowProps) {
  const toneClass = tone === "dark" ? "text-white/85" : "text-zinc-600";

  return (
    <div
      style={style}
      className={`inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] leading-none ${toneClass} ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-[#adff2f] shrink-0" />
      <span>{children}</span>
    </div>
  );
}
