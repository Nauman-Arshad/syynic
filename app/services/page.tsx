import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { serviceIcons, serviceTones, isDarkTone } from "@/lib/service-cards";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { CtaButtons } from "@/components/ui/CtaButtons";
import { getServices } from "@/lib/cms";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Services — ${site.name}`,
  description:
    "AI automation and agents, custom software, SaaS and web apps, mobile, DevOps, modernization, integrations, and UI/UX design from one senior team. See what each engagement includes.",
};

export default async function ServicesPage() {
  const services = await getServices();
  const tones = serviceTones(services);

  return (
    <PageShell>
      <PageHero
        eyebrow="Services"
        title="Twelve ways we turn technology into measurable growth."
        intro="Every engagement is scoped to a number it should move, built by senior people, and handed over with the code, infrastructure, and documentation you need to own it."
      />

      <section className="bg-page py-[3.6rem]">
        <Container>
          <ul className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => {
              const Icon = serviceIcons[s.icon];
              const tone = tones[i];
              const dark = isDarkTone(tone);
              return (
                <Reveal key={s.slug} as="li" delay={i * 0.08}>
                  <Card tone={tone} className="flex h-full flex-col">
                    <span
                      className={`grid h-[3rem] w-[3rem] place-items-center rounded-[12px] shadow-[inset_0_1px_0_rgba(255,255,255,.28),0_12px_22px_-12px_rgba(16,24,40,.6)] ${
                        dark ? "bg-white text-ink" : "bg-tile-dark text-white"
                      }`}
                    >
                      <Icon className="h-[22px] w-[22px]" strokeWidth={2} />
                    </span>
                    <h2 className="mt-[1rem] text-[1.125rem] font-semibold tracking-[-0.012em]">{s.title}</h2>
                    <p className={`mt-[0.5rem] text-[0.875rem] leading-[1.55] ${dark ? "text-white/78" : "text-ink/70"}`}>{s.summary}</p>
                    <ul className="mt-[1rem] space-y-[0.5rem]">
                      {s.bullets.map((b) => (
                        <li key={b} className={`text-[0.875rem] leading-[1.45] ${dark ? "text-white/88" : "text-ink/85"}`}>
                          {b}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/services/${s.slug}`}
                      className={`mt-auto inline-flex items-center gap-[0.4rem] pt-[1.4rem] text-[0.875rem] font-medium transition-colors ${
                        dark ? "text-white hover:text-white/70" : "text-ink hover:text-ink/70"
                      }`}
                    >
                      Explore {s.eyebrow}
                      <ArrowUpRight className="h-[0.8rem] w-[0.8rem]" strokeWidth={2.4} />
                    </Link>
                  </Card>
                </Reveal>
              );
            })}
          </ul>

          <Reveal className="mt-[3.2rem] text-center" delay={0.1}>
            <p className="mx-auto max-w-[44ch] text-[1rem] leading-[1.6] text-ink/75">
              Not sure which one you need? A 30-minute call is enough to tell you what to automate, build, or fix first.
            </p>
            <CtaButtons className="mt-[1.4rem] justify-center" secondary={{ label: "See our process", href: "/#process" }} />
          </Reveal>
        </Container>
      </section>
    </PageShell>
  );
}
