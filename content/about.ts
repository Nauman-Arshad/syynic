import { site } from "@/lib/site";

export const about = {
  eyebrow: "About",
  headline: "A senior team that ships what it designs.",
  intro: `${site.name} is an AI automation, SaaS, and web development agency. We work in small teams of senior engineers, designers, and product leads, own the outcome from strategy to launch, and stay in the room after it.`,
  principles: [
    { title: "Outcomes over output", body: "Every engagement starts with the number it should move. We scope to that number, demo against it weekly, and report on it after launch." },
    { title: "Senior people, small teams", body: "No handoffs to a junior bench. The people you meet in discovery are the people who build, and they stay accountable for what they ship." },
    { title: "Build for the second year", body: "Architecture, documentation, and handover are part of the work, not extras. You own the code, the infrastructure, and the models." },
    { title: "AI with guardrails", body: "We are enthusiastic about what AI can do and careful about where it runs unsupervised. Logging, approval steps, and evaluation are standard." },
  ],
  facts: [
    { value: "3", label: "Practices: AI, SaaS, and web" },
    { value: "Weekly", label: "Demos on every engagement" },
    { value: "100%", label: "IP transferred to clients" },
  ],
} as const;
