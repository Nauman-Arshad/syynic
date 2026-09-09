import { faces } from "@/lib/images";

export const hero = {
  headline: "Build what your competitors will copy.",
  subheadline:
    "We design and ship AI automations and agents, custom software, SaaS and mobile apps, and websites engineered to convert. One senior team from strategy to launch, with results you can measure in weeks.",
  primaryCta: "Book a Discovery Call",
  secondaryCta: "See Our Work",
  /* Placeholder figures — replace with verified numbers before launch. */
  rating: "5.0",
  trustLine: "Trusted by 40+ teams",
} as const;

/* The three services, in the order the page presents them. */
export const heroStrip = [
  { step: "01", copy: "Custom AI automations that run your operations 24/7" },
  { step: "02", copy: "SaaS platforms built to scale from MVP to enterprise" },
  { step: "03", copy: "Websites and web apps engineered to convert" },
] as const;

export const heroFaces = [faces.a, faces.b, faces.c, faces.d];
