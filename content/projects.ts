import { images } from "@/lib/images";

export type ProjectCategory = "AI" | "SaaS" | "Web";

/*
 * Project gallery: the products and systems themselves, one card per build.
 * Case studies (content/case-studies.ts) tell the outcome story; projects
 * show what was built. Names and details are illustrative placeholders.
 */
export const projectsIntro = {
  eyebrow: "Projects",
  headline: "Systems we have designed, built, and shipped.",
  intro:
    "A selection of products across AI automation, SaaS, and web. Each entry shows what was built, the stack behind it, and the problem it solves.",
} as const;

export const projectCategories: readonly ProjectCategory[] = ["AI", "SaaS", "Web"];

export const projects = [
  {
    slug: "support-agent-platform",
    name: "Resolve",
    tagline: "AI support agent grounded in live order data",
    category: "AI" as ProjectCategory,
    stack: ["Node.js", "Postgres", "OpenAI", "Zendesk API"],
    timeline: "6 weeks",
    image: images.audio[0],
    summary:
      "A customer support agent that answers order, returns, and sizing questions with live data from the order system, and hands anything unusual to a person with full context.",
    highlights: [
      "Intent router covering the four ticket types that made up most volume",
      "Answers grounded in live order and inventory records, never guessed",
      "Confidence thresholds with one-click human handoff inside the helpdesk",
      "Dashboard showing resolution rate, handoffs, and CSAT per intent",
    ],
    problem: "Support queues that spike after every campaign and eleven-hour first responses.",
    caseStudy: "ai-support-ecommerce",
  },
  {
    slug: "dispatch-platform",
    name: "Freightline",
    tagline: "Multi-tenant dispatch, driver app, and invoicing",
    category: "SaaS" as ProjectCategory,
    stack: ["Next.js", "tRPC", "Postgres", "React Native", "AWS"],
    timeline: "8 weeks to launch",
    image: images.audio[1],
    summary:
      "A logistics platform that replaced spreadsheets and phone calls with a live dispatch board, a driver app with proof of delivery, and automated invoicing for every carrier.",
    highlights: [
      "Multi-tenant data model with roles for dispatchers, drivers, and customers",
      "Live dispatch board with drag-to-assign and capacity warnings",
      "Driver app with offline proof of delivery and photo capture",
      "Automated invoicing and customer tracking pages",
    ],
    problem: "Dispatch run on shared spreadsheets while signed carriers waited for a real product.",
    caseStudy: "logistics-saas-mvp",
  },
  {
    slug: "consultancy-website",
    name: "Northline Consulting",
    tagline: "Conversion-first marketing site with sub-second loads",
    category: "Web" as ProjectCategory,
    stack: ["Next.js", "Tailwind", "Framer Motion", "Sanity"],
    timeline: "5 weeks",
    image: images.audio[2],
    summary:
      "A full rebuild of a B2B consultancy's website around a single conversion path, with an editable content layer, structured data, and a performance budget enforced in CI.",
    highlights: [
      "One offer, one call to action, proof placed where doubts arise",
      "0.8 second mobile load, 98 performance score at launch",
      "Every legacy URL redirected, structured data on every page",
      "Editable content model with a walkthrough for the marketing team",
    ],
    problem: "A six-second site that converted under one percent of paid traffic.",
    caseStudy: "b2b-website-rebuild",
  },
  {
    slug: "clinic-voice-agent",
    name: "FrontDesk",
    tagline: "After-hours voice agent for multi-location clinics",
    category: "AI" as ProjectCategory,
    stack: ["Twilio", "Deepgram", "OpenAI", "Practice management API"],
    timeline: "4 weeks",
    image: images.audio[3],
    summary:
      "A voice agent that answers, books, and reschedules across fourteen clinics, checks live availability, answers insurance questions, and escalates emergencies with a transcript.",
    highlights: [
      "One persona across every location, trained on each clinic's rules",
      "Real-time availability checks and bookings in the practice system",
      "Emergency and low-confidence escalation with transcripts to staff",
      "Piloted in two clinics, tuned on real calls, rolled out to all fourteen",
    ],
    problem: "After-hours calls going to voicemail that most callers never left.",
    caseStudy: "dental-voice-agent",
  },
  {
    slug: "document-intake",
    name: "Ledgerly",
    tagline: "Invoice and contract extraction into the ERP",
    category: "AI" as ProjectCategory,
    stack: ["Python", "LLM extraction", "Postgres", "NetSuite API"],
    timeline: "5 weeks",
    image: images.stepOne,
    summary:
      "An intake pipeline that reads invoices, purchase orders, and contracts from a shared inbox, extracts structured fields with confidence scores, and posts approved records to the ERP.",
    highlights: [
      "Structured extraction with per-field confidence and validation rules",
      "Approval queue for anything below threshold, with side-by-side review",
      "Duplicate and anomaly detection before records reach the ERP",
      "Full audit log of every extraction, edit, and post",
    ],
    problem: "A finance team keying thousands of documents by hand each month.",
  },
  {
    slug: "customer-portal",
    name: "Beacon Portal",
    tagline: "Self-serve client portal for a services firm",
    category: "SaaS" as ProjectCategory,
    stack: ["Next.js", "Prisma", "Postgres", "Stripe", "Auth0"],
    timeline: "7 weeks",
    image: images.stepThree,
    summary:
      "A client portal where customers track project status, approve deliverables, pay invoices, and message the team, replacing a tangle of email threads and spreadsheets.",
    highlights: [
      "Project timelines and deliverable approvals with version history",
      "Stripe billing with invoices, receipts, and payment reminders",
      "Role-based access for client stakeholders and internal staff",
      "Notifications and digests that cut status emails to near zero",
    ],
    problem: "Status updates, approvals, and invoices scattered across inboxes.",
  },
] as const;

export type Project = (typeof projects)[number];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
