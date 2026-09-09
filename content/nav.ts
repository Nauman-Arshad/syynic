import { BookMarked, BookOpen, Briefcase, LayoutGrid, Mail, Newspaper, SearchCheck, Star, Users, type LucideIcon } from "lucide-react";
import { links } from "@/lib/site";
import { services } from "./services";
import { industries } from "./industries";
import { serviceIcons } from "@/lib/service-cards";
import { industryIcons } from "@/lib/industry-cards";

export type NavChild = { label: string; href: string; icon: LucideIcon };
export type NavLink = {
  label: string;
  href: string;
  /** Optional submenu: shown as a hover dropdown on desktop and an accordion on mobile. */
  children?: readonly NavChild[];
};

export const navLinks: readonly NavLink[] = [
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
    label: "Resources",
    href: links.resources,
    children: [
      { label: "Blog", href: links.blog, icon: Newspaper },
      { label: "AI Workflow Audit", href: links.audit, icon: SearchCheck },
      { label: "Guides", href: links.guides, icon: BookMarked },
    ],
  },
  {
    label: "Company",
    href: links.about,
    children: [
      { label: "About", href: links.about, icon: Users },
      { label: "Careers", href: links.careers, icon: Briefcase },
      { label: "Contact", href: links.contact, icon: Mail },
    ],
  },
  // Pricing is hidden for now.
  // { label: "Pricing", href: links.pricing },
];
