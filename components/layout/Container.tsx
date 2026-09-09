import React from "react";

/**
 * Page container.
 *
 * The comp is a 1024px frame with 87px side gutters — an 83% content column.
 * Expressing the desktop gutter as a percentage reproduces that ratio exactly
 * at the reference width and keeps the same rhythm as the page grows; there is
 * no max-width, so the column runs the full viewport on wide displays.
 *
 * `wide` is the footer's slightly looser 54px gutter.
 */
export function Container({
  className = "",
  wide = false,
  children,
}: {
  className?: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`mx-auto w-full px-5 sm:px-8 ${
        wide ? "lg:px-[5.3%]" : "lg:px-[8.5%]"
      } ${className}`}
    >
      {children}
    </div>
  );
}
