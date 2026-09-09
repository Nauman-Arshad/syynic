import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2, CircleAlert } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { StatRow } from "@/components/ui/StatRow";
import { CtaButtons } from "@/components/ui/CtaButtons";
import { industries, industryBySlug } from "@/content/industries";
import { caseStudyBySlug } from "@/content/case-studies";
import { site } from "@/lib/site";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const ind = industryBySlug(params.slug);
  if (!ind) return {};
  return { title: `${ind.name} — ${site.name}`, description: ind.headline };
}

export default function IndustryPage({ params }: Params) {
  const ind = industryBySlug(params.slug);
  if (!ind) notFound();
  const proof = ind.caseStudy ? caseStudyBySlug(ind.caseStudy) : undefined;
  const others = industries.filter((o) => o.slug !== ind.slug);

  return (
    <PageShell>
      <PageHero eyebrow={`Industries · ${ind.name}`} title={ind.headline} intro={ind.intro} />

      <section className="bg-page pb-[3rem] pt-[4rem]">
        <Container>
          <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
            <Reveal>
              <Card tone="dark" className="h-full hover:translate-y-0">
                <p className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-white/60">What we hear most</p>
                <ul className="mt-[1.1rem] space-y-[0.8rem]">
                  {ind.pains.map((p) => (
                    <li key={p} className="flex items-start gap-[0.7rem]">
                      <CircleAlert className="mt-[0.15rem] h-[0.95rem] w-[0.95rem] shrink-0 text-lime-300" strokeWidth={1.8} />
                      <span className="text-[0.9375rem] leading-[1.5] text-white/85">{p}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
            <Reveal delay={0.08}>
              <Card tone="lime" className="h-full hover:translate-y-0">
                <p className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-ink/60">What we build</p>
                <ul className="mt-[1.1rem] space-y-[0.8rem]">
                  {ind.builds.map((b) => (
                    <li key={b} className="flex items-start gap-[0.7rem]">
                      <CheckCircle2 className="mt-[0.15rem] h-[0.95rem] w-[0.95rem] shrink-0 text-ink/60" strokeWidth={1.8} />
                      <span className="text-[0.9375rem] leading-[1.5] text-ink/85">{b}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          </div>
        </Container>
      </section>

      {proof && (
        <section className="bg-page py-[3rem]">
          <Container>
            <SectionHeading muted={`Proof from ${ind.name.toLowerCase()}`} solid="work we have shipped" className="mb-[2.4rem]" />
            <Reveal>
              <Link href={`/work/${proof.slug}`} className="group block">
                <Card className="grid grid-cols-1 gap-6 p-[0.9rem] md:grid-cols-12 md:items-center">
                  <div className="relative aspect-[201/90] w-full overflow-hidden rounded-[14px] bg-[#1B1030] md:col-span-5 md:aspect-auto md:h-full md:min-h-[220px]">
                    <Image
                      src={proof.image}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 92vw, 40vw"
                      className="object-cover transition-transform duration-[900ms] ease-smooth group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="px-[0.5rem] pb-[0.5rem] md:col-span-7 md:py-[0.6rem] md:pr-[1rem]">
                    <h3 className="text-[1.25rem] font-semibold leading-[1.3] tracking-[-0.012em]">{proof.title}</h3>
                    <p className="mt-[0.6rem] text-[0.9375rem] leading-[1.55] text-ink/70">{proof.outcome}</p>
                    <span className="mt-[1.2rem] inline-flex items-center gap-[0.4rem] text-[0.875rem] font-medium text-ink">
                      Read the case study
                      <ArrowUpRight
                        className="h-[0.8rem] w-[0.8rem] transition-transform duration-300 group-hover:translate-x-[2px]"
                        strokeWidth={2.4}
                      />
                    </span>
                  </div>
                </Card>
              </Link>
            </Reveal>
            <StatRow stats={proof.results} className="mt-[18px]" />
          </Container>
        </section>
      )}

      <section className="bg-page pb-[4.5rem] pt-[2rem]">
        <Container>
          <Reveal>
            <Card className="flex flex-col items-start gap-6 p-[2rem] hover:translate-y-0 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-[1.5rem] font-medium leading-[1.15] tracking-[-0.02em]">Working in {ind.name.toLowerCase()}?</h2>
                <p className="mt-[0.5rem] max-w-[40ch] text-[0.9375rem] leading-[1.55] text-ink/75">
                  Tell us which of these problems is costing you most. We will show you what to fix first.
                </p>
              </div>
              <CtaButtons secondary={{ label: "All industries", href: "/industries" }} />
            </Card>
          </Reveal>
          <p className="mt-[2.4rem] text-center text-[0.875rem] text-ink/60">
            Also:{" "}
            {others.map((o, i) => (
              <span key={o.slug}>
                <Link href={`/industries/${o.slug}`} className="font-medium text-ink/80 underline-offset-4 hover:underline">
                  {o.name}
                </Link>
                {i < others.length - 1 ? " · " : ""}
              </span>
            ))}
          </p>
        </Container>
      </section>
    </PageShell>
  );
}
