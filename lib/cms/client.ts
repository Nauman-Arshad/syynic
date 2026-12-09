import { createClient, type QueryParams } from "@sanity/client";
import { unstable_cache } from "next/cache";

/*
 * Server-side Sanity reader. Set SANITY_PROJECT_ID (and optionally
 * SANITY_DATASET) to switch the site from the built-in copy in content/ to
 * Sanity. Nothing here reaches the browser: pages fetch on the server and
 * pass plain data down.
 */

const projectId = process.env.SANITY_PROJECT_ID;
const dataset = process.env.SANITY_DATASET || "production";

/** True once the site is pointed at a Sanity project. */
export const sanityConfigured = Boolean(projectId);

/** Cache tag on every Sanity read; app/api/revalidate clears it when content is published. */
export const SANITY_TAG = "sanity";

/** How long a page may show cached content before it checks Sanity again, in seconds. */
export const REVALIDATE_SECONDS = 60;

const client = projectId
  ? createClient({
      projectId,
      dataset,
      apiVersion: "2026-12-01",
      // Next caches every response below, so read fresh data rather than the API CDN.
      useCdn: false,
      perspective: "published",
      // Only needed if the dataset is private.
      token: process.env.SANITY_API_READ_TOKEN || undefined,
    })
  : null;

/** Run a GROQ query through Next's data cache, so pages stay static between edits. */
export function sanityFetch<T>(query: string, params: QueryParams = {}): Promise<T> {
  if (!client) throw new Error("Sanity is not configured: set SANITY_PROJECT_ID.");
  const run = unstable_cache(() => client.fetch<T>(query, params), ["sanity", query, JSON.stringify(params)], {
    revalidate: REVALIDATE_SECONDS,
    tags: [SANITY_TAG],
  });
  return run();
}
