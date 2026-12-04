import React from "react";

/*
 * Tone keys are historical (the site used to be lime and teal); every page
 * passes them, so the names stay and only the look changed:
 *   light – white card            lime – pale blue highlight, dark text
 *   dark  – navy, white text      teal – electric blue, white text
 */
const tones = {
  light: "bg-white text-ink ring-1 ring-ink/[.06] shadow-card",
  lime: "bg-accent-50 text-ink ring-1 ring-accent-100 shadow-card",
  dark: "bg-navy-900 text-white ring-1 ring-white/[.06] shadow-[0_24px_48px_-28px_rgba(5,11,24,.75)]",
  teal: "bg-accent-600 text-white shadow-[0_24px_48px_-28px_rgba(37,99,235,.75)]",
} as const;

/** The site's card, in the four tones the pages use. */
export function Card({
  tone = "light",
  className = "",
  children,
  as: Tag = "div",
}: {
  tone?: keyof typeof tones;
  className?: string;
  children: React.ReactNode;
  as?: "div" | "article" | "li";
}) {
  return (
    <Tag
      className={`rounded-[20px] p-[1.5rem] transition-all duration-500 ease-smooth hover:-translate-y-[4px] ${tones[tone]} ${className}`}
    >
      {children}
    </Tag>
  );
}
