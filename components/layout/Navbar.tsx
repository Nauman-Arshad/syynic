"use client";

import React from "react";
import { m, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Container } from "./Container";
import { navLinks } from "@/content/nav";
import { links, site } from "@/lib/site";

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  // Lock body scroll behind the mobile sheet; Escape closes it.
  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    if (open) window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <m.div
        initial={false}
        animate={{
          backgroundColor: scrolled ? "rgba(8,8,9,0.72)" : "rgba(8,8,9,0)",
          borderBottomColor: scrolled ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0)",
          backdropFilter: scrolled ? "blur(16px) saturate(150%)" : "blur(0px)",
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="border-b"
        style={{ WebkitBackdropFilter: scrolled ? "blur(16px) saturate(150%)" : undefined }}
      >
        <Container>
          <nav className="flex h-[68px] items-center justify-between gap-6 lg:h-[90px]">
            {/* ------------------------------------------------------ brand */}
            <a href={links.home} aria-label={`${site.name} home`} className="group flex shrink-0 items-center">
              <Image
                src={site.logo}
                alt={site.name}
                width={231}
                height={90}
                priority
                className="h-9 w-auto transition-opacity duration-300 group-hover:opacity-80 lg:h-11"
              />
            </a>

            {/* ------------------------------------------------- desktop nav */}
            <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-[1.6rem] lg:flex xl:gap-[2.65rem]">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="group relative block py-2 text-base font-medium text-white/90 transition-colors duration-300 hover:text-white"
                  >
                    {l.label}
                    <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-white/60 transition-transform duration-300 ease-smooth group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>

            {/* ----------------------------------------------------- actions */}
            <div className="flex items-center gap-3 sm:gap-[1.4rem] xl:gap-[2.4rem]">
              <a
                href={links.contact}
                className="hidden text-base font-medium text-white/90 transition-colors hover:text-white sm:block"
              >
                Contact
              </a>
              <a
                href={links.bookCall}
                className="hidden rounded-full bg-white px-[0.95rem] py-[0.45rem] text-base font-medium text-ink shadow-[0_10px_28px_-14px_rgba(255,255,255,.75)] transition-all duration-300 ease-smooth hover:-translate-y-[1px] hover:shadow-[0_16px_34px_-12px_rgba(255,255,255,.85)] active:translate-y-0 sm:block"
              >
                Book a Discovery Call
              </a>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                className="grid h-10 w-10 place-items-center rounded-full text-white ring-1 ring-white/15 transition-colors hover:bg-white/10 lg:hidden"
              >
                {open ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
              </button>
            </div>
          </nav>
        </Container>
      </m.div>

      {/* ------------------------------------------------------ mobile sheet */}
      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden"
          >
            <div className="border-b border-white/10 bg-[#08080A]/95 backdrop-blur-xl">
              <Container className="py-5">
                <ul className="flex flex-col">
                  {navLinks.map((l, i) => (
                    <m.li
                      key={l.label}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.05, duration: 0.35 }}
                    >
                      <a
                        href={l.href}
                        onClick={() => setOpen(false)}
                        className="block border-b border-white/[.06] py-3.5 text-[1rem] text-white/85"
                      >
                        {l.label}
                      </a>
                    </m.li>
                  ))}
                </ul>
                <div className="mt-5 flex items-center gap-3">
                  <a
                    href={links.contact}
                    onClick={() => setOpen(false)}
                    className="flex-1 rounded-full px-5 py-3 text-center text-[1rem] text-white ring-1 ring-white/15"
                  >
                    Contact
                  </a>
                  <a
                    href={links.bookCall}
                    onClick={() => setOpen(false)}
                    className="flex-1 rounded-full bg-white px-5 py-3 text-center text-[1rem] font-medium text-ink"
                  >
                    Book a Discovery Call
                  </a>
                </div>
              </Container>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
