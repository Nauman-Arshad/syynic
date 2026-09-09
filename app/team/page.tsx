import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { CtaButtons } from "@/components/ui/CtaButtons";
import { Team } from "@/components/sections/Team";
import { teamIntro, teamValues, hiring } from "@/content/team";
import { links, site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Team — ${site.name}`,
  description: teamIntro.intro,
};

export default function TeamPage() {
  return (
    <PageShell>
      <PageHero eyebrow={teamIntro.eyebrow} title={teamIntro.headline} intro={teamIntro.intro} />

      <Team embedded />

      <section className="bg-page py-[3rem]">
        <Container>
          <SectionHeading muted="How the team" solid="is built" className="mb-[2.4rem]" />
          <ul className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
            {teamValues.map((v, i) => (
              <Reveal key={v.title} as="li" delay={i * 0.06}>
                <Card tone={i === 0 ? "teal" : i === 1 ? "light" : "dark"} className="flex h-full flex-col">
                  <span className={`text-[1.8125rem] font-medium leading-none tracking-[-0.03em] ${i === 1 ? "text-ink/40" : "text-white/60"}`}>
                    0{i + 1}
                  </span>
                  <h3 className="mt-[1.4rem] text-[1.125rem] font-semibold tracking-[-0.012em]">{v.title}</h3>
                  <p className={`mt-[0.5rem] text-[0.9375rem] leading-[1.55] ${i === 1 ? "text-ink/70" : "text-white/80"}`}>{v.body}</p>
                </Card>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-page pb-[4.5rem] pt-[2rem]">
        <Container>
          <Reveal>
            <Card tone="lime" className="flex flex-col items-start gap-6 p-[2rem] hover:translate-y-0 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-[1.5rem] font-medium leading-[1.15] tracking-[-0.02em]">{hiring.heading}</h2>
                <p className="mt-[0.5rem] max-w-[44ch] text-[0.9375rem] leading-[1.55] text-ink/75">{hiring.body}</p>
              </div>
              <CtaButtons primary={hiring.button} href={links.email} secondary={{ label: "About the company", href: links.about }} />
            </Card>
          </Reveal>
        </Container>
      </section>
    </PageShell>
  );
}
