import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getCaseStudies, getIndustries, getProjects, getServices } from "@/lib/cms";

/* Pick up services, case studies, and pages added in Sanity. */
export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, caseStudies, projects, industries] = await Promise.all([
    getServices(),
    getCaseStudies(),
    getProjects(),
    getIndustries(),
  ]);
  const lastModified = new Date();
  const entry = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency,
    priority,
  });

  return [
    entry("", 1, "weekly"),
    entry("/services", 0.9),
    ...services.map((s) => entry(`/services/${s.slug}`, 0.8)),
    entry("/work", 0.8),
    ...caseStudies.map((c) => entry(`/work/${c.slug}`, 0.7)),
    entry("/projects", 0.8),
    ...projects.map((p) => entry(`/projects/${p.slug}`, 0.6)),
    entry("/reviews", 0.6),
    entry("/industries", 0.7),
    ...industries.map((i) => entry(`/industries/${i.slug}`, 0.6)),
    // Pricing is hidden for now (route lives in app/_pricing, which Next does not serve).
    // entry("/pricing", 0.8),
    entry("/ai-workflow-audit", 0.8),
    entry("/about", 0.6),
    entry("/contact", 0.8),
    entry("/terms", 0.2, "yearly"),
    entry("/privacy", 0.2, "yearly"),
  ];
}
