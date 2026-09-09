import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { ArticleLayout } from "@/components/layout/ArticleLayout";
import { Card } from "@/components/ui/Card";
import { guides, guideBySlug } from "@/content/resources";
import { email, links, site } from "@/lib/site";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const g = guideBySlug(params.slug);
  if (!g) return {};
  return { title: `${g.title} — ${site.name}`, description: g.description };
}

export default function GuidePage({ params }: Params) {
  const g = guideBySlug(params.slug);
  if (!g) notFound();

  const others = guides.filter((o) => o.slug !== g.slug);
  const requestHref = `mailto:${email}?subject=${encodeURIComponent(`Guide request: ${g.title}`)}`;

  return (
    <ArticleLayout
      eyebrow={`Guide · ${g.format}`}
      title={g.title}
      intro={g.description}
      meta={[g.format, g.pages, `For ${g.audience.toLowerCase()}`]}
      aside={
        <Card tone="dark" className="hover:translate-y-0">
          <p className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-white/60">Get the guide</p>
          <p className="mt-[0.8rem] text-[0.9375rem] leading-[1.55] text-white/80">
            Request a copy and we will send the PDF to your inbox within one working day. No drip campaign follows.
          </p>
          <a
            href={requestHref}
            className="mt-[1.2rem] inline-flex items-center rounded-full bg-lime-300 px-[1.4rem] py-[0.68rem] text-[0.875rem] font-medium text-ink transition-all duration-300 ease-smooth hover:-translate-y-[2px] hover:bg-lime-200"
          >
            Request the PDF
          </a>
        </Card>
      }
      cta={{
        heading: "Want it applied to your team?",
        body: "The free AI Workflow Audit is a thirty-minute working session that ends with a ranked shortlist and estimates.",
        primary: "Get the free audit",
        href: links.audit,
        secondary: { label: "All guides", href: links.guides },
      }}
      also={{ heading: "Other guides:", items: others.map((o) => ({ label: o.title, href: `/guides/${o.slug}` })) }}
    >
      <h2 className="text-[1.25rem] font-semibold tracking-[-0.012em] text-ink">What&apos;s inside</h2>
      <ul className="!mt-[1rem] space-y-[0.7rem]">
        {g.chapters.map((c, i) => (
          <li key={c} className="flex items-start gap-[0.7rem] text-[1rem] leading-[1.55] text-ink/85">
            <CheckCircle2 className="mt-[0.25rem] h-[1rem] w-[1rem] shrink-0 text-ink/40" strokeWidth={1.8} />
            <span>
              <span className="mr-2 text-ink/45">0{i + 1}</span>
              {c}
            </span>
          </li>
        ))}
      </ul>
      <p className="!mt-[1.8rem]">Written for {g.audience.toLowerCase()}. Every chapter ends with the questions to ask before you commit budget.</p>
    </ArticleLayout>
  );
}
