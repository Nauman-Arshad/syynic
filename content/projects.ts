import { photos, work } from "@/lib/images";

export type ProjectCategory = "AI" | "SaaS" | "Web";

/*
 * Project gallery: the products and systems themselves, one card per build.
 * Case studies (content/case-studies.ts) tell the outcome story; projects
 * show what was built. Every entry is a real build from the Upwork portfolio;
 * `role` is the role held on it. Images are the portfolio images from Upwork
 * (see `work` in lib/images.ts); SureDone uses a stock photo because its
 * portfolio image is a mock-up labelled with fictional data.
 */
export const projectsIntro = {
  eyebrow: "Projects",
  headline: "Systems we have designed, built, and shipped.",
  intro:
    "A selection of products across AI automation, SaaS, and web. Each entry shows what was built, the stack behind it, and the problem it solves.",
} as const;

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
  /** Slug of a related case study in content/case-studies.ts. */
  caseStudy?: string;
};

export const projects: readonly Project[] = [
  {
    slug: "zarlo",
    name: "Zarlo",
    tagline: "A Shopify-style store builder for small sellers, with zero commission",
    category: "SaaS",
    stack: ["Ruby on Rails", "Hotwire", "Tailwind CSS", "REST API"],
    role: "Senior full-stack engineer, end to end: UI, back end, payments, and mobile app",
    image: work.zarlo,
    summary:
      "A multi-tenant SaaS where small sellers launch a branded online store in 10 minutes, with zero commission on their sales.",
    highlights: [
      "Theme engine, drag-and-drop page builder, and custom domains with automatic SSL",
      "Checkout with JazzCash, EasyPaisa, bank transfer, and cash on delivery with OTP check",
      "Order inbox with WhatsApp and SMS updates, plus abandoned-cart recovery",
      "AI store designer and photo-to-copy writer in English and Roman Urdu",
      "Subscription plans, team roles, REST API, webhooks, and an Android app",
    ],
    problem: "Small sellers who want their own branded store without paying marketplace commission or hiring a developer.",
  },
  {
    slug: "suredone-taska",
    name: "SureDone · Taska",
    tagline: "The AI listing assistant for Amazon, eBay, and Walmart sellers",
    category: "AI",
    stack: ["LLM workflows", "AI agents", "eBay API", "Marketplace APIs"],
    role: "AI engineer and automation expert",
    image: photos.warehouse,
    summary:
      "SureDone is an e-commerce operations platform that Amazon, eBay, and Walmart sellers use to manage 100M+ SKUs. We built the AI and LLM workflows behind Taska, its AI listing assistant.",
    highlights: [
      "Finds products and rewrites titles and listing content",
      "Fills in each channel's required fields automatically",
      "Validates every listing before it is submitted",
      "Listing, inventory, and order workflows automated through API integrations, with a human review step before anything goes live",
    ],
    problem: "Manual data entry for every listing on every sales channel.",
  },
  {
    slug: "ai-prospecting-agent",
    name: "AI Prospecting Agent",
    tagline: "LinkedIn leads found, qualified, and enrolled in HubSpot around the clock",
    category: "AI",
    stack: ["n8n", "OpenAI API", "PhantomBuster", "Apollo", "HubSpot"],
    role: "AI agent developer",
    image: work.prospectingAgent,
    summary:
      "An AI prospecting agent in n8n that runs LinkedIn outreach, lead qualification, and CRM enrollment end to end, with no manual steps.",
    highlights: [
      "Pulls leads from LinkedIn on a schedule through PhantomBuster",
      "Enriches each lead with Apollo",
      "An OpenAI agent qualifies and segments every lead",
      "Routes cold email sequences and creates or updates HubSpot records through webhooks and HTTP APIs",
    ],
    problem: "Outbound prospecting that took hours of manual research and data entry every day.",
  },
  {
    slug: "bgs-ai-email-assistant",
    name: "BGS AI Email Assistant",
    tagline: "Sales and support email answered automatically, grounded in the company knowledge base",
    category: "AI",
    stack: ["n8n", "OpenAI API", "RAG", "Gmail"],
    role: "AI developer",
    image: work.bgsEmail,
    summary:
      "An AI email assistant for BGS that answers sales and customer support email automatically, 24/7, using retrieval-augmented generation.",
    highlights: [
      "A Gmail trigger picks up every incoming message",
      "An AI step classifies intent and routes it to a sales or a support flow",
      "Each flow pulls context from the knowledge base with RAG before replying",
      "The OpenAI API writes a personalised reply that is sent from Gmail",
    ],
    problem: "A support team tied up answering the same email questions over and over.",
  },
  {
    slug: "prospect-desk",
    name: "Prospect Desk",
    tagline: "In-market audience data that triggers sales agents and workflows",
    category: "AI",
    stack: ["Next.js", "Python", "PostgreSQL", "AI agents"],
    role: "Senior full-stack engineer: AI, audience intelligence, and GTM automation",
    image: work.prospectDesk,
    summary:
      "An AI-powered audience intelligence platform that spots high-intent buyers from behavioural and keyword signals, resolves them to known identities, and activates them across sales and marketing.",
    highlights: [
      "Real-time intent and behavioural signal workflows",
      "Audience intelligence connected to identity resolution",
      "CRM, outbound, paid media, and Smart Agent integrations",
      "Audience modelling across 50,000+ partner domains",
    ],
    problem: "Sales and marketing teams that cannot see which buyers are in market right now.",
  },
  {
    slug: "autohdr",
    name: "AutoHDR",
    tagline: "Automated HDR photo processing for real estate photographers",
    category: "SaaS",
    stack: ["React", "Node.js", "AWS Lambda", "MongoDB", "Tailwind CSS"],
    role: "Full-stack developer",
    image: work.autohdr,
    summary:
      "A production real estate SaaS that automates HDR photo processing, so photographers stop editing by hand and deliver faster.",
    highlights: [
      "React front end over a serverless Node.js back end on AWS Lambda",
      "Integrations with Spiro, HD Photo Hub, Tonomo, Aryeo, and Dropbox",
      "AI-powered HDR processing that removes manual editing",
      "The full editing and delivery workflow automated end to end",
    ],
    problem: "Hours of manual photo editing and delivery after every shoot.",
  },
  {
    slug: "hipaa-telehealth-platform",
    name: "HIPAA Telehealth Platform",
    tagline: "One multi-tenant codebase powering several telehealth brands, on web and mobile",
    category: "SaaS",
    stack: ["Node.js", "Next.js", "PostgreSQL", "Redis", "GCP"],
    role: "Back-end architect and full-stack developer",
    image: work.telehealth,
    summary:
      "A multi-tenant, HIPAA-compliant telehealth SaaS covering online intake, physician review, e-prescription, pharmacy fulfilment, and shipment tracking, with a web portal and iOS and Android apps.",
    highlights: [
      "Multi-tenant architecture: one codebase, multiple brands",
      "HIPAA-aware patient workflows from intake to e-prescription",
      "Pharmacy and shipment API integrations with progress tracking",
      "A real-time event hub in Node.js, PostgreSQL, and Redis that replaced polling with live updates",
    ],
    problem: "Running several telehealth brands without rebuilding the platform for each one.",
    caseStudy: "bodygood-telehealth",
  },
  {
    slug: "mysmsf",
    name: "MySMSF",
    tagline: "FinTech SaaS for self-managed super fund accounting in Australia",
    category: "SaaS",
    stack: ["Ruby on Rails", "Angular", "Stripe", "Xero API"],
    role: "Full-stack developer",
    image: work.mysmsf,
    summary:
      "Full-stack development on MySMSF, an Australian FinTech platform for self-managed super fund accounting and investment services.",
    highlights: [
      "Payment integration across multiple payment methods",
      "Bank transfer capabilities and invoicing",
      "Xero and Stripe API integrations for financial operations",
      "Architecture work handling complex financial data and compliance requirements",
    ],
    problem: "Fund accounting that depends on reliable payments and accurate sync with the accounting system.",
  },
  {
    slug: "sous-chef",
    name: "Sous Chef",
    tagline: "Specialty food e-commerce across thousands of products",
    category: "Web",
    stack: ["Shopify Plus", "Stripe", "n8n", "Make.com", "OpenAI API"],
    role: "Senior full-stack developer, Shopify Plus",
    image: work.sousChef,
    summary:
      "Building and improving a large specialty food store spanning ingredients, cookware, tableware, gifts, and international cuisines.",
    highlights: [
      "Product catalogue and collection workflows for a large range",
      "Search, filtering, merchandising, and product discovery",
      "Payments, reviews, marketing, support, and recommendation integrations",
      "Gift registry, customer accounts, and trade (B2B) workflows",
    ],
    problem: "A very large catalogue that shoppers need to search and browse quickly.",
  },
  {
    slug: "teleport",
    name: "Teleport",
    tagline: "A 3D printing marketplace connecting designers with buyers worldwide",
    category: "Web",
    stack: ["Ruby on Rails", "PostgreSQL", "Craftcloud API", "Heroku"],
    role: "Solo full-stack developer",
    image: work.teleport,
    summary:
      "A decentralised 3D printing marketplace where designers sell printable designs and buyers order physical parts, built and run by a single developer.",
    highlights: [
      "Core platform built and maintained solo in Ruby on Rails",
      "Craftcloud API integration for on-demand manufacturing",
      "Secure file handling that protects designers' intellectual property",
      "All back-end work, integrations, and deployments on Heroku",
    ],
    problem: "Designers who want to sell printable designs without losing control of their files.",
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
