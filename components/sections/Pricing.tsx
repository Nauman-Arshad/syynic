"use client";

import React from "react";
import { m, AnimatePresence } from "framer-motion";
import { useReveal, EASE } from "@/lib/motion";
import { Container } from "@/components/layout/Container";
import { DisplayHeading } from "@/components/ui/SectionHeading";
import { plans } from "@/content/pricing";
import { links } from "@/lib/site";

type Cycle = "monthly" | "yearly";

/* --------------------------------------------------------------- toggle -- */

function BillingToggle({
  cycle,
  onChange,
}: {
  cycle: Cycle;
  onChange: (c: Cycle) => void;
}) {
  return (
    <div className="flex justify-center">
      <div className="relative flex items-center gap-1 rounded-full bg-[#F1F1F1] p-[6px] pr-[7px] shadow-[inset_0_1px_2px_rgba(16,24,40,.06),0_1px_0_#fff]">
        {(["monthly", "yearly"] as const).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => onChange(c)}
            aria-pressed={cycle === c}
            className={`relative rounded-full px-[1.05rem] py-[0.42rem] text-[0.875rem] transition-colors duration-300 ${
              cycle === c ? "text-ink" : "text-ink/65 hover:text-ink/85"
            }`}
          >
            {c === "monthly" ? "Monthly" : "Yearly"}
            {cycle === c && (
              <m.span
                layoutId="billing-underline"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className="absolute -bottom-[7px] left-3 right-3 h-[3px] rounded-full bg-ink"
              />
            )}
          </button>
        ))}

        <button
          type="button"
          onClick={() => onChange("yearly")}
          className="ml-1 rounded-full bg-white px-[0.9rem] py-[0.42rem] text-[0.875rem] text-ink shadow-[0_1px_0_rgba(255,255,255,.9),0_8px_18px_-10px_rgba(16,24,40,.4)] ring-1 ring-black/[.04] transition-all duration-300 ease-smooth hover:-translate-y-[1px] hover:shadow-[0_12px_24px_-10px_rgba(16,24,40,.5)]"
        >
          30% off
        </button>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- price -- */

function Price({ value }: { value: number }) {
  return (
    <div className="flex items-baseline gap-3">
      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={value}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.28, ease: EASE }}
          className="text-[1.875rem] font-medium leading-none tracking-[-0.035em] text-ink"
        >
          ${value.toLocaleString("en-US")}
        </m.span>
      </AnimatePresence>
      <span className="text-[0.875rem] text-ink/70">/month</span>
    </div>
  );
}

/* --------------------------------------------------------------- section -- */

/**
 * `embedded` renders the plans without the section heading and the home page's
 * deep top padding, for use under a PageHero on /pricing.
 */
export function Pricing({ embedded = false }: { embedded?: boolean }) {
  const [cycle, setCycle] = React.useState<Cycle>("monthly");
  const { on, from } = useReveal();

  return (
    <section id="pricing" className={`bg-page ${embedded ? "pb-[3rem] pt-[3.6rem]" : "pb-[59px] pt-[131px]"}`}>
      <Container>
        {embedded ? (
          <h2 className="sr-only">Engagement models</h2>
        ) : (
          <DisplayHeading className="mb-[2.9rem]">Engagement Models</DisplayHeading>
        )}

        <BillingToggle cycle={cycle} onChange={setCycle} />

        <m.div
          initial={from("hidden")}
          {...on("show")}
          viewport={{ once: true, amount: 0.12 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.11, delayChildren: 0.05 } } }}
          className="mt-[1.1rem] grid grid-cols-1 items-start gap-[18px] md:grid-cols-3"
        >
          {plans.map((plan) => {
            const lime = plan.tone === "lime";
            const badge = "badge" in plan ? plan.badge : undefined;

            return (
              <m.article
                key={plan.name}
                variants={{
                  hidden: { opacity: 0, y: 30, scale: 0.975 },
                  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: EASE } },
                }}
                className={[
                  "flex flex-col rounded-[18px] p-[1.25rem] transition-all duration-500 ease-smooth hover:-translate-y-[7px]",
                  lime
                    ? "bg-lime-300 shadow-[inset_0_1px_0_rgba(255,255,255,.5),0_1px_2px_rgba(16,24,40,.05),0_28px_52px_-32px_rgba(120,160,60,.8)] hover:shadow-[0_38px_66px_-30px_rgba(120,160,60,.95)]"
                    : "bg-gradient-to-b from-white to-[#F5F6F6] ring-1 ring-black/[.04] shadow-[inset_0_1px_0_#fff,0_1px_2px_rgba(16,24,40,.05),0_34px_60px_-30px_rgba(16,24,40,.45)] hover:shadow-[inset_0_1px_0_#fff,0_44px_74px_-30px_rgba(16,24,40,.5)]",
                ].join(" ")}
              >
                {/* ------------------------------------------- name + badge */}
                <div className="flex items-center gap-4">
                  <h3 className="text-[1rem] font-semibold tracking-[-0.012em] text-ink">
                    {plan.name}
                  </h3>
                  {badge && (
                    <span className="rounded-full bg-chip-dark px-[1rem] py-[0.45rem] text-[0.875rem] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,.28),0_10px_20px_-12px_rgba(16,24,40,.8)]">
                      {badge}
                    </span>
                  )}
                </div>

                {/* ------------------------------------------------- price */}
                <div className="mt-[1rem]">
                  <Price value={plan.price[cycle]} />
                </div>

                <p className="mt-[0.9rem] max-w-[42ch] text-[0.875rem] leading-[1.6] text-ink/80">
                  {plan.blurb}
                </p>

                {/* --------------------------------------------------- cta */}
                <a
                  href={links.bookCall}
                  className={[
                    "mt-[1.1rem] block rounded-full py-[0.72rem] text-center text-[0.875rem] font-medium transition-all duration-300 ease-smooth active:translate-y-0",
                    lime
                      ? "bg-lime-200 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,.85),0_10px_22px_-12px_rgba(120,160,60,.9)] hover:-translate-y-[2px] hover:bg-lime-100 hover:shadow-[0_18px_32px_-14px_rgba(120,160,60,1)]"
                      : "bg-ink text-white shadow-[0_14px_28px_-14px_rgba(0,0,0,.85)] hover:-translate-y-[2px] hover:shadow-[0_22px_40px_-16px_rgba(0,0,0,.9)]",
                  ].join(" ")}
                >
                  {plan.cta}
                </a>

                {/* ----------------------------------------------- divider */}
                <div
                  className={`dashed-rule my-[1.1rem] ${lime ? "text-ink/25" : "text-ink/15"}`}
                  aria-hidden
                />

                {/* ---------------------------------------------- features */}
                <ul className="space-y-[0.82rem]">
                  {plan.features.map((f) => (
                    <li key={f} className="pl-[1rem] text-[0.875rem] leading-[1.4] text-ink/85">
                      {f}
                    </li>
                  ))}
                </ul>
              </m.article>
            );
          })}
        </m.div>
      </Container>
    </section>
  );
}
