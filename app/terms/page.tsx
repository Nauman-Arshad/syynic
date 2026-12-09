import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { getLegalDoc } from "@/lib/cms";
import { site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const doc = await getLegalDoc("terms");
  return {
    title: `${doc.title} — ${site.name}`,
    description: `The terms that govern use of the ${site.name} website.`,
  };
}

export default async function TermsPage() {
  return <LegalPage {...(await getLegalDoc("terms"))} />;
}
