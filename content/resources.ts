/*
 * Resources: blog posts, downloadable guides, and the free AI Workflow Audit.
 * Posts and guides are placeholders written in the site's voice; replace or
 * extend them before launch. Dates are ISO strings so they sort and format
 * predictably.
 */

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // YYYY-MM-DD
  readTime: string;
  body: readonly string[];
};

export type Guide = {
  slug: string;
  title: string;
  description: string;
  format: string;
  pages: string;
  chapters: readonly string[];
  audience: string;
};

/* ------------------------------------------------------------------ blog */

export const blogIntro = {
  eyebrow: "Blog",
  headline: "Notes from the build: what works in AI automation, SaaS, and web.",
  intro:
    "Short, practical posts from the team. What we have seen go right and wrong on real engagements, written for the people who have to make the call.",
} as const;

export const posts: readonly Post[] = [
  {
    slug: "first-workflow-to-automate",
    title: "How to pick the first workflow to automate",
    excerpt:
      "Most teams start with the most annoying task. The better first pick is the one that is frequent, rule-heavy, and easy to measure.",
    category: "AI Automation",
    date: "2026-08-18",
    readTime: "5 min read",
    body: [
      "The first automation sets the tone for everything after it. Pick well and you get a quick, visible win that earns budget for the next one. Pick badly and the project stalls in edge cases while the team quietly goes back to doing it by hand.",
      "We score candidate workflows on three things. Frequency: does it happen dozens of times a day, or twice a month? Structure: are the inputs and decisions consistent enough to write down, or does every case need judgement? Measurability: can you put a number on the time or money it costs today, so you can show the difference afterwards?",
      "Workflows that score high on all three are rarely the most painful ones. They are the boring, repetitive tasks that nobody complains about because they have always been there: order status replies, invoice data entry, lead enrichment, appointment reminders. That is exactly why they are the right place to start.",
      "Leave the messy, high-judgement work for later. Once the first automation is live and the team trusts the guardrails, you will have the data and the confidence to tackle the harder cases, and a much clearer idea of where a human needs to stay in the loop.",
      "If you want a second opinion on your own list, the free AI Workflow Audit does exactly this scoring with you in thirty minutes.",
    ],
  },
  {
    slug: "what-an-ai-agent-should-never-do-alone",
    title: "What an AI agent should never do without a human",
    excerpt:
      "Agents are good at conversation and bad at consequences. Here is where we always keep a person in the loop, and how we build the handoff.",
    category: "AI Agents",
    date: "2026-07-29",
    readTime: "6 min read",
    body: [
      "An AI agent that can book, refund, and update records is useful precisely because it acts. That is also why the question of what it may do on its own deserves more thought than it usually gets.",
      "Our rule is simple: the agent can take any action that is cheap to reverse. Booking a slot, sending a confirmation, updating a contact field, creating a ticket. Anything expensive or impossible to reverse, such as issuing a refund above a threshold, cancelling a contract, or changing payment details, goes to a person with the context attached.",
      "The handoff matters as much as the rule. A good handoff carries the full conversation, the agent's proposed action, and its confidence, so the human can approve in seconds rather than start over. A bad handoff is a transcript dumped into a queue.",
      "We also log every action, whether the agent took it or a person approved it. That log is what lets you widen the agent's permissions later with evidence, instead of hoping.",
      "Confidence thresholds, approval steps, and audit logs are not extras. They are what makes an agent safe enough to put in front of customers, and they are built into every agent we ship.",
    ],
  },
  {
    slug: "mvp-scope-launch-in-eight-weeks",
    title: "MVP scope: what to cut so you can launch in eight weeks",
    excerpt:
      "Every founder wants to ship fast. The ones who actually do it are ruthless about what the first version is for.",
    category: "SaaS",
    date: "2026-07-08",
    readTime: "5 min read",
    body: [
      "An MVP is not a small version of the whole product. It is the smallest thing that lets a real customer pay you and tells you whether they will keep paying. Most scope creep comes from forgetting that second half.",
      "We start every SaaS engagement by writing down the one job the product must do for its first ten customers. Then we cut everything that does not serve that job: settings pages, secondary roles, integrations nobody has asked for, and the admin dashboard the founder wants to look at.",
      "What we do not cut is the foundation. Authentication, billing, multi-tenant data, and deployment pipelines are cheap to build in from the first sprint and painful to retrofit. A fast launch on a foundation that has to be rebuilt in six months is not a fast launch.",
      "Eight weeks is achievable for most B2B products when discovery is done properly and the scope is held. The discipline is saying no to good ideas until there are customers to test them on.",
    ],
  },
  {
    slug: "why-your-crm-integration-keeps-breaking",
    title: "Why your CRM integration keeps breaking, and how to fix it for good",
    excerpt:
      "Silent failures, duplicate records, fields overwritten overnight. Most integration pain comes from three design mistakes.",
    category: "Integrations",
    date: "2026-06-16",
    readTime: "4 min read",
    body: [
      "Integrations rarely fail loudly. They fail by skipping a record, writing a stale value, or creating a duplicate that someone notices three weeks later. By then nobody trusts the data on either side.",
      "The first mistake is having no source of truth. If two systems can both edit the same field, they will eventually disagree, and the sync will pick a winner at random. Decide which system owns each field and make the integration enforce it.",
      "The second is treating failures as exceptions. APIs rate-limit, time out, and return errors on a normal day. A reliable integration retries with backoff, parks what it cannot process in a queue, and alerts a person, rather than dropping the record and moving on.",
      "The third is invisibility. If you cannot see every sync, its status, and what it changed, you cannot debug it. A simple dashboard of runs and failures turns a mystery into a ticket.",
      "Fix those three and most integrations stop being a maintenance burden. It is also why we build every connector with retries, a dead-letter queue, and a status page from day one.",
    ],
  },
];

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);

