export const pricingPage = {
  eyebrow: "Pricing",
  headline: "Clear engagement models, a firm quote before we start.",
  intro:
    "Three ways to work with us, from a single automation sprint to a dedicated product team. Every engagement begins with a paid discovery phase that ends in a roadmap and a fixed price, so there are no open-ended invoices.",
} as const;

/* What every plan includes, whatever the size of the engagement. */
export const included = [
  { title: "Senior team only", body: "The engineers, designer, and lead you meet in discovery are the people who build." },
  { title: "Weekly demos", body: "A clickable increment every week, with your feedback folded into the next sprint." },
  { title: "You own everything", body: "Code, infrastructure, prompts, and models are transferred to your accounts with documentation." },
  { title: "Guardrails as standard", body: "Approval steps, audit logs, and least-privilege access on every automation and integration." },
  { title: "Fixed timeline and price", body: "Discovery produces a scoped roadmap and a firm quote before the build starts." },
  { title: "Post-launch support", body: "Monitoring, tuning, and a handover session after every launch, with retainers available." },
] as const;

export const pricingFaqs = [
  { q: "What does the discovery phase cost?", a: "Discovery is a fixed-fee, one to two week engagement scoped to your situation. It produces a prioritised roadmap, architecture notes, and a firm quote you can take to any vendor." },
  { q: "Can we pause or stop a retainer?", a: "Yes. Product Team and Enterprise Partner engagements run month to month after an initial three-month term, with thirty days' notice to pause or end." },
  { q: "What is the difference between monthly and yearly?", a: "Yearly commitments are billed as twelve monthly payments at a 30 percent discount, and lock in the team and rate for the year." },
  { q: "Do you work on hourly rates?", a: "No. Hourly billing rewards slow work. We price by outcome and scope, and we absorb the risk when an estimate is wrong." },
  { q: "Is there a minimum engagement?", a: "The Automation Sprint is the smallest engagement: one workflow, live within weeks. Anything smaller is usually better handled as part of a sprint." },
  { q: "Who owns the code and the AI models?", a: "You do. All source code, infrastructure, prompts, and fine-tuned models are transferred to your accounts and repositories, with a handover session so any team can maintain them." },
] as const;
