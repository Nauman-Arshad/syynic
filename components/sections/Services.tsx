"use client";

import React from "react";
import { m } from "framer-motion";
import { useReveal, EASE } from "@/lib/motion";
import { CheckCircle2 } from "lucide-react";
import { serviceIcons, serviceTones, isDarkTone } from "@/lib/service-cards";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/content/services";
import { links } from "@/lib/site";
import { ArrowUpRight } from "lucide-react";


/** White neumorphic disc that holds the outer cards' glyphs. */
function IconDisc({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative grid h-[5.9rem] w-[5.9rem] place-items-center">
      <span className="absolute inset-[2px] rounded-full bg-white/80 blur-[7px]" />
      <span className="absolute inset-[6px] rounded-full bg-gradient-to-b from-white to-[#F1F2F3] shadow-[inset_0_1px_0_#fff,0_10px_22px_-10px_rgba(16,24,40,.28),0_2px_5px_rgba(16,24,40,.06)] ring-1 ring-black/[.04]" />
      <span className="relative text-ink">{children}</span>
    </div>
  );
}

/* ------------------------------------------------------- lime bar chart -- */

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
      <span className="absolute bottom-[16px] left-0 origin-bottom-left -rotate-90 text-[0.75rem] font-semibold tracking-[0.14em] text-ink/85">
        AFTER
      </span>

      {/* pill labels */}
      <m.span
        initial={from({ opacity: 0, y: -8 })}
        {...on({ opacity: 1, y: 0 })}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.35, ease: EASE }}
        className="absolute left-1/2 top-0 -translate-x-1/2 rounded-full bg-white/85 px-2.5 py-[5px] text-[0.75rem] font-medium text-ink shadow-[0_6px_14px_-8px_rgba(16,24,40,.4)]"
      >
        10x Throughput
      </m.span>
      <m.span
        initial={from({ opacity: 0, y: -8 })}
        {...on({ opacity: 1, y: 0 })}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.48, ease: EASE }}
        className="absolute right-0 top-[62px] rounded-full bg-white/85 px-2.5 py-[5px] text-[0.75rem] font-medium text-ink shadow-[0_6px_14px_-8px_rgba(16,24,40,.4)]"
      >
        −60% Cost
      </m.span>

      {/* bars */}
      <div className="absolute inset-x-[14px] bottom-[14px] flex items-end justify-between gap-[9px]">
        {BARS.map((b, i) => (
          <m.span
            key={i}
            initial={from({ height: 0, opacity: 0 })}
            {...on({ height: `${b.h}%`, opacity: 1 })}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.75, delay: b.delay, ease: EASE }}
            style={{ height: `${b.h}%` }}
            className="w-full rounded-t-[6px] bg-white/75 shadow-[inset_0_1px_0_#fff,0_1px_2px_rgba(80,110,40,.14)]"
          />
        ))}
      </div>

      {/* baseline */}
      <span className="absolute inset-x-[10px] bottom-[13px] h-px bg-ink/15" />
    </div>
  );
}

/* -------------------------------------------------------------- section -- */

/** The home page shows the first six services; /services lists all of them. */
const HOME_SERVICE_COUNT = 6;

export function Services() {
  const { on, from } = useReveal();
  const featured = services.slice(0, HOME_SERVICE_COUNT);
  const tones = serviceTones(featured);

  return (
    <section id="services" className="bg-page pb-[55px] pt-[120px] sm:pt-[171px]">
      <Container>
        <SectionHeading
          muted="How we turn technology"
          solid="into measurable growth"
          className="mb-[36px]"
        />

        <m.ul
          initial={from("hidden")}
          {...on("show")}
          viewport={{ once: true, amount: 0.15 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3 md:gap-[18px]"
        >
          {featured.map((card, i) => {
            const tone = tones[i];
            const lime = tone === "lime";
            const dark = isDarkTone(tone);
            const Icon = serviceIcons[card.icon];
            return (
              <m.li
                key={card.id}
                id={card.id}
                variants={{
                  hidden: { opacity: 0, y: 28, scale: 0.97 },
                  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: EASE } },
                }}
                className="group scroll-mt-28"
              >
                <Card tone={tone} className="flex h-full flex-col">
                  {/* -------------------------------------------- top artwork */}
                  <div className="mb-[1.15rem] grid min-h-[8.28rem] flex-1 place-items-center">
                    {lime ? (
                      <AfterChart />
                    ) : (
                      <IconDisc>
                        <Icon className="h-[2.1rem] w-[2.1rem]" strokeWidth={1.7} />
                      </IconDisc>
                    )}
                  </div>

                  {/* ------------------------------------------------- content */}
                  <h3 className="text-[1rem] font-semibold tracking-[-0.012em]">{card.title}</h3>
                  <p className={`mt-[0.5rem] max-w-[38ch] text-[0.875rem] leading-[1.5] ${dark ? "text-white/78" : "text-ink/70"}`}>
                    {card.summary}
                  </p>

                  <ul className="mt-[0.95rem] space-y-[0.56rem]">
                    {card.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`mt-[0.1rem] h-[0.86rem] w-[0.86rem] shrink-0 ${
                            dark ? "text-white/50" : lime ? "text-ink/45" : "text-ink/30"
                          }`}
                          strokeWidth={1.6}
                        />
                        <span className={`text-[0.875rem] leading-[1.45] ${dark ? "text-white/88" : "text-ink/85"}`}>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={`/services/${card.slug}`}
                    className={`mt-[1.1rem] inline-flex items-center gap-[0.4rem] text-[0.875rem] font-medium transition-colors ${
                      dark ? "text-white hover:text-white/70" : "text-ink hover:text-ink/70"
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
            className="group inline-flex items-center gap-[0.45rem] text-[0.9375rem] font-medium text-ink transition-colors hover:text-ink/70"
          >
            See all {services.length} services
            <ArrowUpRight className="h-[0.85rem] w-[0.85rem] transition-transform duration-300 ease-smooth group-hover:translate-x-[2px]" strokeWidth={2.4} />
          </a>
        </m.div>
      </Container>
    </section>
  );
}
