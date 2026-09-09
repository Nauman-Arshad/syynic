import type { Metadata } from "next";
import Link from "next/link";
import { BookMarked } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { CardLink } from "@/components/layout/ArticleLayout";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { CtaButtons } from "@/components/ui/CtaButtons";
import { guidesIntro, guides } from "@/content/resources";
import { links, site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Guides — ${site.name}`,
  description: guidesIntro.intro,
};

const tones = ["dark", "lime", "teal"] as const;

export default function GuidesPage() {
  return (
    <PageShell>
      <PageHero eyebrow={guidesIntro.eyebrow} title={guidesIntro.headline} intro={guidesIntro.intro} />

      <section className="bg-page py-[3.6rem]">
        <Container>
          <ul className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
            {guides.map((g, i) => {
              const tone = tones[i % tones.length];
              const dark = tone === "teal" || tone === "dark";
              return (
                <Reveal key={g.slug} as="li" delay={i * 0.08}>
                  <Link href={`/guides/${g.slug}`} className="group block h-full">
                    <Card tone={tone} className="flex h-full flex-col">
                      <span
                        className={`grid h-[3rem] w-[3rem] place-items-center rounded-[12px] shadow-[inset_0_1px_0_rgba(255,255,255,.28),0_12px_22px_-12px_rgba(16,24,40,.6)] ${
                          dark ? "bg-white text-ink" : "bg-tile-dark text-white"
                        }`}
                      >
                        <BookMarked className="h-[22px] w-[22px]" strokeWidth={2} />
                      </span>
                      <p className={`mt-[1rem] text-[0.75rem] font-medium uppercase tracking-[0.14em] ${dark ? "text-white/60" : "text-ink/55"}`}>
                        {g.format} · {g.pages}
                      </p>
                      <h2 className="mt-[0.6rem] text-[1.125rem] font-semibold leading-[1.3] tracking-[-0.012em]">{g.title}</h2>
                      <p className={`mt-[0.6rem] text-[0.9375rem] leading-[1.55] ${dark ? "text-white/78" : "text-ink/70"}`}>{g.description}</p>
                      <CardLink label="See what's inside" dark={dark} />
                    </Card>
                  </Link>
                </Reveal>
              );
            })}
          </ul>

          <Reveal className="mt-[3.2rem] text-center" delay={0.1}>
            <p className="mx-auto max-w-[44ch] text-[1rem] leading-[1.6] text-ink/75">
              Not sure which guide fits your situation? A thirty-minute call is enough to tell you what to automate, build, or fix first.
            </p>
            <CtaButtons className="mt-[1.4rem] justify-center" secondary={{ label: "Read the blog", href: links.blog }} />
          </Reveal>
        </Container>
      </section>
    </PageShell>
  );
}
