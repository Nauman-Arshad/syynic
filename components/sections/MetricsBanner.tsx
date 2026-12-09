"use client";

import React from "react";
import { m } from "framer-motion";
import { useReveal, EASE } from "@/lib/motion";
import { Container } from "@/components/layout/Container";
import type { Stat } from "@/lib/cms/types";


export function MetricsBanner({ metrics }: { metrics: readonly Stat[] }) {
  const { on, from } = useReveal();

  return (
    <div className="relative z-20">
      <Container>
        <m.div
          initial={from({ opacity: 0, y: 34 })}
          {...on({ opacity: 1, y: 0 })}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="relative -mt-[75px] overflow-hidden rounded-[22px] bg-white ring-1 ring-ink/[.06] shadow-[0_1px_2px_rgba(11,20,38,.04),0_34px_60px_-34px_rgba(11,20,38,.4)]"
        >
          <m.ul
            initial={from("hidden")}
            {...on("show")}
            viewport={{ once: true, amount: 0.4 }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } } }}
            className="relative grid grid-cols-2 gap-y-8 px-6 py-[1.9rem] sm:px-10 md:grid-cols-4 md:gap-y-0"
          >
            {metrics.map((metric, i) => (
              <m.li
                key={metric.label}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
                }}
                className={`flex flex-col items-center text-center ${
                  i > 0 ? "md:border-l md:border-ink/[.07]" : ""
                } ${i % 2 === 1 ? "border-l border-ink/[.07]" : ""}`}
              >
                <span className="text-[2rem] font-semibold leading-none tracking-[-0.03em] text-accent-600">
                  {metric.value}
                </span>
                <span className="mt-[0.75rem] text-[0.875rem] text-muted">{metric.label}</span>
              </m.li>
            ))}
          </m.ul>
        </m.div>
      </Container>
    </div>
  );
}
