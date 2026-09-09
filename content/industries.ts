/*
 * Industry pages. Each one leads with the problems we see most often in that
 * sector and points to the case study that proves the approach.
 */
export const industries = [
  {
    slug: "ecommerce",
    name: "E-commerce",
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
    slug: "b2b-services",
    name: "B2B Services",
    headline: "Turn expertise into pipeline with a site and systems that sell while you deliver.",
    intro:
      "Consultancies and agencies run on referrals and a website that rarely pulls its weight. We rebuild the conversion path, automate lead intake, and give delivery teams tools that replace spreadsheets.",
    pains: [
      "Websites that describe services but never book a call",
      "Leads sitting in inboxes for days before anyone qualifies them",
      "Proposals, reports, and onboarding rebuilt by hand for every client",
    ],
    builds: [
      "Conversion-first websites with technical SEO and analytics from launch",
      "Lead-qualification agents that enrich, score, and book straight into calendars",
      "Internal tools and client portals that standardise delivery",
    ],
    caseStudy: "b2b-website-rebuild",
  },
  {
    slug: "saas-startups",
    name: "SaaS & Startups",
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
    slug: "healthcare",
    name: "Healthcare",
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
    slug: "logistics",
    name: "Logistics",
    headline: "Dispatch, tracking, and billing software that replaces the spreadsheet for good.",
    intro:
      "Freight and field operations run on phone calls and shared sheets long after they should. We build the platform that coordinates carriers, drivers, and customers, and automate the admin around it.",
    pains: [
      "Dispatch coordinated by phone and spreadsheet",
      "Customers calling for updates that should be self-serve",
      "Invoicing and proof-of-delivery reconciled by hand",
    ],
    builds: [
      "Dispatch platforms with driver apps and live customer tracking",
      "Document extraction for bills of lading, PODs, and invoices",
      "Route and capacity optimisation with human override",
    ],
    caseStudy: "logistics-saas-mvp",
  },
] as const;

export type Industry = (typeof industries)[number];

export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug);
