import type { Metadata } from "next";
import { ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { StatRow } from "@/components/ui/StatRow";
import { CtaButtons } from "@/components/ui/CtaButtons";
import { careersIntro, perks, roles, hiringProcess, openApplication } from "@/content/careers";
import { email, links, site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Careers — ${site.name}`,
  description: careersIntro.intro,
};

const stats = [
  { value: `${roles.length}`, label: roles.length === 1 ? "Open role" : "Open roles" },
  { value: "Remote", label: "With four hours of shared overlap" },
  { value: "Paid", label: "Working session, never unpaid tests" },
];

const applyHref = (subject: string) => `mailto:${email}?subject=${encodeURIComponent(subject)}`;

export default function CareersPage() {
  return (
    <PageShell>
      <PageHero eyebrow={careersIntro.eyebrow} title={careersIntro.headline} intro={careersIntro.intro} aside={<StatRow stats={stats} onDark />} />

      {/* ------------------------------------------------------------ roles */}
      <section className="bg-page pb-[3rem] pt-[4rem]">
        <Container>
          <SectionHeading muted="Open" solid="roles" className="mb-[2.4rem]" />
          {roles.length > 0 ? (
            <ul className="grid grid-cols-1 gap-[18px] lg:grid-cols-3">
              {roles.map((r, i) => {
                const tone = i % 3 === 1 ? "teal" : i % 3 === 2 ? "dark" : "light";
                const dark = tone !== "light";
                return (
                  <Reveal key={r.slug} as="li" delay={i * 0.07}>
                    <Card tone={tone} className="flex h-full flex-col">
                      <p className={`text-[0.75rem] font-medium uppercase tracking-[0.14em] ${dark ? "text-white/60" : "text-ink/55"}`}>{r.team}</p>
                      <h3 className="mt-[0.6rem] text-[1.25rem] font-semibold leading-[1.3] tracking-[-0.012em]">{r.title}</h3>
                      <p className={`mt-[0.5rem] flex items-center gap-[0.4rem] text-[0.8125rem] ${dark ? "text-white/60" : "text-ink/55"}`}>
                        <MapPin className="h-[0.8rem] w-[0.8rem]" strokeWidth={2} />
                        {r.location} · {r.type}
                      </p>
                      <p className={`mt-[0.8rem] text-[0.9375rem] leading-[1.55] ${dark ? "text-white/80" : "text-ink/70"}`}>{r.summary}</p>
                      <ul className="mt-[1rem] space-y-[0.55rem]">
                        {r.lookingFor.map((l) => (
                          <li key={l} className="flex items-start gap-[0.6rem]">
                            <CheckCircle2 className={`mt-[0.15rem] h-[0.9rem] w-[0.9rem] shrink-0 ${dark ? "text-lime-300" : "text-ink/40"}`} strokeWidth={1.8} />
                            <span className={`text-[0.875rem] leading-[1.5] ${dark ? "text-white/85" : "text-ink/80"}`}>{l}</span>
                          </li>
                        ))}
                      </ul>
                      <a
                        href={applyHref(`Application: ${r.title}`)}
                        className={`mt-auto inline-flex items-center gap-[0.4rem] pt-[1.4rem] text-[0.875rem] font-medium transition-colors ${
                          dark ? "text-white hover:text-white/70" : "text-ink hover:text-ink/70"
                        }`}
                      >
                        Apply for this role
                        <ArrowUpRight className="h-[0.8rem] w-[0.8rem]" strokeWidth={2.4} />
                      </a>
                    </Card>
                  </Reveal>
                );
              })}
            </ul>
          ) : (
            <Reveal>
              <Card className="hover:translate-y-0">
                <p className="text-[1rem] leading-[1.6] text-ink/75">No open roles right now. Send an open application below and we will keep you in mind.</p>
              </Card>
            </Reveal>
          )}
        </Container>
      </section>

      {/* ------------------------------------------------------------ perks */}
      <section className="bg-page py-[3rem]">
        <Container>
          <SectionHeading muted="What working here" solid="is like" className="mb-[2.4rem]" />
          <ul className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
            {perks.map((p, i) => (
              <Reveal key={p.title} as="li" delay={i * 0.05}>
                <Card className="h-full">
                  <CheckCircle2 className="h-[1.1rem] w-[1.1rem] text-ink/40" strokeWidth={1.7} />
                  <h3 className="mt-[0.8rem] text-[1rem] font-semibold tracking-[-0.012em]">{p.title}</h3>
                  <p className="mt-[0.45rem] text-[0.875rem] leading-[1.55] text-ink/70">{p.body}</p>
                </Card>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* ---------------------------------------------------------- process */}
      <section className="bg-page py-[3rem]">
        <Container>
          <SectionHeading muted="How we" solid="hire" className="mb-[2.4rem]" />
          <ol className="grid grid-cols-1 gap-[18px] md:grid-cols-2 lg:grid-cols-4">
            {hiringProcess.map((p, i) => {
              const dark = i === 1 || i === 3;
              return (
                <Reveal key={p.title} as="li" delay={i * 0.07}>
                  <Card tone={i === 1 ? "teal" : i === 3 ? "dark" : "light"} className="flex h-full flex-col">
                    <span className={`text-[1.8125rem] font-medium leading-none tracking-[-0.03em] ${dark ? "text-white/60" : "text-ink/45"}`}>
                      0{i + 1}
                    </span>
                    <h3 className="mt-[1.6rem] text-[1rem] font-semibold tracking-[-0.012em]">{p.title}</h3>
                    <p className={`mt-[0.45rem] text-[0.875rem] leading-[1.55] ${dark ? "text-white/78" : "text-ink/70"}`}>{p.body}</p>
                  </Card>
                </Reveal>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* -------------------------------------------------------------- cta */}
      <section className="bg-page pb-[4.5rem] pt-[2rem]">
        <Container>
          <Reveal>
            <Card tone="lime" className="flex flex-col items-start gap-6 p-[2rem] hover:translate-y-0 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-[1.5rem] font-medium leading-[1.15] tracking-[-0.02em]">{openApplication.heading}</h2>
                <p className="mt-[0.5rem] max-w-[44ch] text-[0.9375rem] leading-[1.55] text-ink/75">{openApplication.body}</p>
              </div>
              <CtaButtons primary={openApplication.button} href={applyHref("Open application")} secondary={{ label: "Meet the team", href: links.team }} />
            </Card>
          </Reveal>
        </Container>
      </section>
    </PageShell>
  );
}
