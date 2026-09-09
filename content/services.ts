import { images } from "@/lib/images";

export type ServiceFaq = { q: string; a: string };
export type ServiceStep = { title: string; body: string };

/** Glyph shown on the service card. Mapped to lucide icons in the components. */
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

/*
 * The twelve services. The card fields (title, icon, summary, bullets) drive the
 * home page and /services; everything else drives /services/[slug].
 * Slugs are referenced from content/case-studies.ts, so keep them stable.
 */
export const services = [
  {
    id: "ai-automations",
    slug: "ai-automations",
    title: "AI Workflow Automation",
    icon: "workflow" as ServiceIcon,
    summary:
      "AI-driven workflows trained on your business and wired into the tools you already use, so repetitive work runs itself.",
    bullets: [
      "LLM workflows that draft, classify, extract, and route work across your CRM and inbox",
      "Triggers and approvals that connect your helpdesk, ERP, and databases end to end",
      "Human-in-the-loop controls and audit logs, so nothing runs unsupervised",
    ],
    /* ---------------------------------------------------- detail page */
    eyebrow: "AI Workflow Automation",
    headline: "Put the repetitive half of your operation on autopilot.",
    intro:
      "We design AI workflows that do real work inside your existing systems: answering customers, qualifying leads, moving data between tools, and escalating to a person only when it matters. Every automation ships with guardrails, logs, and a handover your team can own.",
    image: images.stepOne,
    imageAlt: "A human hand and a robotic hand reaching toward each other",
    deliverables: [
      { title: "Workflow design", body: "Every step of the process mapped, with the decision points, exceptions, and handoffs an automation has to respect." },
      { title: "Document and inbox workflows", body: "Extraction, classification, and drafting for invoices, contracts, tickets, and email, with structured output your systems can act on." },
      { title: "Integration layer", body: "Connectors for your CRM, helpdesk, ERP, and databases, plus a bridge where a tool has no API." },
      { title: "Controls and observability", body: "Approval steps, confidence thresholds, audit logs, and dashboards so you can see every action and roll it back." },
    ],
    process: [
      { title: "Audit", body: "We map the workflow end to end, measure where time and money leak, and pick the automation with the highest return." },
      { title: "Prototype", body: "A working workflow on real data within two weeks, evaluated against your edge cases before it touches customers." },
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
      { q: "What happens when the workflow is unsure?", a: "It hands off. Every workflow has confidence thresholds and a human-in-the-loop path, and you decide where the line sits." },
      { q: "Can it work with our existing tools?", a: "Yes. We integrate with mainstream CRM, helpdesk, and ERP platforms through their APIs, and build a bridge where none exists." },
    ],
  },
  {
    id: "ai-agents",
    slug: "ai-agent-development",
    title: "AI Agent Development",
    icon: "bot" as ServiceIcon,
    summary:
      "Voice and chat agents that qualify leads, book appointments, and resolve tickets around the clock, built on your scripts and data.",
    bullets: [
      "Inbound and outbound agents connected to your calendar, CRM, and phone system",
      "Retrieval over your own documents, so answers are grounded and current",
      "Evaluation suites and escalation paths before an agent talks to a customer",
    ],
    eyebrow: "AI Agent Development",
    headline: "An agent that handles the conversation, and knows when not to.",
    intro:
      "We build AI agents that talk to customers and staff over voice, chat, and email, take real actions in your systems, and escalate cleanly when a person is needed. Each one is tested against your edge cases and shipped with the evaluations and monitoring to keep it honest.",
    image: images.stepTwo,
    imageAlt: "A robotic hand holding up a smartphone",
    deliverables: [
      { title: "Voice and chat agents", body: "Agents that book, qualify, answer, and route, with natural turn-taking and your tone of voice." },
      { title: "Knowledge and tools", body: "Retrieval over your documents and typed tool calls into your CRM, calendar, and back office." },
      { title: "Evaluation harness", body: "Scripted and adversarial test conversations run on every change, with pass rates you can see." },
      { title: "Monitoring and handoff", body: "Transcripts, sentiment, and outcome tracking, plus a warm handoff to a person when confidence drops." },
    ],
    process: [
      { title: "Script", body: "We capture the conversations that matter, the outcomes each should reach, and where a human must step in." },
      { title: "Build", body: "An agent on real data within two weeks, wired to the tools it needs and tested against your hardest cases." },
      { title: "Pilot", body: "A limited rollout by channel or segment, with every conversation reviewed and the agent tuned daily." },
      { title: "Scale", body: "Full traffic with dashboards, alerts, and a monthly review of what the agent should learn next." },
    ],
    outcomes: [
      { value: "3–6 wks", label: "From script to live agent" },
      { value: "< 2s", label: "Target response time" },
      { value: "24/7", label: "Coverage across every channel" },
    ],
    faqs: [
      { q: "Will customers know they are talking to an AI?", a: "Yes, if you want them to. We recommend disclosure, and the agent is designed to hand off to a person the moment someone asks for one." },
      { q: "Can the agent take actions, not just answer?", a: "Yes. It can book, update records, issue refunds within limits, and create tickets, each action gated by the permissions you set." },
      { q: "How do you stop it making things up?", a: "Answers are grounded in your documents, tool results are verified, and the agent is scored on a test suite before every release." },
    ],
  },
  {
    id: "custom-software",
    slug: "custom-software-development",
    title: "Custom Software Development",
    icon: "code" as ServiceIcon,
    summary:
      "Internal tools, portals, and line-of-business systems built around how your company actually works, not how a vendor thinks it should.",
    bullets: [
      "Discovery that turns a messy process into a clear spec before code is written",
      "Typed APIs, clean data models, and admin tooling your team can run",
      "Documentation and handover so the system is yours, not a dependency on us",
    ],
    eyebrow: "Custom Software Development",
    headline: "Software shaped to your process, built to outlast the people who commissioned it.",
    intro:
      "Off-the-shelf tools fit most of your workflow and fight the rest. We build the systems that fill the gap: operations dashboards, customer portals, scheduling and quoting tools, and integrations that make your existing software work as one.",
    image: images.stepThree,
    imageAlt: "A dark call-routing device with a red indicator light",
    deliverables: [
      { title: "Discovery and specification", body: "Interviews, process mapping, and a written spec with screens and data model, agreed before build." },
      { title: "Application build", body: "Web front ends, secure APIs, background jobs, reporting, and the admin surfaces your team needs." },
      { title: "Data and integrations", body: "A clean data model, migrations from spreadsheets or legacy tools, and connectors to the systems you keep." },
      { title: "Handover", body: "Documentation, training, and a support window, with the code and infrastructure in your accounts." },
    ],
    process: [
      { title: "Discover", body: "Two weeks with the people who do the work, ending in a spec, a roadmap, and a fixed quote." },
      { title: "Design", body: "Screens and data model reviewed with your team before development starts." },
      { title: "Build", body: "Weekly demos of working software, with your feedback folded into the next sprint." },
      { title: "Launch and support", body: "Data migration, training, and a support period, then optional ongoing improvements." },
    ],
    outcomes: [
      { value: "6–10 wks", label: "Spec to production, typical" },
      { value: "Weekly", label: "Demos of working software" },
      { value: "Yours", label: "Code, data, and IP from day one" },
    ],
    faqs: [
      { q: "How do you decide between building and buying?", a: "We tell you honestly. If a product covers 90% of what you need, we recommend it and build the missing 10% around it." },
      { q: "Can you replace our spreadsheets without losing history?", a: "Yes. We migrate existing data, validate it against the originals, and run both in parallel until you are confident." },
      { q: "Who maintains it afterwards?", a: "Your team, a partner, or us on a retainer. Everything is documented and in your accounts, so the choice stays yours." },
    ],
  },
  {
    id: "saas-engineering",
    slug: "saas-development",
    title: "SaaS MVP Development",
    icon: "rocket" as ServiceIcon,
    highlighted: true,
    summary:
      "From first MVP to enterprise platform: clean architecture, secure APIs, and cloud infrastructure that stays fast as you grow.",
    bullets: [
      "Multi-tenant web apps with roles, billing, and admin tooling built in",
      "Cloud-native infrastructure with CI/CD, monitoring, and cost controls from day one",
      "Documented REST and GraphQL APIs your partners can depend on",
    ],
    eyebrow: "SaaS MVP Development",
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
    title: "Web Application Development",
    icon: "globe" as ServiceIcon,
    summary:
      "Websites and web apps built to convert, load instantly, and rank. Figma to production without losing a pixel.",
    bullets: [
      "Pixel-accurate, fully responsive builds with motion that serves the message",
      "Core Web Vitals in the green, enforced on every release",
      "Technical SEO, structured data, and analytics wired in from launch",
    ],
    eyebrow: "Web Application Development",
    headline: "A web presence that earns its place in the sales process.",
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
  {
    id: "mobile-development",
    slug: "mobile-app-development",
    title: "Mobile App Development",
    icon: "smartphone" as ServiceIcon,
    summary:
      "iOS and Android apps that feel native, work offline, and ship through the stores without drama.",
    bullets: [
      "Native or cross-platform, chosen for your product rather than our preference",
      "Offline-first data, push notifications, and secure authentication built in",
      "App Store and Play Store submission, review, and release handled end to end",
    ],
    eyebrow: "Mobile App Development",
    headline: "An app your customers keep on their home screen.",
    intro:
      "We design and build mobile apps for customers and field teams: onboarding that converts, performance that feels native, and the offline, notification, and payment plumbing that makes an app useful every day. Store submission and release management are part of the job.",
    image: images.stepTwo,
    imageAlt: "A robotic hand holding up a smartphone",
    deliverables: [
      { title: "Product and UX", body: "Flows, wireframes, and high-fidelity screens for both platforms, tested with real users before build." },
      { title: "App build", body: "iOS and Android apps with secure auth, offline data, push notifications, payments, and analytics." },
      { title: "Backend and APIs", body: "The services the app talks to, built or extended, with versioned APIs and monitoring." },
      { title: "Release management", body: "Store listings, review submissions, staged rollouts, and crash monitoring after launch." },
    ],
    process: [
      { title: "Define", body: "The core loop, the platforms, and the launch scope agreed, with a fixed quote at the end." },
      { title: "Design", body: "Clickable prototype tested with users, then final screens for both platforms." },
      { title: "Build", body: "Weekly TestFlight and internal-track builds you can install and try." },
      { title: "Ship", body: "Store submission, phased rollout, and a support window covering the first releases." },
    ],
    outcomes: [
      { value: "10–14 wks", label: "Concept to store release, typical" },
      { value: "2", label: "Platforms from one codebase where it fits" },
      { value: "Weekly", label: "Installable builds to test" },
    ],
    faqs: [
      { q: "Native or cross-platform?", a: "It depends on the product. Cross-platform covers most apps well; we go native when performance, hardware access, or platform features demand it." },
      { q: "Do you handle the app stores?", a: "Yes. Listings, screenshots, review submissions, and the back-and-forth with Apple and Google are all included." },
      { q: "Can the app work without a connection?", a: "Yes. We design offline-first where it matters, with sync and conflict handling built in from the start." },
    ],
  },
  {
    id: "devops-cloud",
    slug: "devops-cloud",
    title: "DevOps & Cloud",
    icon: "cloud" as ServiceIcon,
    summary:
      "Cloud infrastructure, CI/CD, and observability that let a small team ship daily without waking up at night.",
    bullets: [
      "Infrastructure as code on AWS, GCP, or Azure, reviewed and reproducible",
      "Pipelines that test, build, and deploy on every merge with rollbacks in one click",
      "Monitoring, alerting, and cost controls so surprises show up on a dashboard, not an invoice",
    ],
    eyebrow: "DevOps & Cloud",
    headline: "Infrastructure that gets out of the way of shipping.",
    intro:
      "We set up and run the cloud foundation under your product: environments defined in code, pipelines that deploy safely on every merge, observability that catches problems before customers do, and cost controls that keep the bill predictable as you scale.",
    image: images.stepOne,
    imageAlt: "A human hand and a robotic hand reaching toward each other",
    deliverables: [
      { title: "Cloud architecture", body: "Accounts, networks, environments, and security baselines defined in code and reviewed against best practice." },
      { title: "CI/CD pipelines", body: "Automated tests, builds, previews, and deployments with staged rollouts and instant rollback." },
      { title: "Observability", body: "Logs, metrics, traces, uptime checks, and alert routing tuned so on-call only fires when it should." },
      { title: "Cost and security", body: "Right-sizing, budgets, and alerts, plus least-privilege access, secrets management, and dependency scanning." },
    ],
    process: [
      { title: "Assess", body: "A review of your current infrastructure, delivery process, and risks, with a prioritised plan." },
      { title: "Foundation", body: "Infrastructure as code, environments, and access set up or rebuilt to the plan." },
      { title: "Automate", body: "Pipelines, monitoring, and alerting in place, with your team deploying through them." },
      { title: "Operate", body: "Runbooks, handover, and optional ongoing management with monthly reviews." },
    ],
    outcomes: [
      { value: "2–4 wks", label: "To a reproducible foundation" },
      { value: "Daily", label: "Deploys without a change window" },
      { value: "−30%", label: "Typical cloud spend reduction" },
    ],
    faqs: [
      { q: "Which clouds do you work with?", a: "AWS, Google Cloud, and Azure, plus managed platforms like Vercel and Fly when they fit. We choose for your workload and team, not our preference." },
      { q: "Can you take over infrastructure someone else built?", a: "Yes. We audit it, document it, bring it under code, and improve it incrementally rather than forcing a rebuild." },
      { q: "Do you offer ongoing management?", a: "Yes, as a monthly retainer with defined response times, or a handover if your team prefers to run it." },
    ],
  },
  {
    id: "modernization",
    slug: "software-modernization",
    title: "Software Modernization",
    icon: "refresh" as ServiceIcon,
    summary:
      "Legacy systems moved to modern stacks and cloud infrastructure, incrementally, without stopping the business.",
    bullets: [
      "Assessment that separates what to rewrite, what to wrap, and what to retire",
      "Strangler-pattern migrations that ship value every sprint instead of a big-bang cutover",
      "Test coverage and documentation added as we go, so the new system stays maintainable",
    ],
    eyebrow: "Software Modernization",
    headline: "Replace the system everyone is afraid to touch, one safe step at a time.",
    intro:
      "Old software is expensive to change, hard to hire for, and risky to leave alone. We modernize it incrementally: understand it, put tests around it, move it piece by piece to a modern stack and cloud infrastructure, and keep the business running the whole way through.",
    image: images.stepThree,
    imageAlt: "A dark call-routing device with a red indicator light",
    deliverables: [
      { title: "Assessment", body: "Code, data, and infrastructure reviewed, with a risk map and a phased plan you can budget against." },
      { title: "Safety net", body: "Characterisation tests, monitoring, and data validation around the existing system before anything changes." },
      { title: "Incremental migration", body: "Features moved to the new stack behind the same interfaces, with both systems running until each piece is proven." },
      { title: "Decommission", body: "The old system retired module by module, with documentation and training for what replaces it." },
    ],
    process: [
      { title: "Assess", body: "Three to four weeks to understand the system and produce a phased plan with costs and risks." },
      { title: "Stabilise", body: "Tests, monitoring, and infrastructure as code around what exists, so changes are safe." },
      { title: "Migrate", body: "The highest-value, lowest-risk pieces move first, shipping improvements every sprint." },
      { title: "Retire", body: "Legacy components switched off as their replacements prove out, with the savings tracked." },
    ],
    outcomes: [
      { value: "0", label: "Big-bang cutovers" },
      { value: "Every sprint", label: "Working improvements shipped" },
      { value: "−40%", label: "Typical maintenance cost reduction" },
    ],
    faqs: [
      { q: "Do we have to rewrite everything?", a: "Almost never. We rewrite what blocks you, wrap what works, and retire what nobody uses. A full rewrite is the last option, not the first." },
      { q: "Will there be downtime?", a: "Migrations run alongside the existing system, and each cutover is small and reversible. Planned downtime is the exception." },
      { q: "What if the original developers are gone?", a: "That is common. We recover understanding from the code, the data, and the people who use it, and document it as we go." },
    ],
  },
  {
    id: "ai-ml",
    slug: "ai-machine-learning",
    title: "AI & Machine Learning",
    icon: "brain" as ServiceIcon,
    summary:
      "Models and AI features built on your data: forecasting, recommendations, search, and vision that move a number you care about.",
    bullets: [
      "Fine-tuned and retrieval-augmented LLM features with evaluation built in",
      "Forecasting, scoring, and recommendation models deployed as production services",
      "Data pipelines, feature stores, and monitoring so models stay accurate after launch",
    ],
    eyebrow: "AI & Machine Learning",
    headline: "AI features grounded in your data, measured against your metrics.",
    intro:
      "We build machine learning and AI capabilities into your product and operations: demand forecasting, lead scoring, recommendations, semantic search, document understanding, and computer vision. Every project starts with the metric it should move and ends with a monitored model in production.",
    image: images.stepOne,
    imageAlt: "A human hand and a robotic hand reaching toward each other",
    deliverables: [
      { title: "Data foundation", body: "Pipelines, cleaning, labelling, and feature engineering so models train on data you can trust." },
      { title: "Model development", body: "Fine-tuning, retrieval, classical ML, or vision models chosen by evaluation, not fashion." },
      { title: "Production deployment", body: "Models served as versioned APIs with latency budgets, batch jobs, and fallbacks." },
      { title: "Evaluation and monitoring", body: "Offline test suites, online metrics, drift detection, and a retraining loop." },
    ],
    process: [
      { title: "Frame", body: "The business metric, the data available, and a baseline agreed before modelling starts." },
      { title: "Experiment", body: "Rapid iterations on real data with a shared evaluation dashboard, ending in a go or no-go." },
      { title: "Productionise", body: "The winning approach hardened, deployed, and integrated into your product or workflow." },
      { title: "Monitor", body: "Live metrics, drift alerts, and scheduled retraining, handed over with documentation." },
    ],
    outcomes: [
      { value: "4–8 wks", label: "Framing to a production model" },
      { value: "1", label: "Business metric every project is scored on" },
      { value: "Ongoing", label: "Monitoring and retraining after launch" },
    ],
    faqs: [
      { q: "Do we have enough data?", a: "Often more than you think. We assess it in the first week and tell you plainly whether a model, a rules engine, or an off-the-shelf API is the right call." },
      { q: "Where does our data go?", a: "It stays in your accounts. We can train and serve entirely within your cloud, and we never use your data to train anything for anyone else." },
      { q: "How do you keep the model accurate over time?", a: "Drift monitoring, scheduled evaluation on fresh data, and a retraining pipeline are part of every deployment." },
    ],
  },
  {
    id: "react-native",
    slug: "react-native-development",
    title: "React Native App Development",
    icon: "atom" as ServiceIcon,
    summary:
      "One codebase, two native apps. React Native builds that share logic with your web product and ship to both stores faster.",
    bullets: [
      "Shared TypeScript, design system, and API layer across web, iOS, and Android",
      "Native modules where the platform demands it, without forking the codebase",
      "Over-the-air updates for fixes that should not wait for store review",
    ],
    eyebrow: "React Native App Development",
    headline: "Native apps on both platforms, from a codebase your web team already understands.",
    intro:
      "React Native lets one team ship iOS and Android apps that share code, components, and business logic with your web product. We build them with native performance in mind, drop to platform code where it matters, and set up over-the-air updates so small fixes reach users in minutes.",
    image: images.stepTwo,
    imageAlt: "A robotic hand holding up a smartphone",
    deliverables: [
      { title: "App architecture", body: "Navigation, state, offline data, and a shared component library set up for long-term maintainability." },
      { title: "Feature build", body: "Screens, native integrations, push, payments, and analytics, delivered as weekly installable builds." },
      { title: "Native modules", body: "Camera, Bluetooth, background tasks, and other platform features bridged where the ecosystem falls short." },
      { title: "Release pipeline", body: "Automated builds, store submission, over-the-air updates, and crash reporting." },
    ],
    process: [
      { title: "Scope", body: "Features, platforms, and shared code with your web product mapped, with a fixed quote." },
      { title: "Foundation", body: "Architecture, design system, and CI in place, with a first build on your phone in week two." },
      { title: "Build", body: "Weekly builds through TestFlight and the Play internal track, tested on real devices." },
      { title: "Launch", body: "Store submissions, phased rollout, over-the-air updates, and a support window." },
    ],
    outcomes: [
      { value: "1", label: "Codebase for iOS and Android" },
      { value: "8–12 wks", label: "Scope to store release, typical" },
      { value: "Minutes", label: "To ship a fix over the air" },
    ],
    faqs: [
      { q: "Does React Native feel native?", a: "Yes, when built well. We use native navigation and components, keep the JavaScript thread light, and profile on real low-end devices." },
      { q: "Can it share code with our web app?", a: "Business logic, API clients, validation, and often design tokens can be shared. We set up the monorepo so the sharing is real, not aspirational." },
      { q: "What about Expo?", a: "We use Expo where it speeds delivery and eject to bare workflows when a project needs more control. Either way you own the code." },
    ],
  },
  {
    id: "integrations",
    slug: "api-crm-integrations",
    title: "API & CRM Integrations",
    icon: "plug" as ServiceIcon,
    summary:
      "Your CRM, billing, support, and back-office tools connected so data is entered once and correct everywhere.",
    bullets: [
      "Two-way syncs with HubSpot, Salesforce, Pipedrive, and the platforms you already pay for",
      "Custom APIs and webhooks for the tools that do not talk to each other",
      "Error handling, retries, and monitoring so a failed sync never goes unnoticed",
    ],
    eyebrow: "API & CRM Integrations",
    headline: "Systems that talk to each other, so your team does not have to copy and paste.",
    intro:
      "Most companies run on a dozen tools that almost connect. We build the integrations that close the gap: two-way CRM syncs, billing and support hooks, partner APIs, and the custom middleware that keeps every record consistent without manual re-entry.",
    image: images.stepOne,
    imageAlt: "A human hand and a robotic hand reaching toward each other",
    deliverables: [
      { title: "Integration map", body: "Every system, field, and direction of flow documented, with the source of truth decided for each record." },
      { title: "Connectors and syncs", body: "Two-way syncs and event-driven updates built on official APIs, with rate limiting and deduplication handled." },
      { title: "Custom APIs", body: "Documented REST or GraphQL APIs and webhooks for partners, portals, and tools with no native integration." },
      { title: "Reliability", body: "Retries, dead-letter queues, alerting, and a dashboard showing every sync and its status." },
    ],
    process: [
      { title: "Map", body: "Systems, fields, and rules captured with your team, ending in a spec and a fixed quote." },
      { title: "Build", body: "Connectors built against sandbox accounts and tested on your real data shapes." },
      { title: "Backfill", body: "Historical records reconciled and synced, with validation reports before go-live." },
      { title: "Monitor", body: "Live syncs with alerts and a status dashboard, plus a support window after launch." },
    ],
    outcomes: [
      { value: "2–5 wks", label: "Map to live integration, typical" },
      { value: "0", label: "Manual re-entry between systems" },
      { value: "100%", label: "Of syncs logged and retried" },
    ],
    faqs: [
      { q: "Which platforms do you integrate with?", a: "HubSpot, Salesforce, Pipedrive, Zoho, Stripe, QuickBooks, Xero, Zendesk, Intercom, Slack, and most tools with an API. Where there is no API, we build a bridge." },
      { q: "What happens when a sync fails?", a: "It retries automatically, and if it still fails it lands in a queue with an alert so nothing is silently lost." },
      { q: "Can you replace our Zapier setup?", a: "Yes, when it has outgrown no-code. We rebuild the critical flows as monitored code and leave the simple ones where they are." },
    ],
  },
  {
    id: "ui-ux-design",
    slug: "ui-ux-design",
    title: "UI/UX Design",
    icon: "pen" as ServiceIcon,
    summary:
      "Research, flows, and interfaces that make complex products feel obvious, designed by people who also build them.",
    bullets: [
      "User research and journey mapping that decide what to build before anything is drawn",
      "High-fidelity Figma designs, prototypes, and a component library ready for engineering",
      "Usability testing and iteration tied to activation, conversion, and retention",
    ],
    eyebrow: "UI/UX Design",
    headline: "Design that makes the product feel simpler than it is.",
    intro:
      "We design digital products from research to pixel-perfect interfaces: understanding your users, mapping their journeys, and crafting flows and screens that convert and retain. Because our designers work alongside engineers, what is approved in Figma is what ships.",
    image: images.stepThree,
    imageAlt: "A dark call-routing device with a red indicator light",
    deliverables: [
      { title: "Research and strategy", body: "Interviews, analytics review, and journey maps that reveal where users struggle and what to fix first." },
      { title: "UX and flows", body: "Information architecture, wireframes, and clickable prototypes tested with real users." },
      { title: "UI and design system", body: "High-fidelity screens, motion, and a component library with tokens engineers can implement directly." },
      { title: "Testing and iteration", body: "Usability sessions and analytics-driven refinements after launch, measured against your metrics." },
    ],
    process: [
      { title: "Research", body: "Users, goals, and constraints understood, with a clear problem statement and success metrics." },
      { title: "Explore", body: "Flows and wireframes reviewed weekly, with the strongest direction prototyped and tested." },
      { title: "Refine", body: "High-fidelity design and a component library, annotated and handed to engineering." },
      { title: "Validate", body: "Usability testing before and after launch, with a backlog of improvements ranked by impact." },
    ],
    outcomes: [
      { value: "3–6 wks", label: "Research to developer-ready design" },
      { value: "1:1", label: "Design to build fidelity" },
      { value: "Tested", label: "With real users before engineering starts" },
    ],
    faqs: [
      { q: "Can you work with our existing brand?", a: "Yes. We extend your brand into product UI with a design system, or evolve it if the product needs more than the brand currently offers." },
      { q: "Do you hand over Figma files?", a: "Yes. Files, components, tokens, and prototypes are yours, organised so your team or ours can build from them." },
      { q: "Do you also build what you design?", a: "We can. Design and engineering sit on the same team, which is why our designs ship without compromise." },
    ],
  },
] as const;

export type Service = (typeof services)[number];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
