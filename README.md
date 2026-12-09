# Agency landing page

Marketing site for an AI automation, SaaS, and web development agency, built with Next.js 14 (App Router), Tailwind CSS and Framer Motion. Copy and photos are edited in [Sanity](https://www.sanity.io) (see [Content](#content-sanity)). The brand name lives in `lib/site.ts`.

## Getting started

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command         | Purpose                         |
| --------------- | ------------------------------- |
| `npm run dev`   | Local dev server                |
| `npm run build` | Production build (type-checks and lints) |
| `npm run start` | Serve the production build      |
| `npm run lint`  | ESLint (`next/core-web-vitals`) |
| `npm run sanity:seed` | Rebuild `studio/seed/content.ndjson` from `content/` |

## Project structure

```
app/                  routes, root layout, metadata, robots/sitemap, not-found
  services/           index + [slug] detail pages
  work/               index + [slug] case studies
  industries/         index + [slug] industry pages
  about/, contact/    company and contact pages
  terms/, privacy/    legal pages
  api/revalidate/     Sanity webhook: refreshes pages the moment content is published
components/
  layout/             Navbar, Footer, Container, PageShell + PageHero (inner pages)
  sections/           Hero, MetricsBanner, Services, Steps, WhyUs, QuoteMarquee,
                      Pricing, CaseStudies, Testimonials, Faq (page order)
  ui/                 reusable primitives (Reveal, SectionHeading, Stars, Card,
                      StatRow, CtaButtons, FaqList)
content/              default copy, used until Sanity is connected and as the import seed
lib/
  cms/                every content read: Sanity queries, types, and the content/ fallback
  images.ts           image sources
  motion.ts           EASE curve and the useReveal scroll-reveal helper
  site.ts             site name/URL/metadata and every CTA or nav href
public/
  images/             hero/, steps/, audio/, avatars/ (served from the site root)
  audio/              call samples for the demo cards
scripts/sanity-seed.ts  turns content/ into the first Sanity import
studio/               Sanity Studio, the editor (its own package; see studio/README.md)
```

- `app/page.tsx` only composes sections. Add or reorder sections there.
- Copy changes are made in Sanity Studio. Pages read content through `lib/cms` (server side) and pass it to components as props; components should not contain user-facing strings.
- Links live in `lib/site.ts`. `links.bookCall` is the Calendly event from `NEXT_PUBLIC_CALENDLY_URL`; every CTA follows it. `components/ui/CalendlyPopup.tsx` turns those clicks into the popup widget.
- Social profiles in the footer come from `social` in `lib/site.ts`; edit the URLs or remove entries there.
- Adding a service, case study, project, or industry is a new document in the Studio; the route, sitemap entry, menu, and footer link follow from it.
- Still in code: the pricing section and page (hidden), the menu structure (`content/nav.ts`), the footer's Company and Contact columns (`content/footer.ts`), and the hero copy on /services, /work, /industries, and /reviews.
- Pricing figures in `content/pricing.ts` are placeholders; confirm them before the pricing page comes back.
- All reveal animations import `EASE` and `useReveal` from `lib/motion.ts`.

## Environment

| Variable               | Purpose                                        |
| ---------------------- | ---------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Public origin for `metadataBase`, robots, sitemap |
| `NEXT_PUBLIC_CALENDLY_URL` | Calendly event link behind every "Book a Discovery Call" button (popup widget, inline embed on /contact) |
| `SANITY_PROJECT_ID` | Sanity project to read content from. Leave empty to use the built-in copy in `content/` |
| `SANITY_DATASET` | Sanity dataset, default `production` |
| `SANITY_API_READ_TOKEN` | Only for a private dataset: a Viewer token |
| `SANITY_REVALIDATE_SECRET` | Secret shared with the Sanity webhook that calls `/api/revalidate` |

## Content (Sanity)

The site reads every page's copy, the services, case studies, projects, industries, testimonials, and their photos from Sanity. Editors change them in Sanity Studio, which lives in `studio/` and is hosted by Sanity. Published edits reach the live site within a minute, or instantly with the webhook below. Until `SANITY_PROJECT_ID` is set, the site shows the copy in `content/`, so it always builds.

### One-time setup

1. **Create the project.** Sign in at [sanity.io/manage](https://www.sanity.io/manage), create a project, and keep the default public `production` dataset. Copy the project ID.
2. **Set up the Studio.**
   ```bash
   cd studio
   cp .env.example .env        # then paste the project ID into SANITY_STUDIO_PROJECT_ID
   npm install
   npx sanity login
   ```
3. **Import the current content.** This loads every document and uploads the photos from `seed/content.ndjson` (49 documents, 27 photos):
   ```bash
   npm run import-content
   ```
4. **Open the Studio.** `npm run dev` serves it at http://localhost:3333. If it asks to add a CORS origin, allow `http://localhost:3333` with credentials. When it looks right, `npm run deploy` publishes it to https://syyniq.sanity.studio (set by `studioHost` in `studio/sanity.cli.ts`) for anyone you invite under Members in sanity.io/manage.
5. **Point the site at Sanity.** Add `SANITY_PROJECT_ID` (and `SANITY_DATASET` if not `production`) to `.env.local` and to the hosting provider's environment variables, then redeploy.
6. **Optional: instant updates.** In sanity.io/manage > API > Webhooks, add a webhook to `https://<your-domain>/api/revalidate` on create, update, and delete, with a secret. Put the same secret in `SANITY_REVALIDATE_SECRET`.

`npm run import-content` replaces documents with the same IDs, so run it only to reset the Studio to the copy in `content/`; it overwrites edits made since.

### Why the Studio is a separate package

Current Sanity Studio needs React 19, and embedding it in a Next.js app needs Next.js 16; this site runs on Next.js 14 and React 18. Keeping the Studio in `studio/` with its own dependencies lets the site read from Sanity with the framework-free `@sanity/client`, without an upgrade. If the site moves to Next.js 16, the Studio can be embedded at `/studio` instead.
