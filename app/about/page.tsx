import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Search, CodeXml, Rocket } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { StatRow } from "@/components/ui/StatRow";
import { CtaButtons } from "@/components/ui/CtaButtons";
import { getAboutPage, getHomePage, getServices } from "@/lib/cms";
import { site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const about = await getAboutPage();
  return { title: `About — ${site.name}`, description: about.intro };
}

const toneMap = { light: "light", teal: "teal", charcoal: "dark", lime: "lime" } as const;
const stepIcons = { search: Search, code: CodeXml, rocket: Rocket } as const;

export default async function AboutPage() {
  const [about, { whyUs, steps }, services] = await Promise.all([getAboutPage(), getHomePage(), getServices()]);

  return (
    <PageShell>
      <PageHero eyebrow={about.eyebrow} title={about.headline} intro={about.intro} aside={<StatRow stats={about.facts} onDark />} />

      <section className="bg-page pb-[3rem] pt-[4rem]">
        <Container>
          <SectionHeading muted="How we" solid="work" className="mb-[2.4rem]" />
          <ul className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
            {about.principles.map((p, i) => (
              <Reveal key={p.title} as="li" delay={i * 0.06}>
                <Card className="h-full">
                  <span className="text-[1.8125rem] font-medium leading-none tracking-[-0.03em] text-ink/40">0{i + 1}</span>
                  <h3 className="mt-[1.2rem] text-[1.125rem] font-semibold tracking-[-0.012em]">{p.title}</h3>
                  <p className="mt-[0.5rem] text-[0.9375rem] leading-[1.55] text-ink/70">{p.body}</p>
                </Card>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>


      <section className="bg-page py-[3rem]">
        <Container>
          <SectionHeading muted="Why founders and operators" solid="choose to build with us" className="mb-[2.4rem]" />
          <div className="grid grid-cols-1 gap-[18px] md:grid-cols-12">
            {whyUs.map((c, i) => {
              const tone = toneMap[c.tone];
              const dark = tone === "teal" || tone === "dark";
              return (
                <Reveal key={c.title} delay={i * 0.06} className={c.span === "wide" ? "md:col-span-7" : "md:col-span-5"}>
                  <Card tone={tone} className="flex h-full min-h-[11rem] flex-col">
                    <h3 className="text-[1.125rem] font-semibold tracking-[-0.012em]">{c.title}</h3>
                    <p className={`mt-auto max-w-[24rem] pt-[2rem] text-[0.9375rem] leading-[1.6] ${dark ? "text-white/80" : "text-ink/75"}`}>
                      {c.body}
                    </p>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-page py-[3rem]">
        <Container>
          <SectionHeading muted="From first call to production" solid="in three clear phases" className="mb-[2.4rem]" />
          <ol className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
            {steps.map((s, i) => {
              const Icon = stepIcons[s.icon];
              return (
                <Reveal key={s.n} as="li" delay={i * 0.07}>
                  <Card className="flex h-full flex-col">
                    <span className="grid h-[3rem] w-[3rem] place-items-center rounded-[12px] bg-tile-dark text-white shadow-[inset_0_1px_0_rgba(255,255,255,.28),0_12px_22px_-12px_rgba(16,24,40,.6)]">
                      <Icon className="h-[22px] w-[22px]" strokeWidth={2} />
                    </span>
                    <h3 className="mt-[0.9rem] text-[1rem] font-semibold tracking-[-0.012em]">{s.title}</h3>
                    <p className="mt-[0.5rem] text-[0.875rem] leading-[1.6] text-ink/75">{s.body}</p>
                    <span className="mt-auto pt-[1.4rem] text-[1.8125rem] font-medium leading-none tracking-[-0.03em] text-ink">{s.n}</span>
                  </Card>
                </Reveal>
              );
            })}
          </ol>
        </Container>
      </section>

      <section className="bg-page pb-[4.5rem] pt-[2rem]">
        <Container>
          <Reveal>
            <Card tone="lime" className="flex flex-col items-start gap-6 p-[2rem] hover:translate-y-0 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-[1.5rem] font-medium leading-[1.15] tracking-[-0.02em]">Let&rsquo;s talk about your roadmap.</h2>
                <p className="mt-[0.5rem] max-w-[40ch] text-[0.9375rem] leading-[1.55] text-ink/75">
                  One senior team across AI, SaaS, and web. Start with whichever problem costs you most.
                </p>
              </div>
              <CtaButtons secondary={{ label: "Explore services", href: "/services" }} />
            </Card>
          </Reveal>
          <p className="mt-[2.4rem] flex flex-wrap items-center justify-center gap-x-[1.2rem] gap-y-2 text-center text-[0.875rem] text-ink/60">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="inline-flex items-center gap-[0.3rem] font-medium text-ink/80 underline-offset-4 hover:underline"
              >
                {s.eyebrow}
                <ArrowUpRight className="h-[0.7rem] w-[0.7rem]" strokeWidth={2.4} />
              </Link>
            ))}
          </p>
        </Container>
      </section>
    </PageShell>
  );
}
