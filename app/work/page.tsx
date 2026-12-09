import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { CtaButtons } from "@/components/ui/CtaButtons";
import { getCaseStudies } from "@/lib/cms";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Selected Work — ${site.name}`,
  description: "Case studies in AI automation, SaaS development, and web design, each with the outcome it produced.",
};

export default async function WorkPage() {
  const caseStudies = await getCaseStudies();

  return (
    <PageShell>
      <PageHero
        eyebrow="Selected Work"
        title="Outcomes, not just deliverables."
        intro="A few recent engagements across AI automation, SaaS, and web. Each one starts with the problem, shows what we built, and ends with the number it moved."
      />

      <section className="bg-page py-[3.6rem]">
        <Container>
          <ul className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
            {caseStudies.map((c, i) => (
              <Reveal key={c.slug} as="li" delay={i * 0.07}>
                <Link href={`/work/${c.slug}`} className="group block h-full">
                  <Card className="flex h-full flex-col p-[0.9rem]">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] bg-navy-900">
                      <Image
                        src={c.image}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 92vw, 45vw"
                        className="object-cover transition-transform duration-[900ms] ease-smooth group-hover:scale-[1.05]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col px-[0.5rem] pb-[0.4rem] pt-[1rem]">
                      <p className="text-[0.75rem] font-medium uppercase tracking-[0.12em] text-ink/60">
                        {c.industry} · {c.timeline}
                      </p>
                      <h2 className="mt-[0.5rem] text-[1.125rem] font-semibold leading-[1.3] tracking-[-0.012em]">{c.title}</h2>
                      <p className="mt-[0.5rem] text-[0.875rem] leading-[1.5] text-ink/70">{c.outcome}</p>
                      <div className="mt-auto flex items-center justify-between pt-[1.1rem]">
                        <span className="rounded-full bg-accent-50 px-[0.7rem] py-[0.35rem] text-[0.75rem] font-semibold text-accent-700 ring-1 ring-accent-100">{c.result}</span>
                        <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:translate-x-[2px]">
                          <ArrowUpRight className="h-[0.85rem] w-[0.85rem]" strokeWidth={2.2} />
                        </span>
                      </div>
                    </div>
                  </Card>
                </Link>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-[3.2rem] text-center" delay={0.1}>
            <p className="mx-auto max-w-[44ch] text-[1rem] leading-[1.6] text-ink/75">
              Have a problem that looks like one of these? Tell us about it.
            </p>
            <CtaButtons className="mt-[1.4rem] justify-center" secondary={{ label: "Explore services", href: "/services" }} />
          </Reveal>
        </Container>
      </section>
    </PageShell>
  );
}
