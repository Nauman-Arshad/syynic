"use client";

import React from "react";
import Image from "next/image";
import { m } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useReveal, EASE } from "@/lib/motion";
import { Container } from "@/components/layout/Container";
import { DisplayHeading } from "@/components/ui/SectionHeading";
import { caseStudies } from "@/content/case-studies";

/**
 * Four outcome-led case study cards, each linking to its page under /work.
 */
export function CaseStudies() {
  const { on, from } = useReveal();

  return (
    <section id="work" className="bg-page pb-[25px] pt-[22px]">
      <Container>
        <DisplayHeading className="mb-[3.1rem]">Selected Work</DisplayHeading>

        <m.ul
          initial={from("hidden")}
          {...on("show")}
          viewport={{ once: true, amount: 0.15 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09 } } }}
          className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4"
        >
          {caseStudies.map((c) => (
            <m.li
              key={c.title}
              variants={{
                hidden: { opacity: 0, y: 26, scale: 0.975 },
                show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.65, ease: EASE } },
              }}
              className="group flex flex-col overflow-hidden rounded-[14px] bg-gradient-to-b from-white to-[#F4F5F5] pb-[0.9rem] ring-1 ring-black/[.04] shadow-[inset_0_1px_0_#fff,0_1px_2px_rgba(16,24,40,.04),0_24px_44px_-30px_rgba(16,24,40,.42)] transition-all duration-500 ease-smooth hover:-translate-y-[6px] hover:shadow-[0_34px_58px_-28px_rgba(16,24,40,.5)]"
            >
              <div className="relative aspect-[201/80] w-full overflow-hidden bg-[#1B1030]">
                <Image
                  src={c.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 260px"
                  className="object-cover transition-transform duration-[900ms] ease-smooth group-hover:scale-[1.06]"
                />
              </div>

              <h3 className="mt-[0.9rem] min-h-[2.6rem] px-[0.75rem] text-[0.875rem] font-medium leading-[1.45] tracking-[-0.008em] text-ink">
                {c.title}
              </h3>
              <p className="mt-[0.4rem] px-[0.75rem] text-[0.875rem] leading-[1.5] text-ink/70">{c.outcome}</p>

              <div className="mt-auto flex items-center justify-between gap-3 px-[0.75rem] pt-[0.9rem]">
                <span className="rounded-full bg-lime-300 px-[0.7rem] py-[0.35rem] text-[0.75rem] font-medium text-ink shadow-[inset_0_1px_0_rgba(255,255,255,.6)]">
                  {c.result}
                </span>
                <a
                  href={`/work/${c.slug}`}
                  aria-label={`Read the case study: ${c.title}`}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform duration-300 ease-smooth group-hover:translate-x-[2px]"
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
