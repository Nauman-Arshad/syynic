import type { Metadata } from "next";
import Link from "next/link";
import { BookMarked, Newspaper, SearchCheck, type LucideIcon } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { CardLink } from "@/components/layout/ArticleLayout";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { resourcesIntro, posts, guides, audit } from "@/content/resources";
import { formatDate } from "@/lib/format";
import { links, site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Resources — ${site.name}`,
  description: resourcesIntro.intro,
};

const sections: readonly {
  label: string;
  title: string;
  body: string;
  href: string;
  icon: LucideIcon;
  tone: "light" | "lime" | "dark";
  link: string;
}[] = [
  {
    label: "Blog",
    title: "Short, practical posts",
    body: "What we have seen go right and wrong on real engagements, written for the people who have to make the call.",
    href: links.blog,
    icon: Newspaper,
    tone: "light",
    link: "Read the blog",
  },
  {
    label: "AI Workflow Audit",
    title: audit.headline,
    body: "A free thirty-minute working session that ends with a ranked shortlist, estimates, and an honest view of what should stay manual.",
    href: links.audit,
    icon: SearchCheck,
    tone: "lime",
    link: "Get the free audit",
  },
  {
    label: "Guides",
    title: "Playbooks and checklists",
    body: "Longer reads for the decisions that are hard to undo: automation, MVP launches, and integrations that keep working.",
    href: links.guides,
    icon: BookMarked,
    tone: "dark",
    link: "Browse the guides",
  },
];

export default function ResourcesPage() {
  const latest = [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  return (
    <PageShell>
      <PageHero eyebrow={resourcesIntro.eyebrow} title={resourcesIntro.headline} intro={resourcesIntro.intro} />

      <section className="bg-page py-[3.6rem]">
        <Container>
          <ul className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
            {sections.map((s, i) => {
              const dark = s.tone === "dark";
              const Icon = s.icon;
              return (
                <Reveal key={s.href} as="li" delay={i * 0.08}>
                  <Link href={s.href} className="group block h-full">
                    <Card tone={s.tone} className="flex h-full flex-col">
                      <span
                        className={`grid h-[3rem] w-[3rem] place-items-center rounded-[12px] shadow-[inset_0_1px_0_rgba(255,255,255,.28),0_12px_22px_-12px_rgba(16,24,40,.6)] ${
                          dark ? "bg-white text-ink" : "bg-tile-dark text-white"
                        }`}
                      >
                        <Icon className="h-[22px] w-[22px]" strokeWidth={2} />
                      </span>
                      <p className={`mt-[1rem] text-[0.75rem] font-medium uppercase tracking-[0.14em] ${dark ? "text-white/60" : "text-ink/55"}`}>
                        {s.label}
                      </p>
                      <h2 className="mt-[0.6rem] text-[1.125rem] font-semibold leading-[1.3] tracking-[-0.012em]">{s.title}</h2>
                      <p className={`mt-[0.6rem] text-[0.9375rem] leading-[1.55] ${dark ? "text-white/78" : "text-ink/70"}`}>{s.body}</p>
                      <CardLink label={s.link} dark={dark} />
                    </Card>
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </section>

      <section className="bg-page pb-[4.5rem] pt-[1rem]">
        <Container>
          <SectionHeading muted="Latest from" solid="the blog" className="mb-[2.4rem]" />
          <ul className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
            {latest.map((p, i) => (
              <Reveal key={p.slug} as="li" delay={i * 0.06}>
                <Link href={`/blog/${p.slug}`} className="group block h-full">
                  <Card className="flex h-full flex-col">
                    <p className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-ink/55">{p.category}</p>
                    <h3 className="mt-[0.8rem] text-[1.0625rem] font-semibold leading-[1.3] tracking-[-0.012em]">{p.title}</h3>
                    <p className="mt-[0.6rem] text-[0.875rem] leading-[1.55] text-ink/70">{p.excerpt}</p>
                    <p className="mt-[1rem] text-[0.8125rem] text-ink/50">
                      {formatDate(p.date)} · {p.readTime}
                    </p>
                    <CardLink label="Read the post" />
                  </Card>
                </Link>
              </Reveal>
            ))}
          </ul>
          <p className="mt-[2rem] text-center text-[0.875rem] text-ink/60">
            <Link href={`${links.guides}/ai-workflow-automation-playbook`} className="font-medium text-ink/80 underline-offset-4 hover:underline">
              Start with the AI Workflow Automation Playbook
            </Link>
          </p>
        </Container>
      </section>
    </PageShell>
  );
}
