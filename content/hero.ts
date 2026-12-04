export const hero = {
  eyebrow: "AI automation · Custom software · Web",
  headline: "Build what your competitors will copy.",
  /** Trailing words of the headline drawn in the accent colour. */
  headlineAccent: "will copy.",
  subheadline:
    "We design and ship AI automations and agents, custom software, SaaS and mobile apps, and websites engineered to convert. One senior team from strategy to launch, with results you can measure in weeks.",
  primaryCta: "Book a Discovery Call",
  secondaryCta: "See Our Work",
} as const;

/* Track record under the hero buttons, from the public Upwork profile. */
export const heroProof = {
  badge: "Top Rated Plus on Upwork",
  detail: "100% Job Success · 28 client reviews",
  link: "Read the reviews",
} as const;

/* The three services, in the order the page presents them. */
export const heroStrip = [
  { step: "01", copy: "Custom AI automations that run your operations 24/7" },
  { step: "02", copy: "SaaS platforms built to scale from MVP to enterprise" },
  { step: "03", copy: "Websites and web apps engineered to convert" },
] as const;

/** Describes the full-bleed hero photo for screen readers. */
export const heroPhotoAlt = "A small team working together at laptops around a shared table";
