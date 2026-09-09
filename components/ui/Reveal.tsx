"use client";

import React from "react";
import { m, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/motion";

type Direction = "up" | "down" | "left" | "right" | "none";

const offset: Record<Direction, { x: number; y: number }> = {
  up: { x: 0, y: 26 },
  down: { x: 0, y: -26 },
  left: { x: 26, y: 0 },
  right: { x: -26, y: 0 },
  none: { x: 0, y: 0 },
};

/**
 * Scroll-reveal wrapper.
 *
 * The element type never changes between the animated and the reduced-motion
 * branch — only the distance travelled does. Swapping `m.div` for a plain
 * `div` mid-flight leaves the imperatively-written `opacity: 0` on the node, so
 * readers with `prefers-reduced-motion` would see nothing at all.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  duration = 0.7,
  direction = "up",
  scale = 1,
  as = "div",
  amount = 0.25,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: Direction;
  /** Starting scale — use 0.96 for a subtle "scale-up" entry. */
  scale?: number;
  as?: "div" | "section" | "li" | "span" | "header";
  amount?: number;
}) {
  const reduce = useReducedMotion();
  const M = m[as] as typeof m.div;
  const { x, y } = offset[direction];

  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, x, y, scale }}
      {...(reduce
        ? { animate: { opacity: 1, x: 0, y: 0, scale: 1 } }
        : { whileInView: { opacity: 1, x: 0, y: 0, scale: 1 } })}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </M>
  );
}
