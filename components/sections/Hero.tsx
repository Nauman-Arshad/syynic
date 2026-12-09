import React from "react";
import Image from "next/image";
import { ArrowRight, BadgeCheck, Check } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Stars } from "@/components/ui/Stars";
import type { HomePage } from "@/lib/cms/types";
import { links } from "@/lib/site";

/*
 * Full-bleed photo hero. The photo is the page's largest paint, so it loads
 * with `priority`; the copy sits bottom-left over a navy gradient that keeps
 * white text readable whatever part of the photo it lands on.
 *
 * Entrance animations are CSS keyframes (animate-rise) rather than framer
 * `initial`/`animate`: framer hides elements until hydration, which held back
 * the headline on slow devices. The reduced-motion rule in globals.css stills
 * them.
 */
export function Hero({ hero, proof, strip }: { hero: HomePage["hero"]; proof: HomePage["heroProof"]; strip: HomePage["heroStrip"] }) {
  const lead = hero.headline.slice(0, hero.headline.length - hero.headlineAccent.length).trim();

  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy-950 text-white">
      {/* ----------------------------------------------------------- photo */}
      <div className="absolute inset-0 -z-10">
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          priority
          quality={85}
          sizes="100vw"
          className="animate-fade-scale object-cover object-[68%_center]"
        />
        {/* left-to-right wash for the copy, plus a top band for the navbar and
            a bottom fade into the metrics card */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/70 to-navy-950/10" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-navy-950/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-navy-950 via-navy-950/70 to-transparent" />
      </div>

      <Container className="relative flex w-full flex-1 flex-col pb-[7.5rem] pt-[100px] sm:pt-[112px] lg:pb-[8rem] lg:pt-[120px]">
        <div className="my-auto max-w-[40rem] py-6 lg:py-8">
          <p
            style={{ animationDelay: "0.05s" }}
            className="animate-rise inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[0.75rem] font-medium text-white/90 backdrop-blur-md sm:px-3.5 sm:text-[0.8125rem]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent-400 shadow-[0_0_0_4px_rgba(94,149,248,.25)]" />
            {hero.eyebrow}
          </p>

          <h1
            style={{ animationDelay: "0.12s" }}
            className="animate-rise mt-5 max-w-[17ch] text-[2.25rem] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[2.875rem] lg:text-[3.25rem] xl:text-[3.5rem]"
          >
            {lead}{" "}
            <span className="bg-gradient-to-r from-accent-300 to-accent-400 bg-clip-text text-transparent">
              {hero.headlineAccent}
            </span>
          </h1>

          <p
            style={{ animationDelay: "0.21s" }}
            className="animate-rise mt-5 max-w-[34rem] text-[1rem] leading-[1.65] text-white/80 sm:text-[1.0625rem]"
          >
            {hero.subheadline}
          </p>

          <div style={{ animationDelay: "0.3s" }} className="animate-rise mt-7 flex flex-wrap items-center gap-3">
            <a
              href={links.bookCall}
              className="group inline-flex items-center gap-2 rounded-full bg-accent-500 px-5 py-3 text-[0.9375rem] font-semibold sm:px-6 sm:text-[1rem] text-white shadow-accentGlow transition-all duration-300 ease-smooth hover:-translate-y-[2px] hover:bg-accent-400 active:translate-y-0"
            >
              {hero.primaryCta}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 ease-smooth group-hover:translate-x-0.5"
                strokeWidth={2.4}
              />
            </a>
            <a
              href={links.work}
              className="inline-flex items-center rounded-full border border-white/25 bg-white/5 px-5 py-3 text-[0.9375rem] font-medium sm:px-6 sm:text-[1rem] text-white backdrop-blur-md transition-colors duration-300 hover:border-white/40 hover:bg-white/15"
            >
              {hero.secondaryCta}
            </a>
          </div>

          {/* ------------------------------------------- track record (Upwork) */}
          <a
            href={links.reviews}
            style={{ animationDelay: "0.4s" }}
            className="animate-rise group mt-8 inline-flex items-center gap-3.5 rounded-[16px] border border-white/15 bg-white/[.07] py-2.5 pl-2.5 pr-4 backdrop-blur-md transition-colors duration-300 hover:bg-white/[.12]"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[12px] bg-[#14A800] text-white">
              <BadgeCheck className="h-5 w-5" strokeWidth={2.2} />
            </span>
            <span>
              <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-[0.9375rem] font-semibold text-white">{proof.badge}</span>
                <Stars size={13} />
              </span>
              <span className="mt-0.5 block text-[0.8125rem] text-white/70">
                {proof.detail} ·{" "}
                <span className="font-medium text-white/90 underline-offset-2 group-hover:underline">{proof.link}</span>
              </span>
            </span>
          </a>
        </div>

        {/* ------------------------------------------------------ value strip */}
        <ul className="grid grid-cols-1 gap-5 border-t border-white/15 pt-7 sm:grid-cols-3">
          {strip.map((copy) => (
            <li key={copy} className="flex items-start gap-3">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent-500/25 text-accent-200">
                <Check className="h-3.5 w-3.5" strokeWidth={2.6} />
              </span>
              <p className="max-w-[18rem] text-[0.9375rem] leading-[1.5] text-white/85">{copy}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
