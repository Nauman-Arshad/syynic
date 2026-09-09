import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { terms } from "@/content/legal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${terms.title} — ${site.name}`,
  description: `The terms that govern use of the ${site.name} website.`,
};

export default function TermsPage() {
  return <LegalPage {...terms} />;
}
