/*
 * Industry pages. Each one leads with the problems we see most often in that
 * sector and points to the case study that proves the approach (where we have
 * one). Slugs are used in routes and the sitemap, so keep them stable.
 */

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

export const industries: readonly Industry[] = [
  {
    slug: "healthcare",
    name: "Healthcare",
    icon: "health",
    headline: "Patient access that works after hours, built to the standards your compliance team expects.",
    intro:
      "Clinics lose patients to voicemail and staff to paperwork. We build voice and chat agents that book and answer around the clock, integrated with practice systems and designed for regulated data.",
    pains: [
      "After-hours calls going unanswered",
      "Front-desk teams buried in scheduling, insurance, and reminders",
      "Vendors who cannot answer questions about data handling",
    ],
    builds: [
      "Voice agents integrated with practice management and scheduling systems",
      "Intake, reminder, and follow-up workflows with audit trails",
      "HIPAA-aligned infrastructure, retention policies, and access controls",
    ],
    caseStudy: "dental-voice-agent",
  },
  {
    slug: "finance-accounting",
    name: "Finance & Accounting",
    icon: "finance",
    headline: "Close faster and answer clients sooner, with the manual work automated and every step auditable.",
    intro:
      "Accounting firms and finance teams spend their best hours chasing documents, keying data, and answering the same client questions. We automate the intake, extraction, and reconciliation work, and build client portals and tools that keep sensitive data under control.",
    pains: [
      "Invoices, receipts, and statements keyed by hand into ledgers",
      "Month-end and client onboarding slowed by document chasing",
      "Client questions arriving by email and waiting days for an answer",
    ],
    builds: [
      "Document extraction and reconciliation workflows with approval steps and audit logs",
      "Client portals and secure intake that collect what you need the first time",
      "AI assistants grounded in your engagement data, with access controls your auditors will accept",
    ],
  },
  {
    slug: "travel-transport",
    name: "Travel & Transport",
    icon: "travel",
    headline: "Bookings, changes, and disruptions handled instantly, on every channel your travellers use.",
    intro:
      "Travel and transport operators face demand spikes, last-minute changes, and travellers who expect an answer now. We build booking and support experiences that scale with peak season, and the operational tooling behind them.",
    pains: [
      "Contact centres overwhelmed during disruptions and peak season",
      "Booking changes and refunds handled manually across several systems",
      "Slow, dated booking flows losing customers before checkout",
    ],
    builds: [
      "Voice and chat agents that book, rebook, and answer policy questions across channels",
      "Disruption and refund workflows integrated with reservation and payment systems",
      "Fast, mobile-first booking experiences with live pricing and availability",
    ],
  },
  {
    slug: "saas-startups",
    name: "SaaS & Startups",
    icon: "saas",
    headline: "From prototype to paying users, on architecture you will not have to rebuild.",
    intro:
      "Founders need a product in front of customers fast, without borrowing against the future. We build MVPs on a foundation that carries through growth, with AI features designed in from the start.",
    pains: [
      "A prototype that cannot take real customers",
      "Rebuilding after the first growth spurt",
      "AI features bolted on late, with no data model to support them",
    ],
    builds: [
      "Multi-tenant SaaS platforms with auth, billing, and admin tooling included",
      "Cloud infrastructure, CI/CD, and monitoring from the first sprint",
      "AI-native product features backed by evaluation and guardrails",
    ],
    caseStudy: "logistics-saas-mvp",
  },
  {
    slug: "ecommerce",
    name: "eCommerce",
    icon: "ecommerce",
    headline: "Support, operations, and storefronts that scale with your order volume.",
    intro:
      "Online retailers live and die on margin and response time. We automate the customer conversations and back-office work that eat both, and build storefront experiences that convert.",
    pains: [
      "Support queues that spike after every campaign",
      "Order status, returns, and sizing questions repeated thousands of times a month",
      "Slow product pages losing paid traffic before it converts",
    ],
    builds: [
      "AI support agents grounded in live order and inventory data",
      "Returns, refunds, and fraud-review workflows with human approval steps",
      "Headless storefronts and landing pages built to Core Web Vitals",
    ],
    caseStudy: "ai-support-ecommerce",
  },
  {
    slug: "logistics",
    name: "Logistics & Field Operations",
    icon: "logistics",
    headline: "Dispatch, tracking, and billing software that replaces the spreadsheet for good.",
    intro:
      "Freight and field operations run on phone calls and shared sheets long after they should. We build the platform that coordinates carriers, drivers, crews, and customers, and automate the admin around it.",
    pains: [
      "Dispatch coordinated by phone and spreadsheet",
      "Customers calling for updates that should be self-serve",
      "Invoicing and proof-of-delivery reconciled by hand",
    ],
    builds: [
      "Dispatch platforms with driver and field apps and live customer tracking",
      "Document extraction for bills of lading, PODs, job sheets, and invoices",
      "Route, crew, and capacity optimisation with human override",
    ],
    caseStudy: "logistics-saas-mvp",
  },
];

export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug);