/* ---------------------------------------------------------------- guides */

export const guidesIntro = {
  eyebrow: "Guides",
  headline: "Longer reads for the decisions that are hard to undo.",
  intro:
    "Playbooks and checklists distilled from our engagements. Each one is written to be used, not just read: score your options, tick the boxes, and know what to ask a vendor.",
} as const;

export const guides: readonly Guide[] = [
  {
    slug: "ai-workflow-automation-playbook",
    title: "The AI Workflow Automation Playbook",
    description:
      "How to find, score, and ship your first automations without creating a system nobody trusts. Includes the scoring sheet we use on audits.",
    format: "PDF playbook",
    pages: "28 pages",
    chapters: [
      "Where automation pays back first, and where it does not",
      "Scoring workflows on frequency, structure, and measurability",
      "Designing guardrails: thresholds, approvals, and audit logs",
      "Prototyping on real data in two weeks",
      "Rolling out without breaking the team's trust",
      "Measuring the return and picking the next workflow",
    ],
    audience: "Operations leads and founders planning their first AI automation",
  },
  {
    slug: "saas-mvp-launch-checklist",
    title: "SaaS MVP Launch Checklist",
    description:
      "Everything a first release needs before it can take a paying customer, from data model to billing to the first support process.",
    format: "PDF checklist",
    pages: "12 pages",
    chapters: [
      "Scope: the one job the MVP must do",
      "Foundation: auth, roles, billing, and multi-tenant data",
      "Infrastructure: environments, CI/CD, monitoring, and backups",
      "Security basics that cost nothing to build in early",
      "Launch day: tracking, support, and the first ten customers",
    ],
    audience: "Founders and product leads preparing a first release",
  },
  {
    slug: "integration-reliability-handbook",
    title: "The Integration Reliability Handbook",
    description:
      "Patterns for CRM, billing, and API integrations that keep working: sources of truth, retries, queues, and the dashboard that makes failures visible.",
    format: "PDF handbook",
    pages: "20 pages",
    chapters: [
      "Deciding the source of truth for every field",
      "Two-way sync without duplicates or overwrites",
      "Retries, backoff, and dead-letter queues",
      "Backfilling history safely",
      "Monitoring and alerting that people actually read",
      "When to move off no-code tools",
    ],
    audience: "Technical leads and RevOps teams who own the integrations",
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);

/* --------------------------------------------------------- workflow audit */

export const audit = {
  eyebrow: "Free AI Workflow Audit",
  headline: "Find the three workflows worth automating first.",
  intro:
    "A thirty-minute working session with a senior engineer. We map where your team's time goes, score the candidates, and leave you with a ranked shortlist, an estimate for each, and an honest view of what should stay manual. No pitch deck, no obligation.",
  stats: [
    { value: "30 min", label: "One working session" },
    { value: "3", label: "Ranked workflows to automate first" },
    { value: "£0", label: "Cost, and no obligation" },
  ],
  deliverables: [
    {
      title: "Workflow map",
      body: "A clear picture of the repetitive work across your team, where it lives, and roughly what it costs each month.",
    },
    {
      title: "Scored shortlist",
      body: "Every candidate scored on frequency, structure, and measurability, so the ranking is defensible rather than a hunch.",
    },
    {
      title: "Estimates and timelines",
      body: "For the top three: what it would take to automate, how long it would run, and what it should return.",
    },
    {
      title: "What to leave alone",
      body: "The workflows that need judgement, better data, or a process fix before automation would help. We say so plainly.",
    },
  ],
  steps: [
    {
      title: "Book a slot",
      body: "Pick a time that suits you. We send a short form so the session starts with the right context.",
    },
    {
      title: "Work through it together",
      body: "Thirty minutes on a call with a senior engineer, walking the workflows and scoring them live.",
    },
    {
      title: "Get the write-up",
      body: "Within two working days you receive the map, the ranked shortlist, and estimates, whether or not you work with us.",
    },
  ],
  goodFit: [
    "Teams of five or more doing repetitive work in email, spreadsheets, or a CRM",
    "Operators who suspect automation would help but do not know where to start",
    "Founders who want a second opinion on a plan they already have",
  ],
  faqs: [
    {
      q: "Is it really free?",
      a: "Yes. The audit is how we start most conversations, and the write-up is yours whether or not you go on to work with us.",
    },
    {
      q: "Who runs the session?",
      a: "A senior engineer who has shipped the kind of automations we would be recommending, not a salesperson.",
    },
    {
      q: "What do you need from us beforehand?",
      a: "A short form about your team and tools, and one person on the call who knows how the work actually gets done.",
    },
  ],
} as const;

/* ------------------------------------------------------------- resources */

export const resourcesIntro = {
  eyebrow: "Resources",
  headline: "Learn how we think before you decide how to work with us.",
  intro:
    "Practical writing, longer guides, and a free working session. Everything here comes from real engagements and is written for the people making the decision.",
} as const;
