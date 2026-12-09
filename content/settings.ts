import type { SiteSettings } from "@/lib/cms/types";
import { metrics } from "./metrics";
import { footerCta } from "./footer";

/* Default copy for the "Site settings" document in Sanity. */
export const settings: SiteSettings = { metrics, footerCta };
