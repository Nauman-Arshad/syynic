import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { CardLink } from "@/components/layout/ArticleLayout";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { CtaButtons } from "@/components/ui/CtaButtons";
import { blogIntro, posts } from "@/content/resources";
import { formatDate } from "@/lib/format";
import { links, site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Blog — ${site.name}`,
  description: blogIntro.intro,
};

const tones = ["lime", "light", "teal", "light", "dark", "light"] as const;

export default function BlogPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <PageShell>
      <PageHero eyebrow={blogIntro.eyebrow} title={blogIntro.headline} intro={blogIntro.intro} />

      <section className="bg-page py-[3.6rem]">
        <Container>
          <ul className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
            {sorted.map((p, i) => {
              const tone = tones[i % tones.length];
              const dark = tone === "teal" || tone === "dark";
              return (
                <Reveal key={p.slug} as="li" delay={i * 0.06}>
                  <Link href={`/blog/${p.slug}`} className="group block h-full">
                    <Card tone={tone} className="flex h-full flex-col">
                      <p className={`text-[0.75rem] font-medium uppercase tracking-[0.14em] ${dark ? "text-white/60" : "text-ink/55"}`}>
                        {p.category}
                      </p>
                      <h2 className="mt-[0.8rem] text-[1.25rem] font-semibold leading-[1.3] tracking-[-0.012em]">{p.title}</h2>
                      <p className={`mt-[0.6rem] text-[0.9375rem] leading-[1.55] ${dark ? "text-white/78" : "text-ink/70"}`}>{p.excerpt}</p>
                      <p className={`mt-[1rem] text-[0.8125rem] ${dark ? "text-white/55" : "text-ink/50"}`}>
                        {formatDate(p.date)} · {p.readTime}
                      </p>
                      <CardLink label="Read the post" dark={dark} />
                    </Card>
                  </Link>
                </Reveal>
              );
            })}
          </ul>

          <Reveal className="mt-[3.2rem] text-center" delay={0.1}>
            <p className="mx-auto max-w-[44ch] text-[1rem] leading-[1.6] text-ink/75">
              Prefer to talk it through? The free AI Workflow Audit covers most of what these posts describe, applied to your team.
            </p>
            <CtaButtons className="mt-[1.4rem] justify-center" primary="Get the free audit" href={links.audit} secondary={{ label: "Browse the guides", href: links.guides }} />
          </Reveal>
        </Container>
      </section>
    </PageShell>
  );
}
