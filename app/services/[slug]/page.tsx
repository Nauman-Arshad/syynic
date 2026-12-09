import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { StatRow } from "@/components/ui/StatRow";
import { FaqList } from "@/components/ui/FaqList";
import { CtaButtons } from "@/components/ui/CtaButtons";
import { getCaseStudies, getService, getServices } from "@/lib/cms";
import { site } from "@/lib/site";

type Params = { params: { slug: string } };

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const s = await getService(params.slug);
  if (!s) return {};
  return { title: `${s.eyebrow} — ${site.name}`, description: s.summary };
}

export default async function ServicePage({ params }: Params) {
  const s = await getService(params.slug);
  if (!s) notFound();

  const [caseStudies, services] = await Promise.all([getCaseStudies(), getServices()]);
  const related = caseStudies.filter((c) => c.services.includes(s.slug));
  const others = services.filter((o) => o.slug !== s.slug);

  return (
    <PageShell>
      <PageHero eyebrow={s.eyebrow} title={s.headline} intro={s.intro} aside={<StatRow stats={s.outcomes} onDark />} />

      {/* ------------------------------------------------- what's included */}
      <section className="bg-page pb-[3rem] pt-[4rem]">
        <Container>
          <SectionHeading muted="What the engagement" solid="includes" className="mb-[2.4rem]" />
          <div className="grid grid-cols-1 gap-[18px] lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-accent-50 shadow-card lg:aspect-auto lg:h-full lg:min-h-[420px]">
                <Image src={s.image} alt={s.imageAlt} fill sizes="(max-width: 1024px) 92vw, 40vw" className="object-cover" />
              </div>
            </Reveal>
            <ul className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:col-span-7">
              {s.deliverables.map((d, i) => (
                <Reveal key={d.title} as="li" delay={i * 0.06}>
                  <Card className="h-full">
                    <CheckCircle2 className="h-[1.1rem] w-[1.1rem] text-ink/40" strokeWidth={1.7} />
                    <h3 className="mt-[0.8rem] text-[1rem] font-semibold tracking-[-0.012em]">{d.title}</h3>
                    <p className="mt-[0.45rem] text-[0.875rem] leading-[1.55] text-ink/70">{d.body}</p>
                  </Card>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------------------- process */}
      <section className="bg-page py-[3rem]">
        <Container>
          <SectionHeading muted="How we" solid="get it live" className="mb-[2.4rem]" />
          <ol className="grid grid-cols-1 gap-[18px] md:grid-cols-2 lg:grid-cols-4">
            {s.process.map((p, i) => {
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

      {/* ---------------------------------------------------- case studies */}
      {related.length > 0 && (
        <section className="bg-page py-[3rem]">
          <Container>
            <SectionHeading muted="Proof from" solid="recent work" className="mb-[2.4rem]" />
            <ul className={`grid grid-cols-1 gap-[18px] ${related.length > 1 ? "md:grid-cols-2" : "md:max-w-[34rem]"}`}>
              {related.map((c, i) => (
                <Reveal key={c.slug} as="li" delay={i * 0.07}>
                  <Link href={`/work/${c.slug}`} className="group block h-full">
                    <Card className="flex h-full flex-col">
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-navy-900">
                        <Image
                          src={c.image}
                          alt=""
                          fill
                          sizes="(max-width: 768px) 92vw, 40vw"
                          className="object-cover transition-transform duration-[900ms] ease-smooth group-hover:scale-[1.05]"
                        />
                      </div>
                      <h3 className="mt-[1rem] text-[1rem] font-semibold tracking-[-0.012em]">{c.title}</h3>
                      <p className="mt-[0.4rem] text-[0.875rem] leading-[1.5] text-ink/70">{c.outcome}</p>
                      <div className="mt-auto flex items-center justify-between pt-[1rem]">
                        <span className="rounded-full bg-accent-50 px-[0.7rem] py-[0.35rem] text-[0.75rem] font-semibold text-accent-700 ring-1 ring-accent-100">{c.result}</span>
                        <ArrowUpRight
                          className="h-[0.9rem] w-[0.9rem] text-ink transition-transform duration-300 group-hover:translate-x-[2px]"
                          strokeWidth={2.2}
                        />
                      </div>
                    </Card>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* ------------------------------------------------------------ faq */}
      <section className="bg-page py-[3rem]">
        <Container>
          <SectionHeading muted="Questions we hear" solid={`about ${s.eyebrow.toLowerCase()}`} className="mb-[2.4rem]" />
          <FaqList items={s.faqs} />
        </Container>
      </section>

      {/* ------------------------------------------------------------ cta */}
      <section className="bg-page pb-[4.5rem] pt-[2rem]">
        <Container>
          <Reveal>
            <Card tone="lime" className="flex flex-col items-start gap-6 p-[2rem] hover:translate-y-0 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-[1.5rem] font-medium leading-[1.15] tracking-[-0.02em]">Ready to scope it?</h2>
                <p className="mt-[0.5rem] max-w-[40ch] text-[0.9375rem] leading-[1.55] text-ink/75">
                  Thirty minutes is enough to tell you what it would take and what it would return.
                </p>
              </div>
              <CtaButtons secondary={{ label: "See all services", href: "/services" }} />
            </Card>
          </Reveal>

          <p className="mt-[2.4rem] text-center text-[0.875rem] text-ink/60">
            Also:{" "}
            {others.map((o, i) => (
              <span key={o.slug}>
                <Link href={`/services/${o.slug}`} className="font-medium text-ink/80 underline-offset-4 hover:underline">
                  {o.eyebrow}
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
