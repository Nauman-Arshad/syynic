import { faces } from "@/lib/images";

/*
 * Team roster. Names are placeholders in the same style as the testimonials;
 * replace names, bios, and photos with real people before launch.
 */
export const teamIntro = {
  eyebrow: "Team",
  headline: "Senior people who stay accountable for what they ship.",
  intro:
    "No account managers, no junior bench. The people you meet on the first call design the system, write the code, and stay in the room after launch.",
} as const;

export const team = [
  {
    name: "[Full Name]",
    role: "Founder & Principal Engineer",
    bio: "Sets the architecture on every engagement and still writes production code. Fifteen years across fintech, logistics, and developer tools.",
    focus: ["Architecture", "AI systems", "Cloud"],
    face: faces.e,
  },
  {
    name: "[Full Name]",
    role: "Head of Design",
    bio: "Leads product and brand design from discovery to handover. Believes motion should carry meaning and that every page has one job.",
    focus: ["Product design", "Brand", "Conversion"],
    face: faces.f,
  },
  {
    name: "[Full Name]",
    role: "Lead AI Engineer",
    bio: "Builds the agents, evaluation suites, and guardrails. Previously shipped LLM features to a few million users at a support-software company.",
    focus: ["LLM workflows", "Voice agents", "Evaluation"],
    face: faces.g,
  },
  {
    name: "[Full Name]",
    role: "Senior Full-Stack Engineer",
    bio: "Turns designs into fast, accessible front ends and the typed APIs behind them. Owns performance budgets on every web build.",
    focus: ["Next.js", "APIs", "Performance"],
    face: faces.h,
  },
  {
    name: "[Full Name]",
    role: "Product Lead",
    bio: "Runs discovery, scoping, and the weekly demo cadence. Keeps every sprint pointed at the number the client cares about.",
    focus: ["Discovery", "Roadmaps", "Delivery"],
    face: faces.i,
  },
  {
    name: "[Full Name]",
    role: "Platform & Security Engineer",
    bio: "Cloud infrastructure, CI/CD, and compliance. Makes sure what we ship is observable, recoverable, and audit-ready from day one.",
    focus: ["Infrastructure", "SOC 2 & HIPAA", "Observability"],
    face: faces.j,
  },
] as const;

export const teamValues = [
  { title: "Small by design", body: "Three to five people per engagement. Enough to move fast, few enough that everyone knows the whole system." },
  { title: "Builders, not managers", body: "Everyone on the team ships. Leads review code and designs because they still write them." },
  { title: "Honest in the room", body: "We say when an idea will not work, when scope should shrink, and when you should not hire us." },
] as const;

export const hiring = {
  heading: "We hire slowly, and we are always looking.",
  body: "If you are a senior engineer or designer who likes shipping real systems for real businesses, send us a note with something you built.",
  button: "Introduce yourself",
} as const;
