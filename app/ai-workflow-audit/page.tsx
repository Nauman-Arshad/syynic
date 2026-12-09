import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { StatRow } from "@/components/ui/StatRow";
import { FaqList } from "@/components/ui/FaqList";
import { CtaButtons } from "@/components/ui/CtaButtons";
import { getAuditPage } from "@/lib/cms";
import { links, site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const audit = await getAuditPage();
  return { title: `${audit.eyebrow} — ${site.name}`, description: audit.intro };
}

export default async function AuditPage() {
  const audit = await getAuditPage();

  return (
    <PageShell>
      <PageHero eyebrow={audit.eyebrow} title={audit.headline} intro={audit.intro} aside={<StatRow stats={audit.stats} onDark />} />

      {/* ------------------------------------------------------ what you get */}
      <section className="bg-page pb-[3rem] pt-[4rem]">
        <Container>
          <SectionHeading muted="What you walk away" solid="with" className="mb-[2.4rem]" />
          <ul className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
            {audit.deliverables.map((d, i) => (
              <Reveal key={d.title} as="li" delay={i * 0.06}>
                <Card className="h-full">
                  <CheckCircle2 className="h-[1.1rem] w-[1.1rem] text-ink/40" strokeWidth={1.7} />
                  <h3 className="mt-[0.8rem] text-[1rem] font-semibold tracking-[-0.012em]">{d.title}</h3>
                  <p className="mt-[0.45rem] text-[0.875rem] leading-[1.55] text-ink/70">{d.body}</p>
                </Card>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* ------------------------------------------------------- how it works */}
      <section className="bg-page py-[3rem]">
        <Container>
          <SectionHeading muted="How the audit" solid="works" className="mb-[2.4rem]" />
          <ol className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
            {audit.steps.map((s, i) => {
              const tone = i === 1 ? "teal" : i === 2 ? "dark" : "light";
              const dark = tone !== "light";
              return (
                <Reveal key={s.title} as="li" delay={i * 0.07}>
                  <Card tone={tone} className="flex h-full flex-col">
                    <span className={`text-[1.8125rem] font-medium leading-none tracking-[-0.03em] ${dark ? "text-white/60" : "text-ink/45"}`}>
                      0{i + 1}
                    </span>
                    <h3 className="mt-[1.6rem] text-[1rem] font-semibold tracking-[-0.012em]">{s.title}</h3>
                    <p className={`mt-[0.45rem] text-[0.875rem] leading-[1.55] ${dark ? "text-white/78" : "text-ink/70"}`}>{s.body}</p>
                  </Card>
                </Reveal>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* ------------------------------------------------------- good fit + cta */}
      <section className="bg-page py-[3rem]">
        <Container>
          <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
            <Reveal>
              <Card tone="dark" className="h-full hover:translate-y-0">
                <p className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-white/60">A good fit if you are</p>
                <ul className="mt-[1.1rem] space-y-[0.8rem]">
                  {audit.goodFit.map((g) => (
                    <li key={g} className="flex items-start gap-[0.7rem]">
                      <CheckCircle2 className="mt-[0.15rem] h-[0.95rem] w-[0.95rem] shrink-0 text-accent-300" strokeWidth={1.8} />
                      <span className="text-[0.9375rem] leading-[1.5] text-white/85">{g}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
            <Reveal delay={0.08}>
              <Card tone="lime" className="flex h-full flex-col justify-between hover:translate-y-0">
                <div>
                  <h2 className="text-[1.5rem] font-medium leading-[1.15] tracking-[-0.02em]">Book your audit</h2>
                  <p className="mt-[0.5rem] max-w-[40ch] text-[0.9375rem] leading-[1.55] text-ink/75">
                    Pick a slot, tell us a little about your team, and come to the call with the person who knows how the work gets done.
                  </p>
                </div>
                <CtaButtons className="mt-[1.6rem]" primary="Book the free audit" />
              </Card>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ---------------------------------------------------------------- faq */}
      <section className="bg-page pb-[4.5rem] pt-[3rem]">
        <Container>
          <SectionHeading muted="Questions we hear" solid="about the audit" className="mb-[2.4rem]" />
          <FaqList items={audit.faqs} />
        </Container>
      </section>
    </PageShell>
  );
}
