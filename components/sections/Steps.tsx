"use client";

import React from "react";
import Image from "next/image";
import { m } from "framer-motion";
import { useReveal, EASE } from "@/lib/motion";
import { Search, CodeXml, Rocket } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { steps } from "@/content/steps";
import { images } from "@/lib/images";


/**
 * Dot highlighted on each card, mirroring the source comp exactly.
 * (The comp lights 2 / 1 / 3 — set this to [0, 1, 2] for "you are here" order.)
 */
const ACTIVE_DOT = [1, 0, 2];

function IconTile({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative grid h-[3rem] w-[3rem] shrink-0 place-items-center rounded-[12px] bg-tile-dark text-white shadow-[inset_0_1px_0_rgba(255,255,255,.28),0_12px_22px_-12px_rgba(16,24,40,.6)]">
      {children}
    </span>
  );
}

function Dots({ active }: { active: number }) {
  return (
    <span className="flex items-center gap-[6px]">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={`h-[0.35rem] w-[0.35rem] rounded-full transition-colors duration-300 ${
            i === active ? "bg-ink" : "bg-ink/20"
          }`}
        />
      ))}
    </span>
  );
}

function StepCard({
  index,
  children,
  className = "",
}: {
  index: number;
  children: React.ReactNode;
  className?: string;
}) {
  const s = steps[index];
  const { on, from } = useReveal();
  const Icon = s.icon === "search" ? Search : s.icon === "code" ? CodeXml : Rocket;

  return (
    <m.article
      initial={from({ opacity: 0, y: 30, scale: 0.98 })}
      {...on({ opacity: 1, y: 0, scale: 1 })}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, delay: index * 0.08, ease: EASE }}
      className={`flex flex-col rounded-[20px] bg-gradient-to-b from-[#FCFCFC] to-[#F3F4F4] p-[21px] shadow-[inset_0_1px_0_rgba(255,255,255,.9),0_1px_2px_rgba(16,24,40,.05),0_18px_34px_-22px_rgba(16,24,40,.5)] ring-1 ring-black/[.035] transition-shadow duration-500 ease-smooth hover:shadow-[inset_0_1px_0_rgba(255,255,255,.9),0_32px_60px_-30px_rgba(16,24,40,.5)] ${className}`}
    >
      <IconTile>
        <Icon className="h-[22px] w-[22px]" strokeWidth={2} />
      </IconTile>

      <h3 className="mt-[0.65rem] text-[1rem] font-semibold tracking-[-0.012em] text-ink">{s.title}</h3>
      <p className="mt-[0.6rem] max-w-[46ch] text-[0.875rem] leading-[1.6] text-ink/75">{s.body}</p>

      <div className="mt-[1rem] h-px w-full bg-black/[.07]" />

      <div className="mt-[1.45rem] flex items-center justify-between">
        <span className="text-[1.8125rem] font-medium leading-none tracking-[-0.03em] text-ink">
          {s.n}
        </span>
        <Dots active={ACTIVE_DOT[index]} />
      </div>

      {children}
    </m.article>
  );
}

export function Steps() {
  return (
    <section id="process" className="bg-page pb-[60px] pt-[55px]">
      <Container>
        <SectionHeading
          muted="From first call to production"
          solid="in three clear phases"
          className="mb-[42px]"
        />

        <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
          {/* ------------------------------------------------- left column */}
          <div className="flex flex-col gap-[18px]">
            <StepCard index={0}>
              <div className="relative mt-[1.4rem] aspect-[374/154] w-full overflow-hidden rounded-[12px] bg-[#EDEEEF]">
                <Image
                  src={images.stepOne}
                  alt="A human hand and a robotic hand reaching toward each other"
                  fill
                  sizes="(max-width: 768px) 92vw, 44vw"
                  className="object-cover transition-transform duration-[900ms] ease-smooth hover:scale-[1.04]"
                />
              </div>
            </StepCard>

            <StepCard index={2} className="md:flex-1">
              <div className="relative mt-[1.4rem] aspect-[374/154] w-full overflow-hidden rounded-[12px] bg-[#1A1A1C] md:flex-1">
                <Image
                  src={images.stepThree}
                  alt="A dark call-routing device with a red indicator light"
                  fill
                  sizes="(max-width: 768px) 92vw, 44vw"
                  className="object-cover transition-transform duration-[900ms] ease-smooth hover:scale-[1.04]"
                />
              </div>
            </StepCard>
          </div>

          {/* ------------------------------------------------ right column */}
          <StepCard index={1} className="md:h-full">
            <div className="relative mt-[1.4rem] aspect-[374/470] w-full overflow-hidden rounded-[12px] bg-[#EDEEEF] md:aspect-auto md:min-h-[360px] md:flex-1">
              <Image
                src={images.stepTwo}
                alt="A robotic hand holding up a smartphone"
                fill
                sizes="(max-width: 768px) 92vw, 44vw"
                className="object-cover object-center transition-transform duration-[900ms] ease-smooth hover:scale-[1.04]"
              />
            </div>
          </StepCard>
        </div>
      </Container>
    </section>
  );
}
