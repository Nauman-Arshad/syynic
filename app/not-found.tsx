import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { links } from "@/lib/site";

const shortcuts = [
  { label: "Services", href: links.services, body: "AI automations, SaaS development, and web design." },
  { label: "Selected Work", href: links.work, body: "Case studies with the outcomes they produced." },
  { label: "Contact", href: links.contact, body: "Book a discovery call or send us a note." },
];

export default function NotFound() {
  return (
    <PageShell>
      <PageHero
        eyebrow="404"
        title="That page doesn't exist or has moved."
        intro="The link may be out of date. Try one of the pages below, or head back to the start."
      />
      <section className="bg-page py-[3.6rem]">
        <Container>
          <ul className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
            {shortcuts.map((s, i) => (
              <li key={s.href}>
                <Link href={s.href} className="group block h-full">
                  <Card tone={i === 1 ? "lime" : "light"} className="flex h-full flex-col">
                    <h2 className="text-[1.125rem] font-semibold tracking-[-0.012em]">{s.label}</h2>
                    <p className="mt-[0.5rem] text-[0.875rem] leading-[1.55] text-ink/70">{s.body}</p>
                    <span className="mt-auto inline-flex items-center gap-[0.4rem] pt-[1.4rem] text-[0.875rem] font-medium text-ink">
                      Go there
                      <ArrowUpRight className="h-[0.8rem] w-[0.8rem] transition-transform duration-300 group-hover:translate-x-[2px]" strokeWidth={2.4} />
                    </span>
                  </Card>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-[2.4rem] text-center text-[0.875rem] text-ink/60">
            <Link href="/" className="font-medium text-ink/80 underline-offset-4 hover:underline">Back to home</Link>
          </p>
        </Container>
      </section>
    </PageShell>
  );
}
