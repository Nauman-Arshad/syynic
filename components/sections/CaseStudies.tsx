"use client";

import React from "react";
import Image from "next/image";
import { m } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useReveal, EASE } from "@/lib/motion";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { CaseStudy } from "@/lib/cms/types";

/**
 * Four outcome-led case study cards, each linking to its page under /work.
 */
export function CaseStudies({ caseStudies }: { caseStudies: readonly CaseStudy[] }) {
  const { on, from } = useReveal();

  return (
    <section id="work" className="bg-page pb-[64px] pt-[96px] sm:pb-[96px] sm:pt-[128px]">
      <Container>
        <SectionHeading muted="Selected work" solid="Outcomes we have shipped" className="mb-8 sm:mb-12" />

        <m.ul
          initial={from("hidden")}
          {...on("show")}
          viewport={{ once: true, amount: 0.05 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
          className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 xl:grid-cols-4"
        >
          {caseStudies.map((c) => (
            <m.li
              key={c.title}
              variants={{
                hidden: { opacity: 0, y: 26, scale: 0.975 },
                show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.65, ease: EASE } },
              }}
              className="group flex flex-col overflow-hidden rounded-[18px] bg-white pb-[1rem] ring-1 ring-ink/[.07] shadow-card transition-all duration-500 ease-smooth hover:-translate-y-[6px] hover:shadow-lift"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy-900">
                <Image
                  src={c.image}
                  alt={c.imageAlt}
                  fill
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 300px"
                  className="object-cover transition-transform duration-[900ms] ease-smooth group-hover:scale-[1.06]"
                />
              </div>

              <h3 className="mt-[1rem] min-h-[2.6rem] px-[1rem] text-[0.9375rem] font-semibold leading-[1.4] tracking-[-0.012em] text-ink">
                {c.title}
              </h3>
              <p className="mt-[0.45rem] px-[1rem] text-[0.875rem] leading-[1.55] text-muted">{c.outcome}</p>

              <div className="mt-auto flex items-center justify-between gap-3 px-[1rem] pt-[1rem]">
                <span className="rounded-full bg-accent-50 px-[0.7rem] py-[0.35rem] text-[0.75rem] font-semibold text-accent-700 ring-1 ring-accent-100">
                  {c.result}
                </span>
                <a
                  href={`/work/${c.slug}`}
                  aria-label={`Read the case study: ${c.title}`}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-navy-900 text-white transition-all duration-300 ease-smooth group-hover:translate-x-[2px] group-hover:bg-accent-600"
                >
                  <ArrowUpRight className="h-[0.85rem] w-[0.85rem]" strokeWidth={2.2} />
                </a>
              </div>
            </m.li>
          ))}
        </m.ul>
      </Container>
    </section>
  );
}
