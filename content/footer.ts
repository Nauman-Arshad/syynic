import { email, links } from "@/lib/site";
import type { IndustryLink, ServiceLink } from "@/lib/cms/types";

/* Default footer call to action; editable in Sanity under "Site settings". */
export const footerCta = {
  heading: "Your next competitive advantage is a 30-minute call away.",
  body: "Tell us where your business loses time or leaves revenue on the table. We'll show you what to automate, build, or fix first, and what it will return. No pitch deck, no obligation.",
  button: "Book Your Free Strategy Call",
} as const;

export type FooterColumn = { heading: string; links: { label: string; href: string }[] };

/*
 * Every entry resolves to a route, a section on the home page, or a mailto.
 * The Services and Industries columns follow whatever is published.
 */
export function buildFooterColumns(services: readonly ServiceLink[], industries: readonly IndustryLink[]): FooterColumn[] {
  return [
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
        { label: "Our Process", href: links.process },
        { label: "Selected Work", href: links.work },
        { label: "Projects", href: links.projects },
        { label: "Client Reviews", href: links.reviews },
        // Pricing is hidden for now.
        // { label: "Pricing", href: links.pricing },
        { label: "FAQ", href: links.faq },
        { label: "Free AI Workflow Audit", href: links.audit },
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
}
