import { revalidateTag } from "next/cache";
import { isValidSignature, SIGNATURE_HEADER_NAME } from "@sanity/webhook";
import { SANITY_TAG } from "@/lib/cms/client";

/*
 * Sanity webhook target. When an editor publishes, Sanity calls this route and
 * every page drops its cached content, so the change is live on the next visit.
 * Without the webhook, pages still pick up edits within a minute.
 *
 * Set up in sanity.io/manage > API > Webhooks: URL https://<your-domain>/api/revalidate,
 * trigger on create, update, and delete, and a secret matching SANITY_REVALIDATE_SECRET.
 */
export async function POST(request: Request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return new Response("SANITY_REVALIDATE_SECRET is not set", { status: 500 });

  const body = await request.text();
  const signature = request.headers.get(SIGNATURE_HEADER_NAME) ?? "";
  if (!(await isValidSignature(body, signature, secret))) {
    return new Response("Invalid signature", { status: 401 });
  }

  revalidateTag(SANITY_TAG);
  return Response.json({ revalidated: true });
}
