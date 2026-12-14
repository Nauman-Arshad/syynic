# Syyniq Studio

The editor for the website's content, built on [Sanity Studio](https://www.sanity.io/docs/studio). Setup steps are in the main README under **Content (Sanity)**.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Run the Studio at http://localhost:3333 |
| `npm run deploy` | Publish it to https://syyniq.sanity.studio |
| `npm run import-content` | Load `seed/content.ndjson` into the `production` dataset, replacing documents with the same IDs |

Needs Node.js 22.21 or later and `SANITY_STUDIO_PROJECT_ID` in `studio/.env` (copy `.env.example`).

## What's where

- **Home page**: hero, track-record badge, process steps, why-us reasons and photo, FAQs. Steps and why-us also appear on /about; the first four FAQs also appear on /contact.
- **Other pages**: About, AI workflow audit, Contact, the Projects intro, Terms, Privacy.
- **Site settings**: the track-record figures (home banner and /reviews) and the footer call to action.
- **Services, Case studies, Projects, Industries, Testimonials**: drag to reorder; the site shows them in this order. A new document gets its own page, sitemap entry, and menu or footer link.

Changes go live when you press **Publish**. The site picks them up within a minute, or at once if the webhook is set up.

## Files

- `schemaTypes/` the fields of every document (`fields.ts` holds the shared pieces)
- `structure.ts` the sidebar
- `sanity.config.ts` Studio config; one-off pages can be published but not created or deleted
- `seed/content.ndjson` the first import, generated from the site's `content/` folder by `npm run sanity:seed` in the repo root
