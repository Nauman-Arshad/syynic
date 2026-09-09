import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { StatRow } from "@/components/ui/StatRow";
import { CtaButtons } from "@/components/ui/CtaButtons";
import { Testimonials } from "@/components/sections/Testimonials";
import { QuoteMarquee } from "@/components/sections/QuoteMarquee";
import { hero } from "@/content/hero";
import { testimonials } from "@/content/testimonials";
import { links, site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Client Reviews — ${site.name}`,
  description: "What founders, operators, and marketing leads say about working with Syyniq on AI automation, SaaS, and web projects.",
};

/* Placeholder figures, mirroring the hero card. Replace with verified numbers. */
const stats = [
  { value: hero.rating, label: "Average client rating" },
  { value: `${testimonials.length}+`, label: "Reviews on this page" },
  { value: hero.trustLine.replace("Trusted by ", ""), label: "Have shipped with us" },
];

export default function ReviewsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Client Reviews"
        title="What it is like to build with us, in clients' words."
        intro="Unedited feedback from founders, operators, and marketing leads across AI automation, SaaS, and web engagements."
        aside={<StatRow stats={stats} onDark />}
      />

      <Testimonials embedded />

      <QuoteMarquee />

      <section className="bg-page pb-[4.5rem] pt-[2rem]">
        <Container>
          <Reveal>
            <Card tone="lime" className="flex flex-col items-start gap-6 p-[2rem] hover:translate-y-0 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-[1.5rem] font-medium leading-[1.15] tracking-[-0.02em]">Want to talk to a past client?</h2>
                <p className="mt-[0.5rem] max-w-[44ch] text-[0.9375rem] leading-[1.55] text-ink/75">
                  We are happy to make an introduction. Ask on your discovery call and we will connect you with someone in your industry.
                </p>
              </div>
              <CtaButtons secondary={{ label: "See the work", href: links.work }} />
            </Card>
          </Reveal>
        </Container>
      </section>
    </PageShell>
  );
}
