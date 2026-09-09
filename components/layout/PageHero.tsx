import React from "react";
import { Container } from "./Container";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Dark title band for inner pages. Sits under the fixed transparent Navbar
 * (which is styled for a black backdrop) and echoes the home hero's black
 * stage with a soft spotlight and film grain, minus the photographic plate.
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
    <section className="grain relative isolate overflow-hidden bg-[#050506] text-white">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(120%_130%_at_50%_115%,#2A2A2C_0%,#171719_46%,#050506_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[52%] bg-[radial-gradient(60%_100%_at_50%_110%,rgba(255,255,255,.28)_0%,rgba(255,255,255,.10)_45%,rgba(255,255,255,0)_85%)]" />
      </div>

      <Container className="relative z-10 pb-[4.4rem] pt-[128px] sm:pt-[140px] lg:pb-[5.4rem] lg:pt-[169px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className={aside ? "lg:col-span-7" : "lg:col-span-8"}>
            {eyebrow && (
              <Reveal delay={0.05}>
                <p className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-lime-300">{eyebrow}</p>
              </Reveal>
            )}
            <Reveal delay={0.12}>
              <h1 className="mt-[0.9rem] max-w-[18ch] text-[2.4rem] font-medium leading-[1.05] tracking-[-0.03em] sm:text-[3.1rem]">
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
