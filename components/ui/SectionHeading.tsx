import React from "react";
import { Reveal } from "./Reveal";

/**
 * The page's recurring two-tier heading: a muted slate first line stacked over
 * an ink second line, both centred.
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
        <h2 className="text-[1.9rem] font-semibold leading-[1.25] tracking-[-0.025em] sm:text-[2.4rem]">
          <span className="block text-muted-soft">{muted}</span>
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
        className={`text-center text-[1.9rem] font-semibold leading-[1.2] tracking-[-0.025em] sm:text-[2.4rem] ${
          tone === "gradient" ? "heading-gradient" : "text-ink"
        }`}
      >
        {children}
      </h2>
    </Reveal>
  );
}
