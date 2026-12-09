"use client";

import React from "react";
import { m } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useReveal, EASE } from "@/lib/motion";
import { Container } from "@/components/layout/Container";
import { Stars } from "@/components/ui/Stars";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Testimonial } from "@/lib/cms/types";
import { upworkProfile } from "@/lib/site";

/** Two-letter initials for the avatar disc ("Culture Shift Advisors" → "CS"). */
const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");

/** How many reviews the home page shows; /reviews shows them all. */
const HOME_COUNT = 6;

/**
 * Client reviews from Upwork. A distinct section with its own heading on the
 * home page; `embedded` drops the heading and shows every review, for use
 * under the /reviews PageHero.
 */
export function Testimonials({ testimonials, embedded = false }: { testimonials: readonly Testimonial[]; embedded?: boolean }) {
  const { on, from } = useReveal();
  const list = embedded ? testimonials : testimonials.slice(0, HOME_COUNT);

  return (
    <section id="reviews" aria-label="Client reviews" className={`bg-page ${embedded ? "py-[3.6rem]" : "py-[64px] sm:py-[96px]"}`}>
      <Container>
        {!embedded && <SectionHeading muted="What clients say" solid="in their own words" className="mb-8 sm:mb-12" />}
        <m.ul
          initial={from("hidden")}
          {...on("show")}
          viewport={{ once: true, amount: 0.05 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-3"
        >
          {list.map((t) => (
            <m.li
              key={t.client + t.quote.slice(0, 16)}
              variants={{
                hidden: { opacity: 0, y: 26, scale: 0.975 },
                show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.65, ease: EASE } },
              }}
              className="flex flex-col rounded-[20px] bg-white p-[1.5rem] ring-1 ring-ink/[.06] shadow-card transition-all duration-500 ease-smooth hover:-translate-y-[6px] hover:shadow-lift"
            >
              <Stars count={t.rating} size={15} />
              <p className="mb-6 mt-4 text-[0.9375rem] leading-[1.65] text-ink/85">&ldquo;{t.quote}&rdquo;</p>

              <div className="mt-auto flex items-center gap-[0.75rem] border-t border-ink/[.06] pt-[1.1rem]">
                <span
                  aria-hidden
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent-50 text-[0.8125rem] font-semibold text-accent-700 ring-1 ring-accent-100"
                >
                  {initials(t.client)}
                </span>
                <div className="min-w-0">
                  <p className="text-[0.875rem] font-semibold tracking-[-0.008em] text-ink">{t.client}</p>
                  <p className="mt-[0.1rem] text-[0.8125rem] text-muted">
                    {t.project} · <span className="text-ink/60">via Upwork</span>
                  </p>
                </div>
              </div>
            </m.li>
          ))}
        </m.ul>

        <div className="mt-10 text-center">
          <a
            href={upworkProfile}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-[0.45rem] rounded-full px-5 py-2.5 text-[0.9375rem] font-semibold text-accent-700 ring-1 ring-accent-200 transition-colors hover:bg-accent-50"
          >
            See every review on Upwork
            <ArrowUpRight className="h-[0.85rem] w-[0.85rem] transition-transform duration-300 ease-smooth group-hover:translate-x-[2px]" strokeWidth={2.4} />
          </a>
        </div>
      </Container>
    </section>
  );
}
