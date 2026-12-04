import React from "react";
import { Reveal } from "./Reveal";

const COLS: Record<number, string> = {
  1: "sm:grid-cols-1",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-4",
};

/** Row of headline figures, in the metrics-banner style. */
export function StatRow({
  stats,
  className = "",
  onDark = false,
}: {
  stats: readonly { value: string; label: string }[];
  className?: string;
  onDark?: boolean;
}) {
  return (
    <Reveal
      className={`grid grid-cols-1 overflow-hidden rounded-[22px] ${
        onDark
          ? "border border-white/15 bg-white/[.06] backdrop-blur-md"
          : "border border-white/60 bg-white/70 shadow-[0_1px_2px_rgba(16,24,40,.04),0_34px_60px_-34px_rgba(16,24,40,.35)] backdrop-blur-xl"
      } ${COLS[Math.min(stats.length, 4)]} ${className}`}
    >
      {stats.map((s, i) => (
        <div
          key={s.label}
          className={`flex flex-col items-center px-6 py-[1.5rem] text-center ${
            i > 0 ? (onDark ? "sm:border-l sm:border-white/10" : "sm:border-l sm:border-black/[.07]") : ""
          }`}
        >
          <span
            className={`text-[1.9375rem] font-medium leading-none tracking-[-0.03em] ${
              onDark ? "text-white" : "text-accent-600"
            }`}
          >
            {s.value}
          </span>
          <span className={`mt-[0.7rem] text-[0.875rem] ${onDark ? "text-white/70" : "text-ink/80"}`}>{s.label}</span>
        </div>
      ))}
    </Reveal>
  );
}
