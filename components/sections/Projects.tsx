"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { m, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useReveal, EASE } from "@/lib/motion";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projectCategories, type Project, type ProjectCategory } from "@/lib/cms/types";
import { links } from "@/lib/site";

type Filter = "All" | ProjectCategory;

const categoryTone: Record<ProjectCategory, string> = {
  AI: "bg-accent-100 text-ink",
  SaaS: "bg-navy-900 text-white",
  Web: "bg-accent-600 text-white",
};

/* ------------------------------------------------------------- filter -- */

function FilterPills({ value, onChange }: { value: Filter; onChange: (f: Filter) => void }) {
  const options: Filter[] = ["All", ...projectCategories];
  return (
    <div className="flex justify-center">
      <div className="flex items-center gap-1 rounded-full bg-accent-50/70 p-[6px] shadow-[inset_0_1px_2px_rgba(16,24,40,.06),0_1px_0_#fff]" role="group" aria-label="Filter projects">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={value === o}
            onClick={() => onChange(o)}
            className={`relative rounded-full px-[1.05rem] py-[0.42rem] text-[0.875rem] transition-colors duration-300 ${
              value === o ? "text-ink" : "text-ink/65 hover:text-ink/85"
            }`}
          >
            {value === o && (
              <m.span
                layoutId="project-filter-pill"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-full bg-white shadow-[0_1px_0_rgba(255,255,255,.9),0_8px_18px_-10px_rgba(16,24,40,.4)] ring-1 ring-black/[.04]"
              />
            )}
            <span className="relative">{o}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ section -- */

/**
 * Filterable project gallery. `embedded` drops the heading for use under a
 * PageHero; `limit` caps the grid on the home page and adds a "see all" link.
 */
export function Projects({
  projects,
  embedded = false,
  limit,
}: {
  projects: readonly Project[];
  embedded?: boolean;
  limit?: number;
}) {
  const [filter, setFilter] = React.useState<Filter>("All");
  const { on, from } = useReveal();

  const visible = projects
    .filter((p) => filter === "All" || p.category === filter)
    .slice(0, limit ?? projects.length);

  return (
    <section id="projects" className={`bg-page ${embedded ? "py-[3.6rem]" : "pb-[3rem] pt-[3.6rem]"}`}>
      <Container>
        {!embedded && <SectionHeading muted="Recent projects" solid="across AI, SaaS, and web" className="mb-[2rem]" />}

        <FilterPills value={filter} onChange={setFilter} />

        <m.ul
          layout
          initial={from("hidden")}
          {...on("show")}
          viewport={{ once: true, amount: 0.1 }}
          variants={{ hidden: {}, show: {} }}
          className="mt-[1.6rem] grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <m.li
                layout
                key={p.slug}
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <Link href={`/projects/${p.slug}`} className="group block h-full">
                  <article className="flex h-full flex-col rounded-[20px] bg-white p-[0.9rem] ring-1 ring-black/[.035] shadow-[inset_0_1px_0_rgba(255,255,255,.9),0_1px_2px_rgba(16,24,40,.05),0_18px_34px_-22px_rgba(16,24,40,.5)] transition-all duration-500 ease-smooth hover:-translate-y-[5px] hover:shadow-[inset_0_1px_0_rgba(255,255,255,.9),0_28px_50px_-24px_rgba(16,24,40,.55)]">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] bg-navy-900">
                      <Image
                        src={p.image}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 30vw"
                        className="object-cover transition-transform duration-[900ms] ease-smooth group-hover:scale-[1.05]"
                      />
                      <span className={`absolute left-[0.7rem] top-[0.7rem] rounded-full px-[0.65rem] py-[0.28rem] text-[0.75rem] font-medium shadow-[0_6px_14px_-8px_rgba(0,0,0,.6)] ${categoryTone[p.category]}`}>
                        {p.category}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col px-[0.4rem] pb-[0.3rem] pt-[1rem]">
                      <h3 className="text-[1.0625rem] font-semibold tracking-[-0.012em] text-ink">{p.name}</h3>
                      <p className="mt-[0.3rem] text-[0.875rem] leading-[1.5] text-ink/70">{p.tagline}</p>
                      <ul className="mt-[0.9rem] flex flex-wrap gap-[0.35rem]">
                        {p.stack.slice(0, 3).map((s) => (
                          <li key={s} className="rounded-full bg-white px-[0.6rem] py-[0.25rem] text-[0.75rem] text-ink/70 ring-1 ring-black/[.06]">
                            {s}
                          </li>
                        ))}
                        {p.stack.length > 3 && (
                          <li className="rounded-full px-[0.4rem] py-[0.25rem] text-[0.75rem] text-ink/45">+{p.stack.length - 3}</li>
                        )}
                      </ul>
                      <span className="mt-auto inline-flex items-center gap-[0.4rem] pt-[1.1rem] text-[0.875rem] font-medium text-ink">
                        View project
                        <ArrowUpRight className="h-[0.8rem] w-[0.8rem] transition-transform duration-300 group-hover:translate-x-[2px]" strokeWidth={2.4} />
                      </span>
                    </div>
                  </article>
                </Link>
              </m.li>
            ))}
          </AnimatePresence>
        </m.ul>

        {limit && limit < projects.length && (
          <p className="mt-[2rem] text-center text-[0.875rem]">
            <Link href={links.projects} className="inline-flex items-center gap-[0.4rem] font-medium text-ink underline-offset-4 hover:underline">
              See all projects
              <ArrowUpRight className="h-[0.8rem] w-[0.8rem]" strokeWidth={2.4} />
            </Link>
          </p>
        )}
      </Container>
    </section>
  );
}
