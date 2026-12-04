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
  themeColor: "#050B18",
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
  theme: { primary_color: "2563eb", text_color: "0b1426", background_color: "ffffff" },
} as const;

/** Scheduling URL with the brand theme and GDPR banner settings applied. */
export const calendlyUrl = `${calendly.url}?${new URLSearchParams({ hide_gdpr_banner: "1", ...calendly.theme })}`;

/** Public Upwork profile: the source of every review, figure, and project on the site. */
export const upworkProfile = "https://www.upwork.com/freelancers/~01e0af4abd7c1ac362";

/**
 * Social profiles shown in the footer and in the Organization schema. Only
 * verified profiles belong here; add LinkedIn, GitHub, etc. once the accounts
 * exist (icons for them are already in components/ui/SocialIcons.tsx).
 */
export const social = [{ name: "Upwork", icon: "upwork", href: upworkProfile }] as const;

export const links = {
  home: "/#top",
  services: "/services",
  process: "/#process",
  whyUs: "/#why-us",
  work: "/work",
  industries: "/industries",
  about: "/about",
  projects: "/projects",
  reviews: "/reviews",
  pricing: "/pricing", // Route is hidden for now (app/_pricing); kept so the link can be restored in one move.
  faq: "/#faq",
  audit: "/ai-workflow-audit",
  /** Discovery-call CTA: the Calendly event (see `calendly` above). */
  bookCall: calendlyUrl,
  email: `mailto:${email}`,
  contact: "/contact",
  terms: "/terms",
  privacy: "/privacy",
} as const;
