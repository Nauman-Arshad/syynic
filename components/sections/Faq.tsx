"use client";

import React from "react";
import { m, AnimatePresence } from "framer-motion";
import { useReveal, EASE } from "@/lib/motion";
import { ChevronDown } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { faqs } from "@/content/faqs";


export function Faq() {
  const [open, setOpen] = React.useState<number | null>(0);
  const { on, from } = useReveal();

  return (
    <section id="faq" className="relative isolate overflow-hidden bg-[#1D1D1F] pb-[20px] pt-[76px]">
      {/* ------------------------------------------------------- spotlight */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(104% 60% at 50% -14%, #FFFFFF 0%, #FFFFFF 44%, rgba(255,255,255,.82) 58%, rgba(255,255,255,.42) 72%, rgba(255,255,255,.12) 86%, rgba(255,255,255,0) 96%)",
          }}
        />
        {/* melts the top edge into the light section above it */}
        <div className="absolute inset-x-0 top-0 h-[70px] bg-gradient-to-b from-[#F6F6F6] to-transparent" />
        {/* the two soft light shafts raking in from the top corners */}
        <div className="absolute left-[6%] top-[-14%] h-[62%] w-[16%] -rotate-[30deg] bg-[linear-gradient(180deg,rgba(255,255,255,.55),rgba(255,255,255,0))] blur-[50px]" />
        <div className="absolute right-[6%] top-[-14%] h-[62%] w-[16%] rotate-[30deg] bg-[linear-gradient(180deg,rgba(255,255,255,.55),rgba(255,255,255,0))] blur-[50px]" />
      </div>

      <Container>
        <m.h2
          initial={from({ opacity: 0, y: 22 })}
          {...on({ opacity: 1, y: 0 })}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="text-center text-[2.125rem] font-medium leading-[1.2] tracking-[-0.022em] text-ink"
        >
          Frequently Asked Questions
        </m.h2>

        <m.p
          initial={from({ opacity: 0, y: 16 })}
          {...on({ opacity: 1, y: 0 })}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
          className="mx-auto mt-[1.15rem] max-w-[52ch] text-center text-[0.875rem] text-ink/70"
        >
          Straight answers to the questions we hear on every first call.
        </m.p>

        <ul className="mx-auto mt-[3.1rem] flex max-w-[27rem] flex-col gap-[0.62rem]">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <m.li
                key={f.q}
                initial={from({ opacity: 0, y: 18 })}
                {...on({ opacity: 1, y: 0 })}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.55, delay: i * 0.05, ease: EASE }}
                className="overflow-hidden rounded-[10px] bg-gradient-to-b from-[#FAFAFA] to-[#EFF0F0] shadow-[inset_0_1px_0_#fff,0_12px_26px_-16px_rgba(0,0,0,.85)] ring-1 ring-black/[.05]"
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className={`flex w-full items-center justify-between gap-4 px-[1.1rem] py-[0.78rem] text-left transition-colors duration-300 hover:bg-black/[.02] ${
                      isOpen ? "pb-[0.15rem]" : ""
                    }`}
                  >
                    <span className="text-[0.875rem] font-medium tracking-[-0.008em] text-ink">
                      {f.q}
                    </span>
                    <ChevronDown
                      className={`h-[0.8rem] w-[0.8rem] shrink-0 text-ink/15 transition-transform duration-400 ease-smooth ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      strokeWidth={2}
                    />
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
                      <p className="px-[1.1rem] pb-[0.8rem] pr-[2rem] text-[0.875rem] leading-[1.5] text-ink/65">
                        {f.a}
                      </p>
                    </m.div>
                  )}
                </AnimatePresence>
              </m.li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
