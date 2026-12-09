/*
 * GROQ queries. Each one projects a Sanity document into the matching type in
 * lib/cms/types.ts, so components get exactly the shape the built-in copy has.
 * Arrays are coalesced to [] so a field left empty in the Studio never breaks
 * a page. Images resolve to a CDN URL, or $fallbackImage if none is set.
 */

const stats = (field: string) => `"${field}": coalesce(${field}[]{ value, label }, [])`;
const titled = (field: string) => `"${field}": coalesce(${field}[]{ title, body }, [])`;
const faqs = (field = "faqs") => `"${field}": coalesce(${field}[]{ q, a }, [])`;
const strings = (field: string) => `"${field}": coalesce(${field}, [])`;
const image = (field = "image") => `"image": coalesce(${field}.asset->url, $fallbackImage)`;

/* ---------------------------------------------------------- collections */

export const servicesQuery = `*[_type == "service" && defined(slug.current)] | order(orderRank) {
  "slug": slug.current,
  title,
  icon,
  "highlighted": coalesce(highlighted, false),
  summary,
  ${strings("bullets")},
  eyebrow,
  headline,
  intro,
  ${image()},
  "imageAlt": coalesce(image.alt, ""),
  ${titled("deliverables")},
  ${titled("process")},
  ${stats("outcomes")},
  ${faqs()}
}`;

export const caseStudiesQuery = `*[_type == "caseStudy" && defined(slug.current)] | order(orderRank) {
  "slug": slug.current,
  title,
  outcome,
  result,
  client,
  industry,
  "services": coalesce(services[]->slug.current, []),
  timeline,
  ${image()},
  "imageAlt": coalesce(image.alt, ""),
  challenge,
  ${strings("approach")},
  ${stats("results")},
  quote
}`;

export const projectsQuery = `*[_type == "project" && defined(slug.current)] | order(orderRank) {
  "slug": slug.current,
  name,
  tagline,
  category,
  ${strings("stack")},
  role,
  ${image()},
  summary,
  ${strings("highlights")},
  problem,
  "caseStudy": caseStudy->slug.current
}`;

export const industriesQuery = `*[_type == "industry" && defined(slug.current)] | order(orderRank) {
  "slug": slug.current,
  name,
  icon,
  headline,
  intro,
  ${strings("pains")},
  ${strings("builds")},
  "caseStudy": caseStudy->slug.current
}`;

export const testimonialsQuery = `*[_type == "testimonial"] | order(orderRank) {
  quote,
  client,
  project,
  "rating": coalesce(rating, 5)
}`;

/* ----------------------------------------------------------- singletons */

export const homePageQuery = `*[_id == "homePage"][0] {
  hero {
    eyebrow,
    headline,
    headlineAccent,
    subheadline,
    primaryCta,
    secondaryCta,
    ${image()},
    "imageAlt": coalesce(image.alt, "")
  },
  heroProof { badge, detail, link },
  ${strings("heroStrip")},
  "steps": coalesce(steps[]{ icon, title, body }, []),
  "whyUs": coalesce(whyUs[]{ title, body, tone, span }, []),
  whyUsPhoto {
    ${image()},
    "alt": coalesce(image.alt, ""),
    badgeTitle,
    badgeBody
  },
  ${faqs()}
}`;

export const siteSettingsQuery = `*[_id == "siteSettings"][0] {
  ${stats("metrics")},
  footerCta { heading, body, button }
}`;

export const aboutPageQuery = `*[_id == "aboutPage"][0] {
  eyebrow,
  headline,
  intro,
  ${titled("principles")},
  ${stats("facts")}
}`;

export const auditPageQuery = `*[_id == "auditPage"][0] {
  eyebrow,
  headline,
  intro,
  ${stats("stats")},
  ${titled("deliverables")},
  ${titled("steps")},
  ${strings("goodFit")},
  ${faqs()}
}`;

export const contactPageQuery = `*[_id == "contactPage"][0] {
  eyebrow,
  headline,
  intro,
  ${titled("steps")},
  hours
}`;

export const projectsPageQuery = `*[_id == "projectsPage"][0] { eyebrow, headline, intro }`;

/** $id is "terms" or "privacy". `updated` is a YYYY-MM-DD date, formatted in lib/cms. */
export const legalPageQuery = `*[_type == "legalPage" && _id == $id][0] {
  title,
  intro,
  updated,
  "sections": coalesce(sections[]{ heading, "body": coalesce(body, []) }, [])
}`;
