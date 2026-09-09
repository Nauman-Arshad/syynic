# Agency landing page

Marketing site for an AI automation, SaaS, and web development agency, built with Next.js 14 (App Router), Tailwind CSS and Framer Motion. The brand name lives in `lib/site.ts`.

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

## Project structure

```
app/                  routes, root layout, metadata, robots/sitemap, not-found
  services/           index + [slug] detail pages (content/services.ts)
  work/               index + [slug] case studies (content/case-studies.ts)
  industries/         index + [slug] industry pages (content/industries.ts)
  about/, contact/    company and contact pages
  terms/, privacy/    legal pages (content/legal.ts)
components/
  layout/             Navbar, Footer, Container, PageShell + PageHero (inner pages)
  sections/           Hero, MetricsBanner, Services, Steps, WhyUs, QuoteMarquee,
                      Pricing, CaseStudies, Testimonials, Faq (page order)
  ui/                 reusable primitives (Reveal, SectionHeading, Stars, Card,
                      StatRow, CtaButtons, FaqList)
content/              copy only — one file per section, no components
lib/
  images.ts           image sources
  motion.ts           EASE curve and the useReveal scroll-reveal helper
  site.ts             site name/URL/metadata and every CTA or nav href
public/
  images/             hero/, steps/, audio/, avatars/ (served from the site root)
  audio/              call samples for the demo cards
```

- `app/page.tsx` only composes sections. Add or reorder sections there.
- Copy changes go in `content/`. Components should not contain user-facing strings.
- Links live in `lib/site.ts`. `links.bookCall` is the Calendly event from `NEXT_PUBLIC_CALENDLY_URL`; every CTA follows it. `components/ui/CalendlyPopup.tsx` turns those clicks into the popup widget.
- Social profiles in the footer come from `social` in `lib/site.ts`; edit the URLs or remove entries there.
- Adding a service, case study, or industry is a new entry in the matching `content/` file; the route, sitemap entry, and footer link are generated from it.
- Figures in `content/metrics.ts`, `content/pricing.ts`, `content/case-studies.ts`, and the quotes in `content/testimonials.ts` and `content/marquee.ts` are placeholders. Replace them with verified numbers and approved client quotes before launch.
- All reveal animations import `EASE` and `useReveal` from `lib/motion.ts`.

## Environment

| Variable               | Purpose                                        |
| ---------------------- | ---------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Public origin for `metadataBase`, robots, sitemap |
| `NEXT_PUBLIC_CALENDLY_URL` | Calendly event link behind every "Book a Discovery Call" button (popup widget, inline embed on /contact) |
