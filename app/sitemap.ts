import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/content/services";
import { caseStudies } from "@/content/case-studies";
import { industries } from "@/content/industries";
import { projects } from "@/content/projects";
import { posts, guides } from "@/content/resources";

export default function sitemap(): MetadataRoute.Sitemap {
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
    entry("/team", 0.6),
    entry("/industries", 0.7),
    ...industries.map((i) => entry(`/industries/${i.slug}`, 0.6)),
    // Pricing is hidden for now (route lives in app/_pricing, which Next does not serve).
    // entry("/pricing", 0.8),
    entry("/resources", 0.6),
    entry("/blog", 0.7, "weekly"),
    ...posts.map((p) => entry(`/blog/${p.slug}`, 0.5)),
    entry("/ai-workflow-audit", 0.8),
    entry("/guides", 0.6),
    ...guides.map((g) => entry(`/guides/${g.slug}`, 0.5)),
    entry("/about", 0.6),
    entry("/careers", 0.6),
    entry("/contact", 0.8),
    entry("/terms", 0.2, "yearly"),
    entry("/privacy", 0.2, "yearly"),
  ];
}
