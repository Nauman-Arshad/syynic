import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { StatRow } from "@/components/ui/StatRow";
import { CtaButtons } from "@/components/ui/CtaButtons";
import { getCaseStudies, getCaseStudy, getServices } from "@/lib/cms";
import { site } from "@/lib/site";

type Params = { params: { slug: string } };

export async function generateStaticParams() {
  return (await getCaseStudies()).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const c = await getCaseStudy(params.slug);
  if (!c) return {};
  return { title: `${c.title} — ${site.name}`, description: c.outcome };
}

export default async function CaseStudyPage({ params }: Params) {
  const c = await getCaseStudy(params.slug);
  if (!c) notFound();

  const [caseStudies, services] = await Promise.all([getCaseStudies(), getServices()]);
  const usedServices = services.filter((s) => c.services.includes(s.slug));
  const idx = caseStudies.findIndex((x) => x.slug === c.slug);
  const next = caseStudies[(idx + 1) % caseStudies.length];

  const meta = [
    { k: "Client", v: c.client },
    { k: "Industry", v: c.industry },
    { k: "Timeline", v: c.timeline },
    { k: "Services", v: usedServices.map((s) => s.eyebrow).join(", ") },
  ];

  return (
    <PageShell>
      <PageHero
        eyebrow={`Case study · ${c.industry}`}
        title={c.title}
        intro={c.outcome}
        aside={
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 rounded-[22px] border border-white/15 bg-white/[.06] p-[1.4rem] backdrop-blur-md">
            {meta.map((m) => (
              <div key={m.k}>
                <dt className="text-[0.75rem] font-medium uppercase tracking-[0.12em] text-white/60">{m.k}</dt>
                <dd className="mt-[0.3rem] text-[0.875rem] leading-[1.45] text-white/90">{m.v}</dd>
              </div>
            ))}
          </dl>
        }
      />

      {/* ------------------------------------------------- hero image + results */}
      <section className="relative z-20 bg-page">
        <Container>
          <Reveal className="relative -mt-[2.2rem] aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-navy-900 shadow-lift sm:aspect-[21/9]">
            <Image src={c.image} alt={c.imageAlt} fill priority sizes="(max-width: 1024px) 92vw, 1100px" className="object-cover" />
          </Reveal>
          <StatRow stats={c.results} className="mt-[1.4rem]" />
        </Container>
      </section>

      {/* ------------------------------------------------------------ story */}
      <section className="bg-page py-[3.6rem]">
        <Container>
          <div className="grid grid-cols-1 gap-[18px] lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <Card tone="dark" className="h-full hover:translate-y-0">
                <p className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-accent-300">The challenge</p>
                <p className="mt-[1rem] text-[1.0625rem] leading-[1.6] text-white/85">{c.challenge}</p>
              </Card>
            </Reveal>
            <Reveal className="lg:col-span-7" delay={0.08}>
              <Card className="h-full hover:translate-y-0">
                <p className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-ink/60">What we did</p>
                <ol className="mt-[1rem] space-y-[0.9rem]">
                  {c.approach.map((a, i) => (
                    <li key={a} className="flex items-start gap-[0.8rem]">
                      <span className="mt-[0.05rem] shrink-0 text-[1rem] font-medium tracking-[-0.02em] text-ink/40">0{i + 1}</span>
                      <p className="text-[0.9375rem] leading-[1.55] text-ink/80">{a}</p>
                    </li>
                  ))}
                </ol>
              </Card>
            </Reveal>
          </div>

          {c.quote && (
            <Reveal className="mt-[18px]" delay={0.1}>
              <Card tone="lime" className="hover:translate-y-0">
                <p className="max-w-[60ch] text-[1.25rem] font-medium leading-[1.4] tracking-[-0.015em]">&ldquo;{c.quote}&rdquo;</p>
                <p className="mt-[0.8rem] text-[0.875rem] text-ink/65">{c.client}</p>
              </Card>
            </Reveal>
          )}
        </Container>
      </section>

      {/* ------------------------------------------------------- cta + next */}
      <section className="bg-page pb-[4.5rem]">
        <Container>
          <Reveal>
            <Card className="flex flex-col items-start gap-6 p-[2rem] hover:translate-y-0 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-[1.5rem] font-medium leading-[1.15] tracking-[-0.02em]">Have a similar problem?</h2>
                <p className="mt-[0.5rem] max-w-[40ch] text-[0.9375rem] leading-[1.55] text-ink/75">
                  We will tell you on the first call whether the same approach fits, and what it would return.
                </p>
              </div>
              <CtaButtons secondary={{ label: "All case studies", href: "/work" }} />
            </Card>
          </Reveal>

          <Link href={`/work/${next.slug}`} className="group mt-[2.4rem] flex items-center justify-between gap-4 text-[0.875rem]">
            <span className="text-ink/60">Next case study</span>
            <span className="inline-flex items-center gap-[0.4rem] text-right font-medium text-ink group-hover:text-ink/70">
              {next.title}
              <ArrowUpRight
                className="h-[0.8rem] w-[0.8rem] shrink-0 transition-transform duration-300 group-hover:translate-x-[2px]"
                strokeWidth={2.4}
              />
            </span>
          </Link>
        </Container>
      </section>
    </PageShell>
  );
}
