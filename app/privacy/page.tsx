import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { privacy } from "@/content/legal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${privacy.title} — ${site.name}`,
  description: `How ${site.name} collects, uses, and protects personal data on this website.`,
};

export default function PrivacyPage() {
  return <LegalPage {...privacy} />;
}
