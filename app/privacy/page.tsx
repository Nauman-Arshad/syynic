import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { getLegalDoc } from "@/lib/cms";
import { site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const doc = await getLegalDoc("privacy");
  return {
    title: `${doc.title} — ${site.name}`,
    description: `How ${site.name} collects, uses, and protects personal data on this website.`,
  };
}

export default async function PrivacyPage() {
  return <LegalPage {...(await getLegalDoc("privacy"))} />;
}
