"use client";

import React from "react";
import Image from "next/image";
import { m } from "framer-motion";
import { Cpu, Layers, LifeBuoy, Users, Zap } from "lucide-react";
import { useReveal, EASE } from "@/lib/motion";
import { Container } from "@/components/layout/Container";
import type { HomePage } from "@/lib/cms/types";

const icons = [Cpu, Zap, Layers, LifeBuoy];

/**
 * Photo-led split: a tall team photo with a card laid over it on the left,
 * the heading and four reasons on the right. Stacks on phones.
 */
export function WhyUs({ reasons, photo }: { reasons: HomePage["whyUs"]; photo: HomePage["whyUsPhoto"] }) {
  const { on, from } = useReveal();

  return (
    <section id="why-us" className="bg-white py-[64px] sm:py-[96px]">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* ---------------------------------------------------------- photo */}
          <m.div
            initial={from({ opacity: 0, y: 30 })}
            {...on({ opacity: 1, y: 0 })}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="relative lg:col-span-5"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-navy-900 shadow-lift sm:aspect-[16/10] lg:aspect-[4/5]">
              <Image
                src={photo.image}
                alt={photo.alt}
                fill
                sizes="(max-width: 1024px) 92vw, 480px"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy-950/70 to-transparent" />
            </div>

            <div className="absolute bottom-5 left-5 right-5 flex items-start gap-3 rounded-[18px] bg-white/95 p-4 shadow-lift ring-1 ring-ink/[.06] backdrop-blur sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-[19rem]">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] bg-accent-600 text-white">
                <Users className="h-[1.1rem] w-[1.1rem]" strokeWidth={2} />
              </span>
              <div>
                <p className="text-[0.9375rem] font-semibold tracking-[-0.01em] text-ink">{photo.badgeTitle}</p>
                <p className="mt-0.5 text-[0.8125rem] leading-[1.5] text-muted">{photo.badgeBody}</p>
              </div>
            </div>
          </m.div>

          {/* -------------------------------------------------------- reasons */}
          <div className="lg:col-span-7">
            <m.h2
              initial={from({ opacity: 0, y: 20 })}
              {...on({ opacity: 1, y: 0 })}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="text-[1.9rem] font-semibold leading-[1.25] tracking-[-0.025em] sm:text-[2.4rem]"
            >
              <span className="block text-muted-soft">Why founders and operators</span>
              <span className="block text-ink">choose to build with us</span>
            </m.h2>

            <m.ul
              initial={from("hidden")}
              {...on("show")}
              viewport={{ once: true, amount: 0.1 }}
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
              className="mt-10 grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2"
            >
              {reasons.map((c, i) => {
                const Icon = icons[i % icons.length];
                return (
                  <m.li
                    key={c.title}
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
                    }}
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-[12px] bg-accent-50 text-accent-600 ring-1 ring-accent-100">
                      <Icon className="h-[1.2rem] w-[1.2rem]" strokeWidth={2} />
                    </span>
                    <h3 className="mt-4 text-[1.125rem] font-semibold tracking-[-0.018em] text-ink">{c.title}</h3>
                    <p className="mt-2 text-[0.9375rem] leading-[1.65] text-muted">{c.body}</p>
                  </m.li>
                );
              })}
            </m.ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
