import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "./PageShell";
import { PageHero } from "./PageHero";
import { Container } from "./Container";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { CtaButtons } from "@/components/ui/CtaButtons";

/**
 * Long-form page frame shared by blog posts and guides: dark hero with meta,
 * a reading column, an optional side panel, a CTA card, and "also" links.
 */
export function ArticleLayout({
  eyebrow,
  title,
  intro,
  meta,
  children,
  aside,
  cta,
  also,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  /** Small meta line under the hero (date, read time, format). */
  meta?: readonly string[];
  children: React.ReactNode;
  /** Optional side panel on large screens. */
  aside?: React.ReactNode;
  cta: { heading: string; body: string; secondary: { label: string; href: string }; primary?: string; href?: string };
  also: { heading: string; items: readonly { label: string; href: string }[] };
}) {
  return (
    <PageShell>
      <PageHero eyebrow={eyebrow} title={title} intro={intro} />

      <section className="bg-page pb-[3rem] pt-[3.6rem]">
        <Container>
          <div className="grid grid-cols-1 gap-[18px] lg:grid-cols-12">
            <div className={aside ? "lg:col-span-8" : "lg:col-span-8 lg:col-start-3"}>
              {meta && meta.length > 0 && (
                <Reveal>
                  <p className="mb-[1.6rem] text-[0.8125rem] font-medium uppercase tracking-[0.12em] text-ink/50">
                    {meta.join(" · ")}
                  </p>
                </Reveal>
              )}
              <Reveal delay={0.05}>
                <div className="space-y-[1.2rem] text-[1.0625rem] leading-[1.75] text-ink/80 [&_p]:max-w-[64ch]">{children}</div>
              </Reveal>
            </div>
            {aside && (
              <Reveal className="lg:col-span-4" delay={0.1}>
                {aside}
              </Reveal>
            )}
          </div>
        </Container>
      </section>

      <section className="bg-page pb-[4.5rem] pt-[1rem]">
        <Container>
          <Reveal>
            <Card tone="lime" className="flex flex-col items-start gap-6 p-[2rem] hover:translate-y-0 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-[1.5rem] font-medium leading-[1.15] tracking-[-0.02em]">{cta.heading}</h2>
                <p className="mt-[0.5rem] max-w-[44ch] text-[0.9375rem] leading-[1.55] text-ink/75">{cta.body}</p>
              </div>
              <CtaButtons primary={cta.primary} href={cta.href} secondary={cta.secondary} />
            </Card>
          </Reveal>

          {also.items.length > 0 && (
            <p className="mt-[2.4rem] text-center text-[0.875rem] text-ink/60">
              {also.heading}{" "}
              {also.items.map((o, i) => (
                <span key={o.href}>
                  <Link href={o.href} className="font-medium text-ink/80 underline-offset-4 hover:underline">
                    {o.label}
                  </Link>
                  {i < also.items.length - 1 ? " · " : ""}
                </span>
              ))}
            </p>
          )}
        </Container>
      </section>
    </PageShell>
  );
}

/** Small arrow link used in resource cards. */
export function CardLink({ label, dark = false }: { label: string; dark?: boolean }) {
  return (
    <span
      className={`mt-auto inline-flex items-center gap-[0.4rem] pt-[1.4rem] text-[0.875rem] font-medium ${
        dark ? "text-white" : "text-ink"
      }`}
    >
      {label}
      <ArrowUpRight
        className="h-[0.8rem] w-[0.8rem] transition-transform duration-300 group-hover:translate-x-[2px]"
        strokeWidth={2.4}
      />
    </span>
  );
}
