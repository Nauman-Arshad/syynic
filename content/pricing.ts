/* Placeholder pricing — confirm figures before launch. Yearly = 30% off monthly. */
export const plans = [
  {
    name: "Automation Sprint",
    price: { monthly: 4900, yearly: 3430 },
    blurb: "For teams that want one high-impact workflow automated, integrated, and live within weeks.",
    cta: "Start a Sprint",
    tone: "lime" as const,
    features: [
      "One end-to-end AI workflow or agent",
      "Integration with up to 3 of your tools",
      "Guardrails, logging, and handover docs",
      "30 days of post-launch tuning",
    ],
  },
  {
    name: "Product Team",
    badge: "Popular",
    price: { monthly: 12900, yearly: 9030 },
    blurb: "A dedicated senior squad building your SaaS or web app, sprint by sprint, with AI built in.",
    cta: "Book a Discovery Call",
    tone: "white" as const,
    features: [
      "Dedicated engineers, designer, and PM",
      "Weekly shippable builds",
      "Cloud infrastructure and CI/CD included",
      "AI features built in, not bolted on",
      "Priority support and roadmap reviews",
    ],
  },
  {
    name: "Enterprise Partner",
    price: { monthly: 24900, yearly: 17430 },
    blurb: "For multi-product companies that need architecture, AI, and delivery capacity at scale.",
    cta: "Contact Us",
    tone: "lime" as const,
    features: [
      "Multiple workstreams in parallel",
      "Self-hosted or private-cloud AI",
      "Security, compliance, and SOC 2 support",
      "Dedicated solutions architect",
      "SLA-backed response times",
      "Quarterly strategy sessions",
    ],
  },
] as const;
