import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { team } from "@/content/team";
import { links } from "@/lib/site";

/**
 * Team roster grid. `embedded` drops the section heading for use under a
 * PageHero; `limit` trims the roster for the About page teaser.
 */
export function Team({ embedded = false, limit }: { embedded?: boolean; limit?: number }) {
  const members = limit ? team.slice(0, limit) : team;

  return (
    <section id="team" className={`bg-page ${embedded ? "py-[3.6rem]" : "py-[3rem]"}`}>
      <Container>
        {!embedded && <SectionHeading muted="The people" solid="behind the work" className="mb-[2.4rem]" />}

        <ul className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
          {members.map((m, i) => (
            <Reveal key={`${m.role}-${i}`} as="li" delay={i * 0.06}>
              <Card className="flex h-full flex-col">
                <div className="flex items-center gap-[0.9rem]">
                  <span className="relative inline-block h-[3.6rem] w-[3.6rem] shrink-0 overflow-hidden rounded-[12px] shadow-[0_8px_18px_-10px_rgba(16,24,40,.6)] ring-1 ring-black/[.06]">
                    <Image src={m.face} alt="" fill sizes="64px" className="object-cover" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[1rem] font-semibold tracking-[-0.012em] text-ink">{m.name}</h3>
                    <p className="mt-[0.1rem] text-[0.8125rem] text-ink/60">{m.role}</p>
                  </div>
                </div>
                <p className="mt-[1rem] text-[0.875rem] leading-[1.55] text-ink/70">{m.bio}</p>
                <ul className="mt-auto flex flex-wrap gap-[0.4rem] pt-[1.1rem]">
                  {m.focus.map((f) => (
                    <li key={f} className="rounded-full bg-white px-[0.65rem] py-[0.3rem] text-[0.75rem] font-medium text-ink/75 ring-1 ring-black/[.06]">
                      {f}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </ul>

        {limit && limit < team.length && (
          <p className="mt-[2rem] text-center text-[0.875rem]">
            <Link href={links.team} className="inline-flex items-center gap-[0.4rem] font-medium text-ink underline-offset-4 hover:underline">
              Meet the whole team
              <ArrowUpRight className="h-[0.8rem] w-[0.8rem]" strokeWidth={2.4} />
            </Link>
          </p>
        )}
      </Container>
    </section>
  );
}
