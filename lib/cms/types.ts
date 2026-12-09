/*
 * The shape of every piece of editable content. Sanity queries (lib/cms/queries.ts)
 * project their results into these types, and the built-in copy in content/ is
 * typed against them too, so components never care where the data came from.
 */

export type Stat = { value: string; label: string };
export type TitledText = { title: string; body: string };
export type Faq = { q: string; a: string };

/* ------------------------------------------------------------- services */

/** Glyph shown on the service card. Mapped to lucide icons in lib/service-cards.ts. */
export type ServiceIcon =
  | "workflow"
  | "bot"
  | "code"
  | "rocket"
  | "globe"
  | "smartphone"
  | "cloud"
  | "refresh"
  | "brain"
  | "atom"
  | "plug"
  | "pen";

export type Service = {
  slug: string;
  title: string;
  icon: ServiceIcon;
  /** The one card drawn with the growth chart on the home page. */
  highlighted?: boolean;
  summary: string;
  bullets: readonly string[];
  /* detail page */
  eyebrow: string;
  headline: string;
  intro: string;
  image: string;
  imageAlt: string;
  deliverables: readonly TitledText[];
  process: readonly TitledText[];
  outcomes: readonly Stat[];
  faqs: readonly Faq[];
};

/** The card fields: what the home grid needs, without the detail-page copy. */
export type ServiceCard = Pick<Service, "slug" | "title" | "icon" | "highlighted" | "summary" | "bullets">;

/** What menus and link lists need. */
export type ServiceLink = Pick<Service, "slug" | "title" | "eyebrow" | "icon">;

/* --------------------------------------------------------- case studies */

export type CaseStudy = {
  slug: string;
  title: string;
  outcome: string;
  /** Short headline result shown as a pill on cards. */
  result: string;
  client: string;
  industry: string;
  /** Slugs of the services used. */
  services: readonly string[];
  timeline: string;
  image: string;
  imageAlt: string;
  challenge: string;
  approach: readonly string[];
  results: readonly Stat[];
  /** Word for word from the client's review, when there is one. */
  quote?: string;
};

/* ------------------------------------------------------------- projects */

export type ProjectCategory = "AI" | "SaaS" | "Web";
export const projectCategories: readonly ProjectCategory[] = ["AI", "SaaS", "Web"];

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  category: ProjectCategory;
  stack: readonly string[];
  role: string;
  image: string;
  summary: string;
  highlights: readonly string[];
  problem: string;
  /** Slug of a related case study. */
  caseStudy?: string;
};

/* ----------------------------------------------------------- industries */

/** Glyph shown next to the industry in menus. Mapped to lucide icons in lib/industry-cards.ts. */
export type IndustryIcon = "health" | "finance" | "travel" | "saas" | "ecommerce" | "logistics";

export type Industry = {
  slug: string;
  name: string;
  icon: IndustryIcon;
  headline: string;
  intro: string;
  pains: readonly string[];
  builds: readonly string[];
  /** Slug of the case study shown as proof; omit until there is one. */
  caseStudy?: string;
};

export type IndustryLink = Pick<Industry, "slug" | "name" | "icon">;

/* --------------------------------------------------------- testimonials */

export type Testimonial = {
  quote: string;
  client: string;
  project: string;
  rating: number;
};

/* ------------------------------------------------------------ home page */

export type StepIcon = "search" | "code" | "rocket";
export type Step = { n: string; icon: StepIcon; title: string; body: string };

export type ReasonTone = "light" | "teal" | "charcoal" | "lime";
export type Reason = { title: string; body: string; tone: ReasonTone; span: "wide" | "narrow" };

export type HomePage = {
  hero: {
    eyebrow: string;
    headline: string;
    /** Trailing words of the headline drawn in the accent colour. */
    headlineAccent: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    image: string;
    imageAlt: string;
  };
  /** Track record under the hero buttons. */
  heroProof: { badge: string; detail: string; link: string };
  /** The value strip along the bottom of the hero. */
  heroStrip: readonly string[];
  /** Process steps: the home page and /about. */
  steps: readonly Step[];
  /** Why-us reasons: the home page and /about. */
  whyUs: readonly Reason[];
  whyUsPhoto: { image: string; alt: string; badgeTitle: string; badgeBody: string };
  /** FAQs: the home page, and the first four on /contact. */
  faqs: readonly Faq[];
};

/* ------------------------------------------------------- site settings */

export type SiteSettings = {
  /** Track record figures: the home page banner and /reviews. */
  metrics: readonly Stat[];
  footerCta: { heading: string; body: string; button: string };
};

/* ---------------------------------------------------------- inner pages */

export type PageIntro = { eyebrow: string; headline: string; intro: string };

export type AboutPage = PageIntro & {
  principles: readonly TitledText[];
  facts: readonly Stat[];
};

export type AuditPage = PageIntro & {
  stats: readonly Stat[];
  deliverables: readonly TitledText[];
  steps: readonly TitledText[];
  goodFit: readonly string[];
  faqs: readonly Faq[];
};

export type ContactPage = PageIntro & {
  steps: readonly TitledText[];
  hours: string;
};

export type LegalSection = { heading: string; body: readonly string[] };

export type LegalDoc = {
  title: string;
  intro: string;
  /** Display date, e.g. "September 9, 2026". */
  updated: string;
  sections: readonly LegalSection[];
};
