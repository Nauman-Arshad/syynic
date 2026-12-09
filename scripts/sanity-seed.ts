/*
 * Turns the built-in copy in content/ into studio/seed/content.ndjson, the
 * first import for Sanity. Photos are referenced by URL; Sanity's importer
 * downloads them and stores them as uploaded images.
 *
 *   npm run sanity:seed                      # regenerate the file
 *   cd studio && npm run import-content      # load it into the dataset
 *
 * Document IDs are fixed (service-<slug>, homePage, ...), so importing again
 * with --replace overwrites those documents rather than duplicating them.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { defaults } from "@/lib/cms/defaults";
import type { Faq, LegalDoc, Stat, TitledText } from "@/lib/cms/types";

type Doc = Record<string, unknown> & { _id: string; _type: string };

const OUT = join(__dirname, "..", "studio", "seed", "content.ndjson");

/* --------------------------------------------------------------- helpers */

const slug = (current: string) => ({ _type: "slug", current });
const image = (url: string, alt = "") => ({ _type: "image", _sanityAsset: `image@${url}`, alt });
const ref = (id: string) => ({ _type: "reference", _ref: id });

/** Array items of an object type need a _type and a key unique within the array. */
const keyed = <T extends object>(type: string, items: readonly T[]) =>
  items.map((item, i) => ({ _type: type, _key: `${type}${i}`, ...item }));

const stats = (items: readonly Stat[]) => keyed("stat", items);
const titled = (items: readonly TitledText[]) => keyed("titledText", items);
const faqs = (items: readonly Faq[]) => keyed("faq", items);

/** The rank strings @sanity/orderable-document-list writes, so drag-to-reorder works from the start. */
const rank = (i: number) => `0|${(parseInt("100000", 36) + 8 + 16 * i).toString(36).padStart(6, "0")}:`;

/** "September 9, 2026" → "2026-09-09" for Sanity's date field. */
const isoDate = (display: string) => {
  const d = new Date(`${display} UTC`);
  if (Number.isNaN(d.getTime())) throw new Error(`Unreadable date: ${display}`);
  return d.toISOString().slice(0, 10);
};

const legal = (id: string, doc: LegalDoc): Doc => ({
  _id: id,
  _type: "legalPage",
  title: doc.title,
  updated: isoDate(doc.updated),
  intro: doc.intro,
  sections: keyed("legalSection", doc.sections),
});

/* ------------------------------------------------------------- documents */

const { home, settings, about, audit, contact, projectsPage } = defaults;

