export const whyUs = [
  {
    title: "Cutting-edge tech stack",
    body: "Frontier models, modern frameworks, and cloud primitives, chosen for what they deliver, not for what is trending.",
    tone: "light" as const,
    span: "wide" as const,
  },
  {
    title: "Rapid deployment",
    body: "Senior engineers, small teams, no handoffs. Most engagements ship a working system inside the first month.",
    tone: "teal" as const,
    span: "narrow" as const,
  },
  {
    title: "Scalable, future-proof architecture",
    body: "Modular services, model-agnostic AI layers, and infrastructure that scales horizontally, so you never rebuild to grow.",
    tone: "charcoal" as const,
    span: "narrow" as const,
  },
  {
    title: "End-to-end strategic support",
    body: "We stay in the room after launch: roadmap planning, performance reviews, and continuous optimisation that keeps compounding.",
    tone: "lime" as const,
    span: "wide" as const,
  },
] as const;

/** The photo beside the reasons on the home page, and the card laid over it. */
export const whyUsPhoto = {
  alt: "A small product team working at their desks in a bright loft office",
  badgeTitle: "One senior team",
  badgeBody: "Strategy, design, and engineering under one roof. No handoffs.",
} as const;
