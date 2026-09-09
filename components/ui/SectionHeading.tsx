import React from "react";
import { Reveal } from "./Reveal";

/**
 * The page's recurring two-tier heading: a muted grey first line stacked over a
 * near-black second line, both centred. 32px / 48px leading in the comp.
 */
export function SectionHeading({
  muted,
  solid,
  className = "",
}: {
  muted: string;
  solid: string;
  className?: string;
}) {
  return (
    <div className={`text-center ${className}`}>
      <Reveal>
        <h2 className="text-[2rem] font-medium leading-[1.5] tracking-[-0.018em]">
          <span className="block text-[#9C9FA2]">{muted}</span>
          <span className="block text-ink">{solid}</span>
        </h2>
      </Reveal>
    </div>
  );
}

/** Single-line, slightly larger centred heading (Pricing / Audio / FAQ). */
export function DisplayHeading({
  children,
  className = "",
  tone = "solid",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "gradient" | "solid";
}) {
  return (
    <Reveal className={className}>
      <h2
        className={`text-center text-[2.125rem] font-medium leading-[1.2] tracking-[-0.022em] ${
          tone === "gradient" ? "heading-gradient" : "text-ink"
        }`}
      >
        {children}
      </h2>
    </Reveal>
  );
}
