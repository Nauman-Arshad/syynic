import { home } from "@/content/home";
import { settings } from "@/content/settings";
import { about } from "@/content/about";
import { audit } from "@/content/audit";
import { contact } from "@/content/contact";
import { projectsIntro, projects } from "@/content/projects";
import { terms, privacy } from "@/content/legal";
import { services } from "@/content/services";
import { caseStudies } from "@/content/case-studies";
import { industries } from "@/content/industries";
import { testimonials } from "@/content/testimonials";
import type {
  AboutPage,
  AuditPage,
  CaseStudy,
  ContactPage,
  HomePage,
  Industry,
  LegalDoc,
  PageIntro,
  Project,
  Service,
  SiteSettings,
  Testimonial,
} from "./types";

/**
 * The built-in copy from content/, one entry per Sanity document. The site
 * renders this until Sanity is connected, and scripts/sanity-seed.ts turns it
 * into the first import.
 */
export const defaults: {
  home: HomePage;
  settings: SiteSettings;
  about: AboutPage;
  audit: AuditPage;
  contact: ContactPage;
  projectsPage: PageIntro;
  terms: LegalDoc;
  privacy: LegalDoc;
  services: readonly Service[];
  caseStudies: readonly CaseStudy[];
  projects: readonly Project[];
  industries: readonly Industry[];
  testimonials: readonly Testimonial[];
} = {
  home,
  settings,
  about,
  audit,
  contact,
  projectsPage: projectsIntro,
  terms,
  privacy,
  services,
  caseStudies,
  projects,
  industries,
  testimonials,
};
