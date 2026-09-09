import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLayout } from "@/components/layout/ArticleLayout";
import { posts, postBySlug } from "@/content/resources";
import { formatDate } from "@/lib/format";
import { links, site } from "@/lib/site";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const p = postBySlug(params.slug);
  if (!p) return {};
  return { title: `${p.title} — ${site.name}`, description: p.excerpt };
}

export default function PostPage({ params }: Params) {
  const p = postBySlug(params.slug);
  if (!p) notFound();

  const others = posts.filter((o) => o.slug !== p.slug).slice(0, 3);

  return (
    <ArticleLayout
      eyebrow={`Blog · ${p.category}`}
      title={p.title}
      intro={p.excerpt}
      meta={[formatDate(p.date), p.readTime]}
      cta={{
        heading: "Want this applied to your team?",
        body: "The free AI Workflow Audit is a thirty-minute working session that ends with a ranked shortlist and estimates.",
        primary: "Get the free audit",
        href: links.audit,
        secondary: { label: "All posts", href: links.blog },
      }}
      also={{ heading: "More from the blog:", items: others.map((o) => ({ label: o.title, href: `/blog/${o.slug}` })) }}
    >
      {p.body.map((para) => (
        <p key={para.slice(0, 40)}>{para}</p>
      ))}
    </ArticleLayout>
  );
}
