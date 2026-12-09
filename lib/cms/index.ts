import { photos } from "@/lib/images";
import { sanityConfigured, sanityFetch } from "./client";
import { defaults } from "./defaults";
import * as q from "./queries";
import type {
  AboutPage,
  AuditPage,
  CaseStudy,
  ContactPage,
  HomePage,
  Industry,
  IndustryLink,
  LegalDoc,
  PageIntro,
  Project,
  Service,
  ServiceCard,
  ServiceLink,
  SiteSettings,
  Step,
  Testimonial,
} from "./types";

/*
 * Everything a page reads goes through here. With SANITY_PROJECT_ID set the
 * content comes from Sanity; without it, from the built-in copy in content/.
 * Server components only: call these in pages and pass the data down.
 */

/** Shown wherever an image field in Sanity is left empty, so a page never breaks. */
const imageParams = { fallbackImage: photos.teamLaptop };

/** Fill any top-level field a Sanity document leaves empty from the built-in copy. */
function withDefaults<T extends object>(data: Partial<T> | null, fallback: T): T {
  if (!data) return fallback;
  const merged = { ...fallback } as Record<string, unknown>;
  for (const [key, value] of Object.entries(data)) if (value != null) merged[key] = value;
  return merged as T;
}

async function single<T extends object>(query: string, fallback: T, params: Record<string, string> = {}): Promise<T> {
  if (!sanityConfigured) return fallback;
  return withDefaults(await sanityFetch<Partial<T> | null>(query, params), fallback);
}

async function list<T>(query: string, fallback: readonly T[], params: Record<string, string> = {}): Promise<readonly T[]> {
  if (!sanityConfigured) return fallback;
  return sanityFetch<T[]>(query, params);
}

/* ---------------------------------------------------------- collections */

export const getServices = () => list<Service>(q.servicesQuery, defaults.services, imageParams);
export const getCaseStudies = () => list<CaseStudy>(q.caseStudiesQuery, defaults.caseStudies, imageParams);
export const getProjects = () => list<Project>(q.projectsQuery, defaults.projects, imageParams);
export const getIndustries = () => list<Industry>(q.industriesQuery, defaults.industries);
export const getTestimonials = () => list<Testimonial>(q.testimonialsQuery, defaults.testimonials);

export const getService = async (slug: string) => (await getServices()).find((s) => s.slug === slug);
export const getCaseStudy = async (slug: string) => (await getCaseStudies()).find((c) => c.slug === slug);
export const getProject = async (slug: string) => (await getProjects()).find((p) => p.slug === slug);
export const getIndustry = async (slug: string) => (await getIndustries()).find((i) => i.slug === slug);

/** Card fields only, so client components are not sent every service's detail copy. */
export const toServiceCard = ({ slug, title, icon, highlighted, summary, bullets }: Service): ServiceCard => ({
  slug,
  title,
  icon,
  highlighted,
  summary,
  bullets,
});

/** What the navbar and footer list under Services and Industries. */
export async function getNavData(): Promise<{ services: ServiceLink[]; industries: IndustryLink[] }> {
  const [services, industries] = await Promise.all([getServices(), getIndustries()]);
  return {
    services: services.map(({ slug, title, eyebrow, icon }) => ({ slug, title, eyebrow, icon })),
    industries: industries.map(({ slug, name, icon }) => ({ slug, name, icon })),
  };
}

/* ----------------------------------------------------------- singletons */

export async function getHomePage(): Promise<HomePage> {
  const home = await single(q.homePageQuery, defaults.home, imageParams);
  // Step numbers ("01", "02", ...) follow the order in the Studio.
  const steps: Step[] = home.steps.map((s, i) => ({ ...s, n: String(i + 1).padStart(2, "0") }));
  return { ...home, steps };
}

export const getSiteSettings = (): Promise<SiteSettings> => single(q.siteSettingsQuery, defaults.settings);
export const getAboutPage = (): Promise<AboutPage> => single(q.aboutPageQuery, defaults.about);
export const getAuditPage = (): Promise<AuditPage> => single(q.auditPageQuery, defaults.audit);
export const getContactPage = (): Promise<ContactPage> => single(q.contactPageQuery, defaults.contact);
export const getProjectsPage = (): Promise<PageIntro> => single(q.projectsPageQuery, defaults.projectsPage);

/** Sanity stores the date as YYYY-MM-DD; pages show "September 9, 2026". */
const formatDate = (value: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? new Date(`${value}T00:00:00Z`).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      })
    : value;

export async function getLegalDoc(id: "terms" | "privacy"): Promise<LegalDoc> {
  const doc = await single(q.legalPageQuery, defaults[id], { id });
  return { ...doc, updated: formatDate(doc.updated) };
}
