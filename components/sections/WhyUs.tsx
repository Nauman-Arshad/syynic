"use client";

import React from "react";
import { m } from "framer-motion";
import { useReveal, EASE } from "@/lib/motion";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyUs } from "@/content/why-us";


const tones = {
  light: {
    card: "bg-gradient-to-b from-[#FCFCFC] to-[#F3F4F4] ring-1 ring-black/[.04] shadow-[inset_0_1px_0_rgba(255,255,255,.9),0_22px_44px_-32px_rgba(16,24,40,.42)]",
    title: "text-ink",
    body: "text-ink/75",
  },
  teal: {
    card: "bg-[#465F5F] shadow-[inset_0_1px_0_rgba(255,255,255,.14),0_26px_48px_-30px_rgba(20,40,40,.75)]",
    title: "text-white",
    body: "text-white/80",
  },
  charcoal: {
    card: "bg-slate2 shadow-[inset_0_1px_0_rgba(255,255,255,.12),0_26px_48px_-30px_rgba(12,24,26,.8)]",
    title: "text-white",
    body: "text-white/78",
  },
  lime: {
    card: "bg-lime-300 shadow-[inset_0_1px_0_rgba(255,255,255,.55),0_26px_48px_-30px_rgba(120,160,60,.8)]",
    title: "text-ink",
    body: "text-ink/80",
  },
} as const;

/** 12-column spans matching the comp's alternating wide / narrow rhythm. */
const spans = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"];

export function WhyUs() {
  const { on, from } = useReveal();

  return (
    <section id="why-us" className="bg-page pb-[28px] pt-[61px]">
      <Container>
        <SectionHeading
          muted="Why founders and operators"
          solid="choose to build with us"
          className="mb-[30px]"
        />

        <m.div
          initial={from("hidden")}
          {...on("show")}
          viewport={{ once: true, amount: 0.12 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          className="grid grid-cols-1 gap-[18px] md:grid-cols-12"
        >
          {whyUs.map((c, i) => {
            const t = tones[c.tone];
            return (
              <m.article
                key={c.title}
                variants={{
                  hidden: { opacity: 0, y: 28, scale: 0.975 },
                  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: EASE } },
                }}
                className={`${spans[i]} flex min-h-[11rem] flex-col rounded-[18px] p-[1.6rem] transition-transform duration-500 ease-smooth hover:-translate-y-[6px] sm:min-h-[12.8rem] ${t.card}`}
              >
                <h3 className={`text-[1.125rem] font-semibold tracking-[-0.012em] ${t.title}`}>
                  {c.title}
                </h3>
                <p className={`mt-auto max-w-[21rem] pt-[2.6rem] text-[1rem] leading-[1.62] ${t.body}`}>
                  {c.body}
                </p>
              </m.article>
            );
          })}
        </m.div>
      </Container>
    </section>
  );
}
