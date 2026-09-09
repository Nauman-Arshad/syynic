/*
 * Careers page. Roles are placeholders; replace with live openings (or leave
 * the list empty to show only the open-application card) before launch.
 */

export type Role = {
  slug: string;
  title: string;
  team: string;
  location: string;
  type: string;
  summary: string;
  lookingFor: readonly string[];
};

export const careersIntro = {
  eyebrow: "Careers",
  headline: "Build real systems for real businesses, with people who still ship.",
  intro:
    "We are a small senior team that designs and builds AI automation, SaaS, and web products for clients who measure results. No layers of management, no bench time, and no project you cannot be proud of.",
} as const;

export const perks = [
  { title: "Senior by default", body: "Everyone on the team has shipped production systems. You will review and be reviewed by people who still write code and design screens." },
  { title: "Remote, with overlap", body: "Work from wherever you do your best work. We keep four hours of shared overlap for pairing, reviews, and client calls." },
  { title: "Small engagements, full context", body: "Three to five people per project. You see the whole system, talk to the client, and own outcomes rather than tickets." },
  { title: "Time to do it properly", body: "Discovery before build, tests and docs as part of the work, and a fixed scope we defend so you are not shipping on hope." },
  { title: "Tools and learning covered", body: "The hardware, licences, and models you need, plus a yearly budget for courses, books, and conferences." },
  { title: "Honest, direct feedback", body: "We say what is working and what is not, in the room and in writing. It is the same standard we hold with clients." },
] as const;

export const roles: readonly Role[] = [
  {
    slug: "senior-ai-engineer",
    title: "Senior AI Engineer",
    team: "AI Automation & Agents",
    location: "Remote (UK/EU overlap)",
    type: "Full-time",
    summary:
      "Design and ship LLM workflows and voice or chat agents that act inside client systems, with the evaluations and guardrails that keep them safe.",
    lookingFor: [
      "Production experience with LLM APIs, retrieval, and tool calling",
      "Comfortable building evaluation suites and monitoring, not just prompts",
      "Strong TypeScript or Python, and the judgement to keep a human in the loop where it matters",
    ],
  },
  {
    slug: "senior-full-stack-engineer",
    title: "Senior Full-Stack Engineer",
    team: "SaaS & Web",
    location: "Remote (UK/EU overlap)",
    type: "Full-time",
    summary:
      "Take SaaS products from discovery to paying users: typed APIs, multi-tenant data, billing, and front ends that match the design pixel for pixel.",
    lookingFor: [
      "Deep experience with TypeScript, React or Next.js, and a relational database",
      "Has owned auth, billing, and infrastructure on a shipped product",
      "Writes clear docs and reviews others' work generously",
    ],
  },
  {
    slug: "product-designer",
    title: "Product Designer",
    team: "UI/UX Design",
    location: "Remote (UK/EU overlap)",
    type: "Full-time or contract",
    summary:
      "Run research, flows, and high-fidelity UI for client products, working directly with the engineers who build what you design.",
    lookingFor: [
      "A portfolio of shipped product work, not only concepts",
      "Fluent in Figma, design systems, and handover that engineers can build from",
      "Comfortable running user interviews and usability sessions",
    ],
  },
];

export const hiringProcess = [
  { title: "Introduce yourself", body: "Send a short note and something you built: a repo, a case study, a design file. That matters more than a CV." },
  { title: "Conversation", body: "Forty-five minutes with a lead about what you have shipped, how you work, and what you want next." },
  { title: "Paid working session", body: "A half-day, paid exercise on a realistic problem, reviewed together. No unpaid take-home tests." },
  { title: "Offer", body: "A clear offer with rate or salary, hours, and start date, usually within two weeks of the first conversation." },
] as const;

export const openApplication = {
  heading: "No role that fits? Write to us anyway.",
  body: "We hire slowly and we are always looking. If you are a senior engineer or designer who likes shipping real systems for real businesses, send a note with something you built.",
  button: "Introduce yourself",
} as const;
