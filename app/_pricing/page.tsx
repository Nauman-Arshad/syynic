/*
 * HIDDEN: the pricing page is switched off for now.
 * This folder is prefixed with an underscore, which makes it a private folder
 * that Next.js does not route. To bring the page back, rename app/_pricing to
 * app/pricing and restore the commented Pricing references in app/page.tsx,
 * app/sitemap.ts, content/nav.ts, and content/footer.ts.
 */
import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { FaqList } from "@/components/ui/FaqList";
import { CtaButtons } from "@/components/ui/CtaButtons";
import { Pricing } from "@/components/sections/Pricing";
import { pricingPage, included, pricingFaqs } from "@/content/pricing-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Pricing — ${site.name}`,
  description: pricingPage.intro,
};

export default function PricingPage() {
  return (
    <PageShell>
      <PageHero eyebrow={pricingPage.eyebrow} title={pricingPage.headline} intro={pricingPage.intro} />

      <Pricing embedded />

      <section className="bg-page py-[3rem]">
        <Container>
          <SectionHeading muted="Included in" solid="every engagement" className="mb-[2.4rem]" />
          <ul className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
            {included.map((item, i) => (
              <Reveal key={item.title} as="li" delay={i * 0.05}>
                <Card className="h-full">
                  <CheckCircle2 className="h-[1.1rem] w-[1.1rem] text-ink/40" strokeWidth={1.7} />
                  <h3 className="mt-[0.8rem] text-[1rem] font-semibold tracking-[-0.012em]">{item.title}</h3>
                  <p className="mt-[0.45rem] text-[0.875rem] leading-[1.55] text-ink/70">{item.body}</p>
                </Card>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-page py-[3rem]">
        <Container>
          <SectionHeading muted="Questions about" solid="pricing and terms" className="mb-[2.4rem]" />
          <FaqList items={pricingFaqs} />
        </Container>
      </section>

      <section className="bg-page pb-[4.5rem] pt-[2rem]">
        <Container>
          <Reveal>
            <Card tone="lime" className="flex flex-col items-start gap-6 p-[2rem] hover:translate-y-0 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-[1.5rem] font-medium leading-[1.15] tracking-[-0.02em]">Not sure which model fits?</h2>
                <p className="mt-[0.5rem] max-w-[40ch] text-[0.9375rem] leading-[1.55] text-ink/75">
                  Tell us what you are trying to build or automate and we will recommend the smallest engagement that gets it done.
                </p>
              </div>
              <CtaButtons secondary={{ label: "Explore services", href: "/services" }} />
            </Card>
          </Reveal>
        </Container>
      </section>
    </PageShell>
  );
}
