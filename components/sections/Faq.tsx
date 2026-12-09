"use client";

import React from "react";
import { m, AnimatePresence } from "framer-motion";
import { useReveal, EASE } from "@/lib/motion";
import { Plus } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { CtaButtons } from "@/components/ui/CtaButtons";
import type { Faq as FaqItem } from "@/lib/cms/types";

/**
 * Two columns on wide screens: the heading and a call to action on the left,
 * the accordion on the right. Stacks on phones.
 */
export function Faq({ faqs }: { faqs: readonly FaqItem[] }) {
  const [open, setOpen] = React.useState<number | null>(0);
  const { on, from } = useReveal();

  return (
    <section id="faq" className="bg-white py-[64px] sm:py-[96px]">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* ----------------------------------------------------- intro */}
          <m.div
            initial={from({ opacity: 0, y: 22 })}
            {...on({ opacity: 1, y: 0 })}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="lg:col-span-5"
          >
            <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-accent-600">FAQ</p>
            <h2 className="mt-3 text-[1.9rem] font-semibold leading-[1.2] tracking-[-0.025em] text-ink sm:text-[2.4rem]">
              Frequently asked questions
            </h2>
            <p className="mt-4 max-w-[30rem] text-[1rem] leading-[1.65] text-muted">
              Straight answers to the questions we hear on every first call. Still unsure? Talk it through with us.
            </p>
            <CtaButtons className="mt-8" />
          </m.div>

          {/* ------------------------------------------------- accordion */}
          <ul className="flex flex-col gap-3 lg:col-span-7">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <m.li
                  key={f.q}
                  initial={from({ opacity: 0, y: 18 })}
                  {...on({ opacity: 1, y: 0 })}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.55, delay: i * 0.05, ease: EASE }}
                  className={`overflow-hidden rounded-[16px] ring-1 transition-colors duration-300 ${
                    isOpen ? "bg-accent-50/60 ring-accent-100" : "bg-page ring-ink/[.06]"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      className="flex w-full items-center justify-between gap-4 px-[1.35rem] py-[1.05rem] text-left"
                    >
                      <span className="text-[1rem] font-semibold tracking-[-0.01em] text-ink">{f.q}</span>
                      <span
                        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full transition-all duration-400 ease-smooth ${
                          isOpen ? "rotate-45 bg-accent-600 text-white" : "bg-white text-ink ring-1 ring-ink/10"
                        }`}
                      >
                        <Plus className="h-[0.9rem] w-[0.9rem]" strokeWidth={2.4} />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <m.div
                        id={`faq-panel-${i}`}
                        key="panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: { duration: 0.42, ease: EASE },
                          opacity: { duration: 0.28, ease: "easeOut" },
                        }}
                        className="overflow-hidden"
                      >
                        <p className="px-[1.35rem] pb-[1.15rem] pr-[3.5rem] text-[0.9375rem] leading-[1.65] text-muted">
                          {f.a}
                        </p>
                      </m.div>
                    )}
                  </AnimatePresence>
                </m.li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
