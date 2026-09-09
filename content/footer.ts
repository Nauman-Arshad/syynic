import { email, links, site } from "@/lib/site";
import { services } from "./services";
import { industries } from "./industries";

export const footerCta = {
  heading: "Your next competitive advantage is a 30-minute call away.",
  body: "Tell us where your business loses time or leaves revenue on the table. We'll show you what to automate, build, or fix first, and what it will return. No pitch deck, no obligation.",
  button: "Book Your Free Strategy Call",
} as const;

/* Every entry resolves to a route, a section on the home page, or a mailto. */
export const footerColumns = [
  {
    heading: "Services",
    links: [
      ...services.map((s) => ({ label: s.eyebrow, href: `/services/${s.slug}` })),
      { label: "All services", href: links.services },
    ],
  },
  {
    heading: "Industries",
    links: industries.map((i) => ({ label: i.name, href: `/industries/${i.slug}` })),
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: links.about },
      { label: "Team", href: links.team },
      { label: "Careers", href: links.careers },
      { label: "Our Process", href: links.process },
      { label: "Selected Work", href: links.work },
      { label: "Projects", href: links.projects },
      { label: "Client Reviews", href: links.reviews },
      // Pricing is hidden for now.
      // { label: "Pricing", href: links.pricing },
      { label: "FAQ", href: links.faq },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Blog", href: links.blog },
      { label: "AI Workflow Audit", href: links.audit },
      { label: "Guides", href: links.guides },
    ],
  },
  {
    heading: "Contact",
    links: [
      { label: "Book a Discovery Call", href: links.bookCall },
      { label: email, href: links.email },
      { label: "Contact", href: links.contact },
    ],
  },
];
