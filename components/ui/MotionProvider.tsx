"use client";

import { LazyMotion } from "framer-motion";

const loadFeatures = () => import("@/lib/motion-features").then((mod) => mod.default);

/**
 * Wraps the app in Framer's lazy mode: components use `m.*` instead of
 * `motion.*`, and the animation features arrive in a separate async chunk.
 * `strict` throws in development if a `motion.*` element sneaks back in.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}