const docs: Doc[] = [
  {
    _id: "homePage",
    _type: "homePage",
    hero: {
      eyebrow: home.hero.eyebrow,
      headline: home.hero.headline,
      headlineAccent: home.hero.headlineAccent,
      subheadline: home.hero.subheadline,
      primaryCta: home.hero.primaryCta,
      secondaryCta: home.hero.secondaryCta,
      image: image(home.hero.image, home.hero.imageAlt),
    },
    heroProof: home.heroProof,
    heroStrip: home.heroStrip,
    steps: keyed(
      "processStep",
      home.steps.map(({ icon, title, body }) => ({ icon, title, body })),
    ),
    whyUs: keyed("reason", home.whyUs),
    whyUsPhoto: {
      image: image(home.whyUsPhoto.image, home.whyUsPhoto.alt),
      badgeTitle: home.whyUsPhoto.badgeTitle,
      badgeBody: home.whyUsPhoto.badgeBody,
    },
    faqs: faqs(home.faqs),
  },
  {
    _id: "siteSettings",
    _type: "siteSettings",
    metrics: stats(settings.metrics),
    footerCta: settings.footerCta,
  },
  {
    _id: "aboutPage",
    _type: "aboutPage",
    eyebrow: about.eyebrow,
    headline: about.headline,
    intro: about.intro,
    facts: stats(about.facts),
    principles: titled(about.principles),
  },
  {
    _id: "auditPage",
    _type: "auditPage",
    eyebrow: audit.eyebrow,
    headline: audit.headline,
    intro: audit.intro,
    stats: stats(audit.stats),
    deliverables: titled(audit.deliverables),
    steps: titled(audit.steps),
    goodFit: audit.goodFit,
    faqs: faqs(audit.faqs),
  },
  {
    _id: "contactPage",
    _type: "contactPage",
    eyebrow: contact.eyebrow,
    headline: contact.headline,
    intro: contact.intro,
    steps: titled(contact.steps),
    hours: contact.hours,
  },
  { _id: "projectsPage", _type: "projectsPage", ...projectsPage },
  legal("terms", defaults.terms),
  legal("privacy", defaults.privacy),

  ...defaults.services.map((s, i): Doc => ({
    _id: `service-${s.slug}`,
    _type: "service",
    orderRank: rank(i),
    title: s.title,
    slug: slug(s.slug),
    icon: s.icon,
    highlighted: s.highlighted ?? false,
    summary: s.summary,
    bullets: s.bullets,
    eyebrow: s.eyebrow,
    headline: s.headline,
    intro: s.intro,
    image: image(s.image, s.imageAlt),
    deliverables: titled(s.deliverables),
    process: titled(s.process),
    outcomes: stats(s.outcomes),
    faqs: faqs(s.faqs),
  })),

  ...defaults.caseStudies.map((c, i): Doc => ({
    _id: `caseStudy-${c.slug}`,
    _type: "caseStudy",
    orderRank: rank(i),
    title: c.title,
    slug: slug(c.slug),
    client: c.client,
    industry: c.industry,
    timeline: c.timeline,
    outcome: c.outcome,
    result: c.result,
    services: c.services.map((s, j) => ({ ...ref(`service-${s}`), _key: `service${j}` })),
    image: image(c.image, c.imageAlt),
    challenge: c.challenge,
    approach: c.approach,
    results: stats(c.results),
    ...(c.quote ? { quote: c.quote } : {}),
  })),

  ...defaults.projects.map((p, i): Doc => ({
    _id: `project-${p.slug}`,
    _type: "project",
    orderRank: rank(i),
    name: p.name,
    slug: slug(p.slug),
    tagline: p.tagline,
    category: p.category,
    role: p.role,
    stack: p.stack,
    image: image(p.image, p.name),
    summary: p.summary,
    problem: p.problem,
    highlights: p.highlights,
    ...(p.caseStudy ? { caseStudy: ref(`caseStudy-${p.caseStudy}`) } : {}),
  })),

  ...defaults.industries.map((ind, i): Doc => ({
    _id: `industry-${ind.slug}`,
    _type: "industry",
    orderRank: rank(i),
    name: ind.name,
    slug: slug(ind.slug),
    icon: ind.icon,
    headline: ind.headline,
    intro: ind.intro,
    pains: ind.pains,
    builds: ind.builds,
    ...(ind.caseStudy ? { caseStudy: ref(`caseStudy-${ind.caseStudy}`) } : {}),
  })),

  ...defaults.testimonials.map((t, i): Doc => ({
    _id: `testimonial-${i + 1}`,
    _type: "testimonial",
    orderRank: rank(i),
    client: t.client,
    project: t.project,
    rating: t.rating,
    quote: t.quote,
  })),
];

/* ------------------------------------------------------- integrity check */

// Every reference must point at a document in this file, or the import fails.
const ids = new Set(docs.map((d) => d._id));
const missing = JSON.stringify(docs)
  .match(/"_ref":"[^"]+"/g)
  ?.map((m) => m.slice(8, -1))
  .filter((id) => !ids.has(id));
if (missing?.length) throw new Error(`References to missing documents: ${Array.from(new Set(missing)).join(", ")}`);

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, docs.map((d) => JSON.stringify(d)).join("\n") + "\n");
console.log(`Wrote ${docs.length} documents to ${OUT}`);
