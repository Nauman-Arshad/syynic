"use client";

import React from "react";
import { m } from "framer-motion";
import { useReveal, EASE } from "@/lib/motion";
import { Search, CodeXml, Rocket } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Step } from "@/lib/cms/types";

const icons = { search: Search, code: CodeXml, rocket: Rocket } as const;

/**
 * Three numbered phases side by side, joined by a dashed line on wide screens.
 * The middle phase sits on navy so the row has a focal point.
 */
export function Steps({ steps }: { steps: readonly Step[] }) {
  const { on, from } = useReveal();

  return (
    <section id="process" className="bg-page py-[64px] sm:py-[96px]">
      <Container>
        <SectionHeading
          muted="From first call to production"
          solid="in three clear phases"
          className="mb-10 sm:mb-14"
        />

        <m.ol
          initial={from("hidden")}
          {...on("show")}
          viewport={{ once: true, amount: 0.1 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          className="relative grid grid-cols-1 gap-5 lg:grid-cols-3"
        >
          {/* connector behind the number badges */}
          <span
            aria-hidden
            className="absolute left-[16%] right-[16%] top-[3.1rem] hidden border-t-2 border-dashed border-accent-200 lg:block"
          />

          {steps.map((s, i) => {
            const Icon = icons[s.icon];
            const dark = i === 1;
            return (
              <m.li
                key={s.n}
                variants={{
                  hidden: { opacity: 0, y: 28 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
                }}
                className={`relative flex flex-col rounded-[22px] p-7 transition-transform duration-500 ease-smooth hover:-translate-y-1 ${
                  dark
                    ? "bg-navy-900 text-white shadow-[0_30px_60px_-30px_rgba(5,11,24,.8)]"
                    : "bg-white text-ink ring-1 ring-ink/[.06] shadow-card"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`relative grid h-12 w-12 place-items-center rounded-[14px] ${
                      dark ? "bg-accent-500 text-white" : "bg-accent-50 text-accent-600 ring-1 ring-accent-100"
                    }`}
                  >
                    <Icon className="h-[1.3rem] w-[1.3rem]" strokeWidth={2} />
                  </span>
                  <span
                    className={`text-[2.25rem] font-semibold leading-none tracking-[-0.04em] ${
                      dark ? "text-white/20" : "text-ink/10"
                    }`}
                  >
                    {s.n}
                  </span>
                </div>

                <h3 className="mt-7 text-[1.1875rem] font-semibold leading-[1.3] tracking-[-0.02em]">{s.title}</h3>
                <p className={`mt-3 text-[0.9375rem] leading-[1.65] ${dark ? "text-white/72" : "text-muted"}`}>
                  {s.body}
                </p>
              </m.li>
            );
          })}
        </m.ol>
      </Container>
    </section>
  );
}
