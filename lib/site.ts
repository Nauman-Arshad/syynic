/**
 * Site-wide constants. Every CTA and navigation target resolves from here so a
 * link is changed in one place rather than in each section that renders it.
 *
 * `name` is a stand-in brand: change it here and the navbar, metadata, and
 * footer all follow.
 */
export const site = {
  name: "Syyniq",
  /** Short form used in the copyright line. */
  shortName: "Syyniq",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  title: "Syyniq — AI automation, software, and web development agency",
  description:
    "We design and ship AI automations and agents, custom software, SaaS and mobile apps, and websites engineered to convert. One senior team from strategy to launch, with results you can measure in weeks.",
  themeColor: "#040405",
  /**
   * Brand assets in /public/brand. `logo` is the flat white lockup (SVG) used on the dark navbar
   * and footer; `logoPng` is the same lockup as a raster for structured data and previews.
   */
  logo: "/brand/syyniq-logo-white.svg",
  logoPng: "/brand/syyniq-logo-white.png",
  logoLight: "/brand/syyniq-logo-light.png",
  mark: "/brand/syyniq-mark-white.svg",
} as const;

export const email = "contact@syyniq.com";

/**
 * Calendly event for the discovery call. Set NEXT_PUBLIC_CALENDLY_URL in
 * .env.local to your real scheduling link; the fallback is a placeholder slug.
 *
 * Every "Book a Discovery Call" CTA links here. With JavaScript, the
 * CalendlyPopup component intercepts the click and opens Calendly's popup
 * widget; without it, the link simply opens the scheduling page.
 */
export const calendly = {
  url: process.env.NEXT_PUBLIC_CALENDLY_URL ?? "https://calendly.com/contact-syyniq/30min",
  /** Brand colours for the embedded widget (hex without #). */
  theme: { primary_color: "93c231", text_color: "0b0b0c", background_color: "ffffff" },
} as const;

/** Scheduling URL with the brand theme and GDPR banner settings applied. */
export const calendlyUrl = `${calendly.url}?${new URLSearchParams({ hide_gdpr_banner: "1", ...calendly.theme })}`;

/**
 * Social profiles shown in the footer. Placeholder handles: replace each URL
 * with the real profile, or remove an entry to drop its icon.
 */
export const social = [
  { name: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/company/syyniq" },
  { name: "X", icon: "x", href: "https://x.com/syyniq" },
  { name: "Instagram", icon: "instagram", href: "https://www.instagram.com/syyniq" },
  { name: "YouTube", icon: "youtube", href: "https://www.youtube.com/@syyniq" },
  { name: "GitHub", icon: "github", href: "https://github.com/syyniq" },
] as const;

export const links = {
  home: "/#top",
  services: "/services",
  process: "/#process",
  whyUs: "/#why-us",
  work: "/work",
  industries: "/industries",
  about: "/about",
  careers: "/careers",
  team: "/team",
  projects: "/projects",
  reviews: "/reviews",
  pricing: "/pricing", // Route is hidden for now (app/_pricing); kept so the link can be restored in one move.
  faq: "/#faq",
  resources: "/resources",
  blog: "/blog",
  audit: "/ai-workflow-audit",
  guides: "/guides",
  /** Discovery-call CTA: the Calendly event (see `calendly` above). */
  bookCall: calendlyUrl,
  email: `mailto:${email}`,
  contact: "/contact",
  terms: "/terms",
  privacy: "/privacy",
} as const;
