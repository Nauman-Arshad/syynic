"use client";

import React from "react";
import { m } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useReveal, EASE } from "@/lib/motion";
import { Container } from "./Container";
import { footerColumns, footerCta } from "@/content/footer";
import { links, site, social } from "@/lib/site";
import { socialIcons } from "@/components/ui/SocialIcons";


export function Footer() {
  const { on, from } = useReveal();

  return (
    <footer
      className="relative isolate overflow-hidden bg-[#1D1D1F] pb-[3.9rem] pt-[3.8rem] text-white"
    >
      {/* spotlight bookending the dark hero at the top of the page */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(120%_130%_at_50%_115%,#2E2E30_0%,#252527_46%,#161618_100%)]" />
        <div className="absolute inset-x-0 top-0 h-[46%] bg-[radial-gradient(52%_100%_at_50%_-6%,rgba(255,255,255,.62)_0%,rgba(255,255,255,.34)_38%,rgba(255,255,255,.10)_66%,rgba(255,255,255,0)_90%)]" />
      </div>

      <Container wide>
        <m.div
          initial={from({ opacity: 0, y: 26 })}
          {...on({ opacity: 1, y: 0 })}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8"
        >
          {/* -------------------------------------------------- newsletter */}
          <div id="contact" className="scroll-mt-24 lg:col-span-4">
            <h2 className="max-w-[16ch] text-[1.5rem] font-medium leading-[1.15] tracking-[-0.02em] text-white">
              {footerCta.heading}
            </h2>
            <p className="mt-[1rem] max-w-[34rem] text-[0.875rem] leading-[1.6] text-white/65">
              {footerCta.body}
            </p>
            <a
              href={links.bookCall}
              className="mt-[1.4rem] inline-flex items-center gap-[0.45rem] rounded-full bg-lime-300 px-[1.3rem] py-[0.7rem] text-[0.875rem] font-medium text-ink shadow-[0_0_0_1px_rgba(255,255,255,.2),0_14px_30px_-12px_rgba(146,193,49,.9)] transition-all duration-300 ease-smooth hover:-translate-y-[1px] hover:bg-lime-200"
            >
              {footerCta.button}
              <ArrowUpRight className="h-[0.8rem] w-[0.8rem]" strokeWidth={2.4} />
            </a>

            {/* ------------------------------------------------ social */}
            <div className="mt-[2rem]">
              <p className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-white/60">Follow along</p>
              <ul className="mt-[0.7rem] flex flex-wrap items-center gap-[0.5rem]">
                {social.map((s) => {
                  const Icon = socialIcons[s.icon];
                  return (
                    <li key={s.name}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${site.name} on ${s.name}`}
                        title={s.name}
                        className="grid h-10 w-10 place-items-center rounded-full text-white/70 ring-1 ring-white/15 transition-all duration-300 ease-smooth hover:-translate-y-[1px] hover:bg-white/10 hover:text-white"
                      >
                        <Icon className="h-[1rem] w-[1rem]" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* ----------------------------------------------- link columns */}
          <nav className="grid grid-cols-2 gap-x-6 gap-y-10 sm:flex sm:justify-between sm:gap-x-10 lg:col-span-8">
            {footerColumns.map((col, ci) => (
              <div key={col.heading}>
                <h3 className="text-[1rem] font-medium tracking-[-0.01em] text-white">
                  {col.heading}
                </h3>
                <ul className="mt-[1.5rem] space-y-[0.5rem]">
                  {col.links.map((l, li) => (
                    <m.li
                      key={l.label}
                      initial={from({ opacity: 0, y: 10 })}
                      {...on({ opacity: 1, y: 0 })}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.5, delay: 0.05 * li + ci * 0.04, ease: EASE }}
                    >
                      <a
                        href={l.href}
                        className="group inline-block text-[0.875rem] text-white/60 transition-colors duration-300 hover:text-white"
                      >
                        {l.label}
                        <span className="block h-px max-w-0 bg-white/50 transition-all duration-300 ease-smooth group-hover:max-w-full" />
                      </a>
                    </m.li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </m.div>

        {/* ------------------------------------------------------ bottom bar */}
        <div className="mt-[2.4rem] flex flex-col items-center justify-between gap-4 sm:flex-row">
          <a href={links.home} aria-label={`${site.name} home`} className="sm:flex-1">
            <Image src={site.logo} alt={site.name} width={244} height={90} className="h-8 w-auto" />
          </a>
          <div className="flex items-center gap-[1.6rem]">
            <a href={links.terms} className="text-[0.875rem] text-white/60 transition-colors hover:text-white">
              Terms of Service
            </a>
            <a href={links.privacy} className="text-[0.875rem] text-white/60 transition-colors hover:text-white">
              Privacy Policy
            </a>
          </div>
          <p className="text-[0.875rem] text-white/60 sm:flex-1 sm:text-right">
            &copy; {new Date().getFullYear()} {site.shortName}
          </p>
        </div>
      </Container>
    </footer>
  );
}
