import React from "react";
import { Container } from "./Container";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Navy title band for inner pages. Sits under the fixed transparent Navbar
 * (which is styled for a dark backdrop) and echoes the home hero's blue glow
 * and faint grid.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  aside,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  /** Optional block rendered to the right on large screens (meta, stats). */
  aside?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 text-white">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(55%_70%_at_85%_10%,rgba(59,130,246,.28),transparent_70%)]" />
        <div className="absolute inset-0 bg-hero-grid bg-grid [mask-image:radial-gradient(70%_80%_at_70%_0%,#000_25%,transparent_100%)]" />
      </div>

      <Container className="relative z-10 pb-[3.5rem] pt-[108px] sm:pt-[120px] lg:pb-[4.5rem] lg:pt-[140px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className={aside ? "lg:col-span-7" : "lg:col-span-8"}>
            {eyebrow && (
              <Reveal delay={0.05}>
                <p className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-accent-300">{eyebrow}</p>
              </Reveal>
            )}
            <Reveal delay={0.12}>
              <h1 className="mt-[0.9rem] max-w-[20ch] text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[2.5rem] lg:text-[2.875rem]">
                {title}
              </h1>
            </Reveal>
            {intro && (
              <Reveal delay={0.2}>
                <p className="mt-[1.3rem] max-w-[36rem] text-[1rem] leading-[1.68] text-white/72">{intro}</p>
              </Reveal>
            )}
          </div>
          {aside && (
            <Reveal delay={0.28} className="lg:col-span-5 lg:self-end">
              {aside}
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
}
