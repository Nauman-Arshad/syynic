"use client";

import React from "react";
import Image from "next/image";
import { m } from "framer-motion";
import { useReveal, EASE } from "@/lib/motion";
import { Container } from "@/components/layout/Container";
import { Stars } from "@/components/ui/Stars";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/content/testimonials";

/**
 * Client reviews. A distinct section with its own heading on the home page;
 * `embedded` drops the heading for use under the /reviews PageHero.
 */
export function Testimonials({ embedded = false }: { embedded?: boolean }) {
  const { on, from } = useReveal();

  return (
    <section id="reviews" aria-label="Client reviews" className={`bg-page ${embedded ? "py-[3.6rem]" : "pb-[3.4rem] pt-[4.2rem]"}`}>
      <Container>
        {!embedded && <SectionHeading muted="What clients say" solid="in their own words" className="mb-[2.4rem]" />}
        <m.ul
          initial={from("hidden")}
          {...on("show")}
          viewport={{ once: true, amount: 0.1 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-3"
        >
          {testimonials.map((t) => (
            <m.li
              key={t.name + t.quote.slice(0, 12)}
              variants={{
                hidden: { opacity: 0, y: 26, scale: 0.975 },
                show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.65, ease: EASE } },
              }}
              className="flex flex-col rounded-[16px] bg-gradient-to-b from-white to-[#F5F6F6] p-[1.1rem] ring-1 ring-black/[.04] shadow-[inset_0_1px_0_#fff,0_1px_2px_rgba(16,24,40,.04),0_24px_44px_-30px_rgba(16,24,40,.4)] transition-all duration-500 ease-smooth hover:-translate-y-[6px] hover:shadow-[0_34px_58px_-28px_rgba(16,24,40,.48)]"
            >
              <p className="text-[0.875rem] leading-[1.45] text-ink/90">{t.quote}</p>

              <div className="mt-[1.7rem] flex items-start gap-[0.7rem]">
                <span className="relative inline-block h-[2.15rem] w-[2.15rem] shrink-0 overflow-hidden rounded-[8px] shadow-[0_8px_18px_-10px_rgba(16,24,40,.6)] ring-1 ring-black/[.06]">
                  <Image src={t.face} alt="" fill sizes="40px" className="object-cover" />
                </span>

                <span className="mt-[0.15rem] h-[2rem] w-px bg-black/[.1]" aria-hidden />

                <div className="min-w-0">
                  <p className="text-[0.875rem] font-medium tracking-[-0.008em] text-ink">{t.name}</p>
                  <p className="mt-[0.1rem] text-[0.75rem] text-ink/60">{t.role}</p>
                  <Stars className="mt-[0.35rem]" size={17} />
                </div>
              </div>
            </m.li>
          ))}
        </m.ul>
      </Container>
    </section>
  );
}
