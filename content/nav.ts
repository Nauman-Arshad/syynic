import { BookOpen, LayoutGrid, Mail, SearchCheck, Star, Users, type LucideIcon } from "lucide-react";
import { links } from "@/lib/site";
import type { IndustryLink, ServiceLink } from "@/lib/cms/types";
import { serviceIcons } from "@/lib/service-cards";
import { industryIcons } from "@/lib/industry-cards";

export type NavChild = { label: string; href: string; icon: LucideIcon };
export type NavLink = {
  label: string;
  href: string;
  /** Optional submenu: shown as a hover dropdown on desktop and an accordion on mobile. */
  children?: readonly NavChild[];
};

/** The menu. Services and Industries list whatever is published. */
export function buildNavLinks(services: readonly ServiceLink[], industries: readonly IndustryLink[]): readonly NavLink[] {
  return [
    {
      label: "Services",
      href: links.services,
      children: services.map((s) => ({ label: s.title, href: `/services/${s.slug}`, icon: serviceIcons[s.icon] })),
    },
    {
      label: "Industries",
      href: links.industries,
      children: industries.map((i) => ({ label: i.name, href: `/industries/${i.slug}`, icon: industryIcons[i.icon] })),
    },
    // Process is hidden from the menu only; the home section and footer link stay.
    // { label: "Process", href: links.process },
    {
      label: "Work",
      href: links.work,
      children: [
        { label: "Case Studies", href: links.work, icon: BookOpen },
        { label: "Portfolio", href: links.projects, icon: LayoutGrid },
        { label: "Client Reviews", href: links.reviews, icon: Star },
      ],
    },
    {
      label: "Company",
      href: links.about,
      children: [
        { label: "About", href: links.about, icon: Users },
        { label: "Free AI Workflow Audit", href: links.audit, icon: SearchCheck },
        { label: "Contact", href: links.contact, icon: Mail },
      ],
    },
    // Pricing is hidden for now.
    // { label: "Pricing", href: links.pricing },
  ];
}
