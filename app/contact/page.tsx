import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, CalendarDays, Clock } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { FaqList } from "@/components/ui/FaqList";
import { CalendlyInline } from "@/components/ui/CalendlyInline";
import { getContactPage, getHomePage } from "@/lib/cms";
import { email, links, site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const contact = await getContactPage();
  return { title: `Contact — ${site.name}`, description: contact.intro };
}

export default async function ContactPage() {
  const [contact, { faqs }] = await Promise.all([getContactPage(), getHomePage()]);

  return (
    <PageShell>
      <PageHero eyebrow={contact.eyebrow} title={contact.headline} intro={contact.intro} />

      <section className="bg-page pb-[3rem] pt-[4rem]">
        <Container>
          <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
            <Reveal>
              <a href="#book" className="group block h-full">
                <Card tone="lime" className="flex h-full flex-col">
                  <span className="grid h-[3rem] w-[3rem] place-items-center rounded-[12px] bg-tile-dark text-white shadow-[inset_0_1px_0_rgba(255,255,255,.28),0_12px_22px_-12px_rgba(16,24,40,.6)]">
                    <CalendarDays className="h-[22px] w-[22px]" strokeWidth={2} />
                  </span>
                  <h2 className="mt-[1rem] text-[1.25rem] font-semibold tracking-[-0.012em]">Book a discovery call</h2>
                  <p className="mt-[0.5rem] text-[0.9375rem] leading-[1.55] text-ink/75">
                    Thirty minutes on your workflows and goals. Pick a time that suits you and it lands straight in both calendars.
                  </p>
                  <span className="mt-auto inline-flex items-center gap-[0.4rem] pt-[1.6rem] text-[0.875rem] font-medium text-ink">
                    Pick a time
                    <ArrowUpRight
                      className="h-[0.8rem] w-[0.8rem] transition-transform duration-300 group-hover:translate-x-[2px]"
                      strokeWidth={2.4}
                    />
                  </span>
                </Card>
              </a>
            </Reveal>
            <Reveal delay={0.08}>
              <a href={links.email} className="group block h-full">
                <Card tone="dark" className="flex h-full flex-col">
                  <span className="grid h-[3rem] w-[3rem] place-items-center rounded-[12px] bg-white/10 text-white ring-1 ring-white/15">
                    <Mail className="h-[22px] w-[22px]" strokeWidth={2} />
                  </span>
                  <h2 className="mt-[1rem] text-[1.25rem] font-semibold tracking-[-0.012em]">Email us</h2>
                  <p className="mt-[0.5rem] text-[0.9375rem] leading-[1.55] text-white/78">
                    A few lines about your business and what is slowing it down is plenty to start.
                  </p>
                  <span className="mt-auto inline-flex items-center gap-[0.4rem] pt-[1.6rem] text-[0.875rem] font-medium text-white">
                    {email}
                    <ArrowUpRight
                      className="h-[0.8rem] w-[0.8rem] transition-transform duration-300 group-hover:translate-x-[2px]"
                      strokeWidth={2.4}
                    />
                  </span>
                </Card>
              </a>
            </Reveal>
          </div>

          <Reveal className="mt-[18px]" delay={0.12}>
            <Card className="hover:translate-y-0">
              <p className="flex items-center gap-[0.5rem] text-[0.75rem] font-medium uppercase tracking-[0.14em] text-ink/60">
                <Clock className="h-[0.9rem] w-[0.9rem]" strokeWidth={2} /> What happens next
              </p>
              <ol className="mt-[1.2rem] grid grid-cols-1 gap-[1.4rem] md:grid-cols-3">
                {contact.steps.map((s, i) => (
                  <li key={s.title}>
                    <span className="text-[1.5rem] font-medium leading-none tracking-[-0.03em] text-ink/40">0{i + 1}</span>
                    <h3 className="mt-[0.7rem] text-[1rem] font-semibold tracking-[-0.012em]">{s.title}</h3>
                    <p className="mt-[0.4rem] text-[0.875rem] leading-[1.55] text-ink/70">{s.body}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-[1.4rem] text-[0.875rem] text-ink/60">{contact.hours}</p>
            </Card>
          </Reveal>
        </Container>
      </section>

      <section id="book" className="scroll-mt-24 bg-page py-[2rem]">
        <Container>
          <h2 className="mb-[1.6rem] text-center text-[1.5rem] font-medium tracking-[-0.02em] text-ink">
            Pick a time for your discovery call
          </h2>
          <Reveal>
            <Card className="p-[0.6rem] hover:translate-y-0">
              <CalendlyInline />
            </Card>
          </Reveal>
        </Container>
      </section>

      <section className="bg-page pb-[4.5rem] pt-[1rem]">
        <Container>
          <h2 className="mb-[1.6rem] text-center text-[1.5rem] font-medium tracking-[-0.02em] text-ink">
            Before you write, the short answers
          </h2>
          <FaqList items={faqs.slice(0, 4)} />
          <p className="mt-[1.6rem] text-center text-[0.875rem] text-ink/60">
            <Link href={links.faq} className="font-medium text-ink/80 underline-offset-4 hover:underline">
              All questions
            </Link>
          </p>
        </Container>
      </section>
    </PageShell>
  );
}
