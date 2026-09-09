"use client";

import React from "react";
import Image from "next/image";
import {
  m,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ChevronRight } from "lucide-react";
import { useReveal, EASE } from "@/lib/motion";
import { Container } from "@/components/layout/Container";
import { Stars } from "@/components/ui/Stars";
import backdrop from "@/public/images/hero/backdrop.jpg";
import robot from "@/public/images/hero/robot.webp";
import { hero, heroFaces, heroStrip } from "@/content/hero";
import { links } from "@/lib/site";


/*
 * Entrance animations here are CSS keyframes (animate-rise, animate-rise-lg,
 * animate-fade-scale) rather than framer `initial`/`animate`. Framer applies
 * the hidden state as inline styles in the server HTML and only reveals the
 * element after hydration, which kept the headline (the page's largest paint)
 * invisible for seconds on slow devices. CSS runs as soon as styles load.
 */

/**
 * The hero's lit backdrop.
 *
 * The comp is a huge, softly-lit sphere sitting in the lower half of a black
 * stage: its horizon cuts across at ~46% of the section, the plane reads
 * near-white just inside that edge, falls away to charcoal on the right, and
 * carries a specular bloom behind the robot. It is a single photographic plate
 * in public/images/hero, cover-fitted so the horizon stays in frame.
 *
 * `drift` and `swell` are the scroll-linked values from the section: as the
 * hero leaves, the sphere sinks and grows a little, so the horizon slides out
 * of frame more slowly than the copy above it.
 */
function Stage({ drift, swell }: { drift?: MotionValue<number>; swell?: MotionValue<number> }) {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-[#050506]" />

      <div className="animate-fade-scale absolute inset-0">
        <m.div className="absolute inset-0" style={{ y: drift, scale: swell }}>
          {/*
           * The plate's horizon sits at ~50% of its own height, and the copy is
           * pinned in px from the top, so the plate is sized so its midline lands
           * a fixed 290px down at `lg`: a box `2H - 580` tall, centred on the
           * hero, has its midpoint at 290px whatever the hero height H (the
           * `min`/`max` guards keep it covering the hero when H < 580). Below
           * `lg` the copy stacks above the plate, so it's simply bottom-anchored.
           */}
          <div className="absolute inset-x-0 top-0 h-full lg:top-[min(0px,calc(580px_-_100%))] lg:h-[max(100%,calc(200%_-_580px))]">
            <Image
              src={backdrop}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-[50%_100%] lg:object-center"
            />
          </div>
        </m.div>
      </div>

      {/* keeps the nav band genuinely black */}
      <div className="absolute inset-x-0 top-0 h-[170px] bg-gradient-to-b from-[#020203] via-[#020203]/75 to-transparent" />
      {/* contact shadow where the sphere meets the page below */}
      <div className="absolute inset-x-0 bottom-0 h-[110px] bg-gradient-to-b from-transparent to-black/10" />
    </div>
  );
}

