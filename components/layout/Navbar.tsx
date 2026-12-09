"use client";

import React from "react";
import { m, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { Container } from "./Container";
import { buildNavLinks, type NavLink } from "@/content/nav";
import type { IndustryLink, ServiceLink } from "@/lib/cms/types";
import { links, site } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

const desktopLink =
  "group relative flex items-center gap-1 py-2 text-base font-medium text-white/90 transition-colors duration-300 hover:text-white";

/* ------------------------------------------------------ desktop dropdown -- */

/**
 * Nav item with a hover submenu. The trigger stays a real link (click still
 * goes to the section index); the panel opens on hover or keyboard focus and
 * closes after a short delay so the pointer can cross into it.
 */
function NavDropdown({ item }: { item: NavLink & { children: NonNullable<NavLink["children"]> } }) {
  const [open, setOpen] = React.useState(false);
  const timer = React.useRef<number | undefined>(undefined);

  const show = () => {
    window.clearTimeout(timer.current);
    setOpen(true);
  };
  const hide = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(false), 140);
  };
  React.useEffect(() => () => window.clearTimeout(timer.current), []);
  const twoColumns = item.children.length > 6;

  return (
    <li
      className="relative"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) hide();
      }}
    >
      <a href={item.href} aria-haspopup="true" aria-expanded={open} className={desktopLink}>
        {item.label}
        <ChevronDown
          className={`h-3.5 w-3.5 text-white/60 transition-transform duration-300 ease-smooth ${open ? "rotate-180" : ""}`}
          strokeWidth={2.2}
        />
        <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-white/60 transition-transform duration-300 ease-smooth group-hover:scale-x-100" />
      </a>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-4"
          >
            <div
              className={`rounded-[20px] border border-white/10 bg-navy-950/95 p-3 shadow-[0_30px_60px_-24px_rgba(0,0,0,.8)] backdrop-blur-xl ${
                twoColumns ? "w-[40rem]" : "w-[20rem]"
              }`}
            >
              <ul className={`grid gap-1 ${twoColumns ? "grid-cols-2" : "grid-cols-1"}`}>
                {item.children.map((c) => {
                  const Icon = c.icon;
                  return (
                    <li key={c.href}>
                      <a
                        href={c.href}
                        className="group flex items-center gap-3 rounded-[12px] px-3 py-2.5 transition-colors duration-200 hover:bg-white/[.06]"
                      >
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-white/[.06] text-white/80 ring-1 ring-white/10 transition-colors duration-200 group-hover:bg-accent-500 group-hover:text-white">
                          <Icon className="h-4 w-4" strokeWidth={1.8} />
                        </span>
                        <span className="text-[0.9375rem] font-medium text-white/85 transition-colors group-hover:text-white">
                          {c.label}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
              <a
                href={item.href}
                className="group mt-2 flex items-center justify-between border-t border-white/[.08] px-3 pb-1 pt-3 text-[0.875rem] font-medium text-white/60 transition-colors hover:text-white"
              >
                All {item.label.toLowerCase()}
                <ArrowUpRight
                  className="h-[0.85rem] w-[0.85rem] transition-transform duration-300 ease-smooth group-hover:translate-x-[2px]"
                  strokeWidth={2.4}
                />
              </a>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </li>
  );
}

/* --------------------------------------------------------- mobile group -- */

/** Mobile sheet row; items with children expand into an indented list. */
function MobileItem({ item, onNavigate }: { item: NavLink; onNavigate: () => void }) {
  const [expanded, setExpanded] = React.useState(false);
  const rowClass = "block border-b border-white/[.06] py-3.5 text-[1rem] text-white/85";

  if (!item.children) {
    return (
      <a href={item.href} onClick={onNavigate} className={rowClass}>
        {item.label}
      </a>
    );
  }

  return (
    <div className="border-b border-white/[.06]">
      <div className="flex items-center">
        <a href={item.href} onClick={onNavigate} className="flex-1 py-3.5 text-[1rem] text-white/85">
          {item.label}
        </a>
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-label={expanded ? `Hide ${item.label}` : `Show ${item.label}`}
          className="grid h-10 w-10 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        >
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-300 ease-smooth ${expanded ? "rotate-180" : ""}`}
            strokeWidth={2.2}
          />
        </button>
      </div>
      <AnimatePresence initial={false}>
        {expanded && (
          <m.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="overflow-hidden"
          >
            {item.children.map((c) => {
              const Icon = c.icon;
              return (
                <li key={c.href}>
                  <a
                    href={c.href}
                    onClick={onNavigate}
                    className="flex items-center gap-3 py-2.5 pl-2 text-[0.9375rem] text-white/75 transition-colors hover:text-white"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-white/50" strokeWidth={1.8} />
                    {c.label}
                  </a>
                </li>
              );
            })}
            <li className="pb-3 pl-2 pt-1">
              <a href={item.href} onClick={onNavigate} className="text-[0.875rem] font-medium text-white/60 hover:text-white">
                All {item.label.toLowerCase()} →
              </a>
            </li>
          </m.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Navbar({ services, industries }: { services: readonly ServiceLink[]; industries: readonly IndustryLink[] }) {
  const navLinks = React.useMemo(() => buildNavLinks(services, industries), [services, industries]);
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
          /* 72% read as a muddy grey band over the light sections; near-solid keeps it crisp. */
          backgroundColor: scrolled ? "rgba(5,11,24,0.9)" : "rgba(5,11,24,0)",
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
                width={244}
                height={90}
                priority
                className="h-9 w-auto transition-opacity duration-300 group-hover:opacity-80 lg:h-11"
              />
            </a>

            {/* ------------------------------------------------- desktop nav */}
            {/* In-flow (not absolutely centred) so five dropdowns never overlap the logo or CTA. */}
            <ul className="mx-auto hidden items-center gap-[1.3rem] lg:flex xl:gap-[2.2rem]">
              {navLinks.map((l) =>
                l.children ? (
                  <NavDropdown key={l.label} item={{ ...l, children: l.children }} />
                ) : (
                  <li key={l.label}>
                    <a href={l.href} className={desktopLink}>
                      {l.label}
                      <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-white/60 transition-transform duration-300 ease-smooth group-hover:scale-x-100" />
                    </a>
                  </li>
                ),
              )}
            </ul>

            {/* ----------------------------------------------------- actions */}
            <div className="flex items-center gap-3 sm:gap-[1.4rem] xl:gap-[2.4rem]">
              <a
                href={links.contact}
                className="hidden text-base font-medium text-white/90 transition-colors hover:text-white sm:block lg:hidden"
              >
                Contact
              </a>
              <a
                href={links.bookCall}
                className="hidden rounded-full bg-accent-500 px-[1.05rem] py-[0.5rem] text-[0.9375rem] font-semibold text-white shadow-accentGlow transition-all duration-300 ease-smooth hover:-translate-y-[1px] hover:bg-accent-400 active:translate-y-0 sm:block"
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
            <div className="max-h-[calc(100dvh-68px)] overflow-y-auto border-b border-white/10 bg-navy-950/95 backdrop-blur-xl">
              <Container className="py-5">
                <ul className="flex flex-col">
                  {navLinks.map((l, i) => (
                    <m.li
                      key={l.label}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.05, duration: 0.35 }}
                    >
                      <MobileItem item={l} onNavigate={() => setOpen(false)} />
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
                    className="flex-1 rounded-full bg-accent-500 px-5 py-3 text-center text-[1rem] font-semibold text-white"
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
