import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { CtaButtons } from "@/components/ui/CtaButtons";
import { getCaseStudy, getProject, getProjects } from "@/lib/cms";
import { links, site } from "@/lib/site";

type Params = { params: { slug: string } };

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = await getProject(params.slug);
  if (!p) return {};
  return { title: `${p.name} — ${site.name}`, description: p.tagline };
}

export default async function ProjectPage({ params }: Params) {
  const p = await getProject(params.slug);
  if (!p) notFound();

  const projects = await getProjects();
  const study = p.caseStudy ? await getCaseStudy(p.caseStudy) : undefined;
  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];
  const related = projects.filter((o) => o.slug !== p.slug && o.category === p.category).slice(0, 2);

  const meta = [
    { k: "Category", v: p.category },
    { k: "Our role", v: p.role },
    { k: "Stack", v: p.stack.join(", ") },
  ];

  return (
    <PageShell>
      <PageHero
        eyebrow={`Project · ${p.category}`}
        title={p.name}
        intro={p.tagline}
        aside={
          <dl className="grid grid-cols-1 gap-y-5 rounded-[22px] border border-white/15 bg-white/[.06] p-[1.4rem] backdrop-blur-md sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-1">
            {meta.map((m) => (
              <div key={m.k}>
                <dt className="text-[0.75rem] font-medium uppercase tracking-[0.12em] text-white/60">{m.k}</dt>
                <dd className="mt-[0.3rem] text-[0.875rem] leading-[1.45] text-white/90">{m.v}</dd>
              </div>
            ))}
          </dl>
        }
      />

      {/* --------------------------------------------------- hero image */}
      <section className="relative z-20 bg-page">
        <Container>
          <Reveal className="relative -mt-[2.2rem] aspect-[16/10] w-full overflow-hidden rounded-[22px] bg-navy-900 shadow-lift sm:aspect-[21/9]">
            <Image src={p.image} alt="" fill priority sizes="(max-width: 1024px) 92vw, 1100px" className="object-cover" />
          </Reveal>
        </Container>
      </section>

      {/* ------------------------------------------------------- detail */}
      <section className="bg-page py-[3.6rem]">
        <Container>
          <div className="grid grid-cols-1 gap-[18px] lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <Card tone="dark" className="flex h-full flex-col hover:translate-y-0">
                <p className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-accent-300">The problem</p>
                <p className="mt-[1rem] text-[1.0625rem] leading-[1.6] text-white/85">{p.problem}</p>
                <p className="mt-auto pt-[1.6rem] text-[0.75rem] font-medium uppercase tracking-[0.14em] text-white/60">What we built</p>
                <p className="mt-[0.6rem] text-[0.9375rem] leading-[1.6] text-white/80">{p.summary}</p>
              </Card>
            </Reveal>
            <Reveal className="lg:col-span-7" delay={0.08}>
              <Card tone="lime" className="h-full hover:translate-y-0">
                <p className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-ink/60">Highlights</p>
                <ul className="mt-[1.1rem] space-y-[0.85rem]">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-[0.7rem]">
                      <CheckCircle2 className="mt-[0.15rem] h-[0.95rem] w-[0.95rem] shrink-0 text-ink/60" strokeWidth={1.8} />
                      <span className="text-[0.9375rem] leading-[1.5] text-ink/85">{h}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-[1.4rem] text-[0.75rem] font-medium uppercase tracking-[0.14em] text-ink/60">Stack</p>
                <ul className="mt-[0.6rem] flex flex-wrap gap-[0.4rem]">
                  {p.stack.map((s) => (
                    <li key={s} className="rounded-full bg-white/70 px-[0.65rem] py-[0.3rem] text-[0.75rem] font-medium text-ink/80">
                      {s}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          </div>

          {study && (
            <Reveal className="mt-[18px]" delay={0.1}>
              <Link href={`/work/${study.slug}`} className="group block">
                <Card className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-ink/60">Case study</p>
                    <h2 className="mt-[0.4rem] text-[1.125rem] font-semibold tracking-[-0.012em]">{study.title}</h2>
                    <p className="mt-[0.3rem] text-[0.875rem] text-ink/70">{study.outcome}</p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-[0.4rem] text-[0.875rem] font-medium text-ink">
                    <span className="rounded-full bg-accent-50 px-[0.7rem] py-[0.35rem] text-[0.75rem] font-semibold text-accent-700 ring-1 ring-accent-100">{study.result}</span>
                    <ArrowUpRight className="h-[0.9rem] w-[0.9rem] transition-transform duration-300 group-hover:translate-x-[2px]" strokeWidth={2.2} />
                  </span>
                </Card>
              </Link>
            </Reveal>
          )}
        </Container>
      </section>

      {/* ----------------------------------------------------- cta + next */}
      <section className="bg-page pb-[4.5rem]">
        <Container>
          <Reveal>
            <Card className="flex flex-col items-start gap-6 p-[2rem] hover:translate-y-0 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-[1.5rem] font-medium leading-[1.15] tracking-[-0.02em]">Need something like {p.name}?</h2>
                <p className="mt-[0.5rem] max-w-[40ch] text-[0.9375rem] leading-[1.55] text-ink/75">
                  Most of this is reusable. Tell us your version of the problem and we will scope the smallest build that solves it.
                </p>
              </div>
              <CtaButtons secondary={{ label: "All projects", href: links.projects }} />
            </Card>
          </Reveal>

          <div className="mt-[2.4rem] flex flex-col gap-3 text-[0.875rem] sm:flex-row sm:items-center sm:justify-between">
            <p className="text-ink/60">
              {related.length > 0 && (
                <>
                  More {p.category}:{" "}
                  {related.map((r, i) => (
                    <span key={r.slug}>
                      <Link href={`/projects/${r.slug}`} className="font-medium text-ink/80 underline-offset-4 hover:underline">
                        {r.name}
                      </Link>
                      {i < related.length - 1 ? " · " : ""}
                    </span>
                  ))}
                </>
              )}
            </p>
            <Link href={`/projects/${next.slug}`} className="group inline-flex items-center gap-[0.4rem] font-medium text-ink hover:text-ink/70">
              Next project: {next.name}
              <ArrowUpRight className="h-[0.8rem] w-[0.8rem] transition-transform duration-300 group-hover:translate-x-[2px]" strokeWidth={2.4} />
            </Link>
          </div>
        </Container>
      </section>
    </PageShell>
  );
}
