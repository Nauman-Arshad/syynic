import { images } from "@/lib/images";

export type ServiceFaq = { q: string; a: string };
export type ServiceStep = { title: string; body: string };

/*
 * The three services. The card fields (title, icon, summary, bullets) drive the
 * home page; everything else drives /services/[slug].
 */
export const services = [
  {
    id: "ai-automations",
    slug: "ai-automations",
    title: "Custom AI Automations",
    icon: "bot" as const,
    summary:
      "AI agents, voice assistants, and internal workflows trained on your business and wired into the tools you already use.",
    bullets: [
      "Voice & chat agents that qualify leads, book appointments, and resolve tickets 24/7",
      "LLM workflows that draft, classify, extract, and route work across your CRM and inbox",
      "Human-in-the-loop controls and audit logs, so nothing runs unsupervised",
    ],
    /* ---------------------------------------------------- detail page */
    eyebrow: "AI Automations & Agents",
    headline: "Put the repetitive half of your operation on autopilot.",
    intro:
      "We design AI agents and workflows that do real work inside your existing systems: answering customers, qualifying leads, moving data between tools, and escalating to a person only when it matters. Every automation ships with guardrails, logs, and a handover your team can own.",
    image: images.stepOne,
    imageAlt: "A human hand and a robotic hand reaching toward each other",
    deliverables: [
      { title: "Voice and chat agents", body: "Inbound and outbound agents that book, qualify, answer, and route, built on your scripts and connected to your calendar, CRM, and phone system." },
      { title: "Document and inbox workflows", body: "Extraction, classification, and drafting for invoices, contracts, tickets, and email, with structured output your systems can act on." },
      { title: "Integration layer", body: "Connectors for your CRM, helpdesk, ERP, and databases, plus a bridge where a tool has no API." },
      { title: "Controls and observability", body: "Approval steps, confidence thresholds, audit logs, and dashboards so you can see every action and roll it back." },
    ],
    process: [
      { title: "Audit", body: "We map the workflow end to end, measure where time and money leak, and pick the automation with the highest return." },
      { title: "Prototype", body: "A working agent on real data within two weeks, evaluated against your edge cases before it touches customers." },
      { title: "Integrate", body: "Wired into production systems with staged rollout, human review, and fallbacks for every failure mode." },
      { title: "Tune", body: "Thirty days of monitoring and retraining on live traffic, then a handover with docs and dashboards." },
    ],
    outcomes: [
      { value: "2–6 wks", label: "Typical time to live" },
      { value: "24/7", label: "Coverage without headcount" },
      { value: "100%", label: "Of actions logged and auditable" },
    ],
    faqs: [
      { q: "Which AI models do you use?", a: "Whichever fits the task and your data policy. We build model-agnostic, so you can move between frontier APIs and self-hosted models without rewriting the workflow." },
      { q: "What happens when the agent is unsure?", a: "It hands off. Every workflow has confidence thresholds and a human-in-the-loop path, and you decide where the line sits." },
      { q: "Can it work with our phone system and CRM?", a: "Yes. We integrate with mainstream telephony, CRM, and helpdesk platforms through their APIs, and build a bridge where none exists." },
    ],
  },
  {
    id: "saas-engineering",
    slug: "saas-development",
    title: "SaaS Software Engineering",
    icon: "code" as const,
    highlighted: true,
    summary:
      "From first MVP to enterprise platform: clean architecture, secure APIs, and cloud infrastructure that stays fast as you grow.",
    bullets: [
      "Multi-tenant web apps with roles, billing, and admin tooling built in",
      "Cloud-native infrastructure with CI/CD, monitoring, and cost controls from day one",
      "Documented REST and GraphQL APIs your partners can depend on",
    ],
    eyebrow: "SaaS Development",
    headline: "Ship a product your customers pay for, on architecture that lasts.",
    intro:
      "A dedicated senior team takes your product from idea or prototype to paying users, then keeps shipping. Authentication, billing, multi-tenant data, admin tooling, and cloud infrastructure are built in from the first sprint, so growth never forces a rebuild.",
    image: images.stepTwo,
    imageAlt: "A robotic hand holding up a smartphone",
    deliverables: [
      { title: "Product and architecture", body: "Discovery, user flows, data model, and a system design reviewed before the first line of code." },
      { title: "Application build", body: "Web and mobile front ends, secure APIs, background jobs, and the admin surfaces your team needs to run the business." },
      { title: "Platform essentials", body: "Auth, roles, billing, multi-tenancy, audit trails, and AI features designed in rather than bolted on." },
      { title: "Infrastructure and delivery", body: "Cloud environments, CI/CD, monitoring, backups, and cost controls, documented and handed over." },
    ],
    process: [
      { title: "Discovery", body: "Two weeks to align on users, scope, and success metrics, ending in a roadmap and a firm quote." },
      { title: "Architecture", body: "Data model, service boundaries, and infrastructure decided and reviewed before development starts." },
      { title: "Weekly builds", body: "A clickable increment every week, demoed live, with your feedback folded into the next sprint." },
      { title: "Launch and grow", body: "Load tests, security review, and launch support, then ongoing sprints as the product finds its market." },
    ],
    outcomes: [
      { value: "8–12 wks", label: "Idea to paying users, typical" },
      { value: "Weekly", label: "Shippable builds you can demo" },
      { value: "Yours", label: "Code, infra, and IP from day one" },
    ],
    faqs: [
      { q: "We already have code. Do we have to start over?", a: "Rarely. We audit what exists and build on it, and only recommend a rebuild when it genuinely saves time and money." },
      { q: "Which stack do you use?", a: "Modern TypeScript on the front end, typed APIs, managed Postgres, and cloud-native infrastructure. We choose for longevity and hiring, not trends." },
      { q: "How do you handle security and compliance?", a: "Least-privilege access, encryption in transit and at rest, dependency scanning, and audit logging as standard, with SOC 2 and HIPAA support where required." },
    ],
  },
  {
    id: "web-development",
    slug: "web-development",
    title: "Web Design & Development",
    icon: "globe" as const,
    summary:
      "Websites and web apps built to convert, load instantly, and rank. Figma to production without losing a pixel.",
    bullets: [
      "Pixel-accurate, fully responsive builds with motion that serves the message",
      "Core Web Vitals in the green, enforced on every release",
      "Technical SEO, structured data, and analytics wired in from launch",
    ],
    eyebrow: "Web Design & Development",
    headline: "A website that earns its place in the sales process.",
    intro:
      "We design and build marketing sites and web apps that load in under a second, rank for the searches that matter, and turn visitors into booked calls. Design and engineering sit on the same team, so what gets approved in Figma is what ships.",
    image: images.stepThree,
    imageAlt: "A dark call-routing device with a red indicator light",
    deliverables: [
      { title: "Strategy and design", body: "Positioning, page structure, and high-fidelity design built around one conversion path." },
      { title: "Build", body: "Next.js front ends with responsive layouts, purposeful motion, and a content model your team can edit." },
      { title: "Performance and SEO", body: "Core Web Vitals enforced in CI, structured data, sitemaps, and analytics wired in from launch." },
      { title: "Growth", body: "Landing pages, A/B tests, and ongoing iteration tied to the numbers that matter to you." },
    ],
    process: [
      { title: "Discover", body: "Audience, offer, and competitors mapped into a page plan and a conversion goal." },
      { title: "Design", body: "Wireframes, then high-fidelity screens reviewed with you before build." },
      { title: "Build", body: "Pixel-accurate implementation with performance budgets checked on every commit." },
      { title: "Launch and optimise", body: "Redirects, tracking, and monitoring at launch, followed by monthly improvements." },
    ],
    outcomes: [
      { value: "3–6 wks", label: "Design approval to launch" },
      { value: "< 1s", label: "Target load time on mobile" },
      { value: "95+", label: "Performance score we build to" },
    ],
    faqs: [
      { q: "Can our team edit the site afterwards?", a: "Yes. Copy and images live in a content layer, and we hand over documentation and a walkthrough." },
      { q: "Do you migrate our existing content and URLs?", a: "We map every existing URL to its new home, set redirects, and monitor search rankings through the switch." },
      { q: "Do you do e-commerce?", a: "Yes, for storefronts and headless builds on mainstream commerce platforms, with the same performance and SEO standards." },
    ],
  },
] as const;

export type Service = (typeof services)[number];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
