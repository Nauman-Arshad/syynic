"use client";

import { useReducedMotion, type MotionProps, type TargetAndTransition } from "framer-motion";

type RevealTarget = TargetAndTransition | string;

/**
 * Scroll-reveal helper shared by the section components.
 *
 * Under `prefers-reduced-motion` the entry state is dropped entirely — the
 * element paints at its resting style on the first frame instead of easing in
 * from an invisible one. Animating the opacity anyway would still leave the
 * content briefly (or, if the observer never fires, permanently) invisible.
 */
export function useReveal() {
  const reduce = useReducedMotion();

  return {
    reduce: !!reduce,
    /** Spread onto a motion element: reveals it once it scrolls into view. */
    on: (target: RevealTarget): Pick<MotionProps, "animate" | "whileInView"> =>
      reduce ? { animate: target } : { whileInView: target },
    /** Entry state — omitted when motion is reduced. */
    from: (target: RevealTarget): MotionProps["initial"] =>
      reduce ? false : (target as MotionProps["initial"]),
  };
}

/** The page-wide easing curve shared by every reveal and hover transition. */
export const EASE = [0.22, 1, 0.36, 1] as const;
