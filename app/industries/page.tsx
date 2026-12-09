import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { CtaButtons } from "@/components/ui/CtaButtons";
import { getIndustries } from "@/lib/cms";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Industries — ${site.name}`,
  description:
    "AI automation, SaaS, and web development for e-commerce, B2B services, SaaS startups, healthcare, and logistics.",
};

const tones = ["light", "teal", "light", "dark", "lime"] as const;

export default async function IndustriesPage() {
  const industries = await getIndustries();

  return (
    <PageShell>
      <PageHero
        eyebrow="Industries"
        title="The same senior team, fluent in your sector's problems."
        intro="We build for a handful of industries where we have seen the workflows up close. Each page below leads with the problems we hear most, and what we build to fix them."
      />

      <section className="bg-page py-[3.6rem]">
        <Container>
          <ul className="grid grid-cols-1 gap-[18px] md:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind, i) => {
              const tone = tones[i % tones.length];
              const dark = tone === "teal" || tone === "dark";
              return (
                <Reveal key={ind.slug} as="li" delay={i * 0.06}>
                  <Link href={`/industries/${ind.slug}`} className="group block h-full">
                    <Card tone={tone} className="flex h-full flex-col">
                      <h2 className="text-[1.125rem] font-semibold tracking-[-0.012em]">{ind.name}</h2>
                      <p className={`mt-[0.6rem] text-[0.9375rem] leading-[1.55] ${dark ? "text-white/80" : "text-ink/75"}`}>
                        {ind.headline}
                      </p>
                      <span
                        className={`mt-auto inline-flex items-center gap-[0.4rem] pt-[1.6rem] text-[0.875rem] font-medium ${
                          dark ? "text-white" : "text-ink"
                        }`}
                      >
                        See how we help
                        <ArrowUpRight
                          className="h-[0.8rem] w-[0.8rem] transition-transform duration-300 group-hover:translate-x-[2px]"
                          strokeWidth={2.4}
                        />
                      </span>
                    </Card>
                  </Link>
                </Reveal>
              );
            })}
          </ul>

          <Reveal className="mt-[3.2rem] text-center" delay={0.1}>
            <p className="mx-auto max-w-[44ch] text-[1rem] leading-[1.6] text-ink/75">
              Not on the list? Most of what we build transfers. Tell us about your workflow.
            </p>
            <CtaButtons className="mt-[1.4rem] justify-center" />
          </Reveal>
        </Container>
      </section>
    </PageShell>
  );
}
