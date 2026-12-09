"use client";

import React from "react";
import { m } from "framer-motion";
import { useReveal, EASE } from "@/lib/motion";
import { CheckCircle2 } from "lucide-react";
import { serviceIcons, serviceTones, isDarkTone } from "@/lib/service-cards";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ServiceCard } from "@/lib/cms/types";
import { links } from "@/lib/site";
import { ArrowUpRight } from "lucide-react";


/** Rounded icon chip: pale blue on light cards, translucent white on navy. */
function IconChip({ dark, children }: { dark: boolean; children: React.ReactNode }) {
  return (
    <span
      className={`grid h-12 w-12 place-items-center rounded-[14px] ring-1 ${
        dark ? "bg-white/[.08] text-accent-300 ring-white/10" : "bg-accent-50 text-accent-600 ring-accent-100"
      }`}
    >
      {children}
    </span>
  );
}

/* ------------------------------------------------------- lime bar chart -- */
/* Decorative bars; the pill figures are real (iRevise case study). */

const BARS = [
  { h: 34, delay: 0.05 },
  { h: 78, delay: 0.12 },
  { h: 58, delay: 0.19 },
  { h: 46, delay: 0.26 },
  { h: 40, delay: 0.33 },
];

function AfterChart() {
  const { on, from } = useReveal();

  return (
    <div className="relative h-[8.28rem] w-full select-none">
      {/* rotated axis caption */}
      <span className="absolute bottom-[16px] left-0 origin-bottom-left -rotate-90 text-[0.75rem] font-semibold tracking-[0.14em] text-accent-700">
        GROWTH
      </span>

      {/* pill labels */}
      <m.span
        initial={from({ opacity: 0, y: -8 })}
        {...on({ opacity: 1, y: 0 })}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.35, ease: EASE }}
        className="absolute left-1/2 top-0 z-10 -translate-x-1/2 rounded-full bg-white px-2.5 py-[5px] text-[0.75rem] font-semibold text-accent-700 shadow-[0_6px_14px_-8px_rgba(11,20,38,.35)]"
      >
        56%+ paid conversion
      </m.span>
      <m.span
        initial={from({ opacity: 0, y: -8 })}
        {...on({ opacity: 1, y: 0 })}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.48, ease: EASE }}
        className="absolute right-0 top-[62px] z-10 rounded-full bg-white px-2.5 py-[5px] text-[0.75rem] font-semibold text-accent-700 shadow-[0_6px_14px_-8px_rgba(11,20,38,.35)]"
      >
        iRevise SaaS
      </m.span>

      {/* bars: the box needs a top as well as a bottom, or it has no height and
          the percentage bar heights resolve to zero */}
      <div className="absolute inset-x-[14px] bottom-[14px] top-[30px] flex items-end justify-between gap-[9px]">
        {BARS.map((b, i) => (
          <m.span
            key={i}
            initial={from({ height: 0, opacity: 0 })}
            {...on({ height: `${b.h}%`, opacity: 1 })}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.75, delay: b.delay, ease: EASE }}
            style={{ height: `${b.h}%` }}
            className="w-full rounded-t-[6px] bg-gradient-to-t from-accent-500 to-accent-400"
          />
        ))}
      </div>

      {/* baseline */}
      <span className="absolute inset-x-[10px] bottom-[13px] h-px bg-accent-700/20" />
    </div>
  );
}

/* -------------------------------------------------------------- section -- */

/** The home page shows the first six services; /services lists all of them. */
const HOME_SERVICE_COUNT = 6;

export function Services({ services }: { services: readonly ServiceCard[] }) {
  const { on, from } = useReveal();
  const featured = services.slice(0, HOME_SERVICE_COUNT);
  const tones = serviceTones(featured);

  return (
    <section id="services" className="bg-white py-[64px] sm:py-[96px]">
      <Container>
        <SectionHeading
          muted="How we turn technology"
          solid="into measurable growth"
          className="mb-8 sm:mb-12"
        />

        <m.ul
          initial={from("hidden")}
          {...on("show")}
          viewport={{ once: true, amount: 0.05 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[18px]"
        >
          {featured.map((card, i) => {
            const tone = tones[i];
            const lime = tone === "lime";
            const dark = isDarkTone(tone);
            const Icon = serviceIcons[card.icon];
            return (
              <m.li
                key={card.slug}
                id={card.slug}
                variants={{
                  hidden: { opacity: 0, y: 28, scale: 0.97 },
                  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: EASE } },
                }}
                className="group scroll-mt-28"
              >
                <Card tone={tone} className="flex h-full flex-col">
                  {/* -------------------------------------------- top artwork */}
                  {lime ? (
                    <div className="mb-[1.25rem] grid min-h-[8.28rem] place-items-center">
                      <AfterChart />
                    </div>
                  ) : (
                    <div className="mb-[1.25rem]">
                      <IconChip dark={dark}>
                        <Icon className="h-[1.35rem] w-[1.35rem]" strokeWidth={1.8} />
                      </IconChip>
                    </div>
                  )}

                  {/* ------------------------------------------------- content */}
                  <h3 className="text-[1.0625rem] font-semibold tracking-[-0.015em]">{card.title}</h3>
                  <p className={`mt-[0.5rem] max-w-[38ch] text-[0.875rem] leading-[1.5] ${dark ? "text-white/72" : "text-muted"}`}>
                    {card.summary}
                  </p>

                  <ul className="mt-[0.95rem] space-y-[0.56rem]">
                    {card.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`mt-[0.1rem] h-[0.86rem] w-[0.86rem] shrink-0 ${
                            dark ? "text-accent-300" : "text-accent-600"
                          }`}
                          strokeWidth={1.6}
                        />
                        <span className={`text-[0.875rem] leading-[1.45] ${dark ? "text-white/88" : "text-ink/85"}`}>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={`/services/${card.slug}`}
                    className={`mt-auto inline-flex items-center gap-[0.4rem] pt-[1.25rem] text-[0.875rem] font-semibold transition-colors ${
                      dark ? "text-white hover:text-accent-300" : "text-accent-700 hover:text-accent-600"
                    }`}
                  >
                    Learn more<span className="sr-only"> about {card.title}</span>
                    <ArrowUpRight className="h-[0.8rem] w-[0.8rem] transition-transform duration-300 ease-smooth group-hover:translate-x-[2px]" strokeWidth={2.4} />
                  </a>
                </Card>
              </m.li>
            );
          })}
        </m.ul>

        <m.div
          initial={from({ opacity: 0, y: 12 })}
          {...on({ opacity: 1, y: 0 })}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
          className="mt-[2.2rem] text-center"
        >
          <a
            href={links.services}
            className="group inline-flex items-center gap-[0.45rem] rounded-full px-5 py-2.5 text-[0.9375rem] font-semibold text-accent-700 ring-1 ring-accent-200 transition-colors hover:bg-accent-50"
          >
            See all {services.length} services
            <ArrowUpRight className="h-[0.85rem] w-[0.85rem] transition-transform duration-300 ease-smooth group-hover:translate-x-[2px]" strokeWidth={2.4} />
          </a>
        </m.div>
      </Container>
    </section>
  );
}