export function Hero() {
  const { on, from, reduce } = useReveal();
  const ref = React.useRef<HTMLElement>(null);

  /*
   * Scroll-linked exit.
   *
   * `progress` runs 0 → 1 across the hero's own travel out of the viewport, so
   * every value below is a position, not an event: scroll back up and the whole
   * composition reassembles in reverse. The spring adds just enough lag that the
   * layers settle rather than snap on a trackpad fling.
   *
   * Each layer moves at its own rate — copy leaves fastest, the card trails it,
   * the figure hangs back, and the sphere sinks slowest — which is what reads as
   * depth rather than "the section scrolled".
   */
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.35 });

  const copyY = useTransform(progress, [0, 1], [0, -180]);
  const copyOpacity = useTransform(progress, [0, 0.55], [1, 0]);
  const cardY = useTransform(progress, [0, 1], [0, -70]);
  const cardOpacity = useTransform(progress, [0, 0.7], [1, 0]);
  const robotY = useTransform(progress, [0, 1], [0, 70]);
  const robotScale = useTransform(progress, [0, 1], [1, 1.07]);
  const stripY = useTransform(progress, [0, 1], [0, -90]);
  const stripOpacity = useTransform(progress, [0, 0.45], [1, 0]);
  const stageY = useTransform(progress, [0, 1], [0, 110]);
  const stageScale = useTransform(progress, [0, 1], [1, 1.12]);
  /* lights-down veil: the stage dims as it hands the page to the next section */
  const veil = useTransform(progress, [0, 1], [0, 0.55]);

  /* Under reduced motion the hero simply sits still while the page scrolls. */
  const anim = <T,>(v: T) => (reduce ? undefined : v);

  return (
    <section
      ref={ref}
      id="top"
      className="grain relative isolate flex min-h-svh flex-col overflow-hidden"
    >
      <Stage drift={anim(stageY)} swell={anim(stageScale)} />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-start gap-10 pt-[128px] sm:pt-[140px] lg:grid-cols-12 lg:gap-6 lg:pt-[169px]">
          {/* ------------------------------------------------------ copy block */}
          <m.div
            style={{ y: anim(copyY), opacity: anim(copyOpacity) }}
            className="lg:col-span-7 xl:col-span-6"
          >
            <h1
              style={{ animationDelay: "0.12s" }}
              className="animate-rise max-w-[15ch] text-[2.75rem] font-medium leading-[1] tracking-[-0.035em] text-white sm:text-[3.75rem]"
            >
              {hero.headline}
            </h1>

            <p
              style={{ animationDelay: "0.21s" }}
              className="animate-rise mt-[1.3rem] max-w-[34rem] text-[1.25rem] leading-[1.6] text-white/85 sm:text-[1.375rem] [text-shadow:0_1px_3px_rgba(0,0,0,.45)] lg:text-[#1B1C1E] lg:[text-shadow:none]"
            >
              {hero.subheadline}
            </p>

            <div
              style={{ animationDelay: "0.3s" }}
              className="animate-rise mt-[2.1rem] flex flex-wrap items-center gap-x-[1rem] gap-y-4"
            >
              <a
                href={links.bookCall}
                className="rounded-full bg-ink px-[1.9rem] py-[0.8rem] text-[1.0625rem] font-medium text-white ring-1 ring-white/20 lg:ring-0 shadow-[0_16px_34px_-16px_rgba(0,0,0,.85)] transition-all duration-300 ease-smooth hover:-translate-y-[2px] hover:shadow-[0_24px_46px_-18px_rgba(0,0,0,.9)] active:translate-y-0"
              >
                {hero.primaryCta}
              </a>
              <a
                href={links.work}
                className="group inline-flex items-center gap-[0.4rem] text-[1.0625rem] font-medium text-white/95 [text-shadow:0_1px_3px_rgba(0,0,0,.35)] transition-colors hover:text-white lg:text-ink lg:[text-shadow:none] lg:hover:text-ink/70"
              >
                {hero.secondaryCta}
                <ChevronRight
                  className="h-[0.8rem] w-[0.8rem] transition-transform duration-300 ease-smooth group-hover:translate-x-1"
                  strokeWidth={2.2}
                />
              </a>
            </div>
          </m.div>

          {/* ----------------------------------------------------- robot + card */}
          <m.div
            style={{ y: anim(robotY), scale: anim(robotScale) }}
            className="relative lg:col-span-5 xl:col-span-6"
          >
            <div
              style={{ animationDelay: "0.1s" }}
              className="animate-rise-lg relative mx-auto aspect-[1422/1106] w-[min(88%,340px)] lg:-mt-[36px] lg:mr-0 lg:w-[62%] lg:min-w-[380px] lg:max-w-[560px]"
            >
              {/* soft bloom so the cutout sits in the stage light rather than on it */}
              <span className="absolute -inset-x-[20%] bottom-[-6%] top-[35%] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,.28),rgba(255,255,255,0)_72%)] blur-2xl" />

              <div className="animate-floaty h-full w-full">
                <Image
                  src={robot}
                  alt="A humanoid AI assistant reviewing a dashboard on a tablet"
                  fill
                  priority
                  sizes="(max-width: 1023px) 340px, 560px"
                  className="object-contain object-bottom drop-shadow-[0_30px_50px_rgba(0,0,0,.55)]"
                />
              </div>
            </div>

            {/* ---------------------------------------------- social proof card */}
            <m.div style={{ y: anim(cardY), opacity: anim(cardOpacity) }} className="mx-auto mt-8 w-[min(330px,100%)] lg:mr-0 lg:mt-6 lg:w-[19.3rem]">
            <div
              style={{ animationDelay: "0.4s" }}
              className="animate-rise rounded-[14px] border border-white/40 bg-white/[.17] px-[0.45rem] py-[0.72rem] [box-shadow:inset_0_1px_0_rgba(255,255,255,.45),0_26px_60px_-28px_rgba(0,0,0,.7)] shadow-[0_26px_60px_-28px_rgba(0,0,0,.7)] backdrop-blur-md"
            >
              <div className="flex items-center gap-[0.7rem]">
                <div className="flex shrink-0 -space-x-[1.05rem]">
                  {heroFaces.map((src, i) => (
                    <span
                      key={src}
                      className="relative inline-block h-[2.85rem] w-[2.85rem] overflow-hidden rounded-full ring-[2.5px] ring-white/95"
                      style={{ zIndex: heroFaces.length - i }}
                    >
                      <Image src={src} alt="" fill sizes="48px" className="object-cover" />
                    </span>
                  ))}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-[0.55rem]">
                    <span className="text-[1.5rem] font-semibold leading-none tracking-[-0.02em] text-[#1B2340]">
                      {hero.rating}
                    </span>
                    <Stars size={14} />
                  </div>
                  <p className="mt-[0.38rem] truncate text-[0.875rem] font-medium text-[#1B2340]">
                    {hero.trustLine}
                  </p>
                </div>
              </div>
            </div>
            </m.div>
          </m.div>
        </div>
      </Container>

      {/* ---------------------------------------------------------- value strip */}
      <Container className="relative z-10 mt-auto pb-[102px] pt-[4rem]">
        <m.ul
          initial={from("hidden")}
          {...on("show")}
          style={{ y: anim(stripY), opacity: anim(stripOpacity) }}
          viewport={{ once: true, amount: 0.4 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-[1.4rem]"
        >
          {heroStrip.map((s) => (
            <m.li
              key={s.step}
              variants={{
                hidden: { opacity: 0, y: 18 },
                show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
              }}
              className="flex items-start gap-[0.55rem]"
            >
              <span className="mt-[-0.15rem] shrink-0 text-[1.15rem] font-medium tracking-[-0.02em] text-ink/45">
                {s.step}
              </span>
              <p className="max-w-[15rem] text-[0.75rem] leading-[1.5] text-ink/70">{s.copy}</p>
            </m.li>
          ))}
        </m.ul>
      </Container>

      <m.div
        aria-hidden
        style={{ opacity: anim(veil) }}
        className="pointer-events-none absolute inset-0 z-20 bg-[#050506]"
      />
    </section>
  );
}
