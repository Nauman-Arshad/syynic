import { Container } from "./Container";
import { PageShell } from "./PageShell";
import { PageHero } from "./PageHero";
import { legalUpdated, type LegalSection } from "@/content/legal";

/** Shared shell for the legal routes: title band, then the document. */
export function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <PageShell>
      <PageHero eyebrow={`Last updated ${legalUpdated}`} title={title} intro={intro} />
      <section className="bg-page text-ink">
        <Container className="py-[3.6rem]">
          <div className="max-w-[46rem]">
            {sections.map((s, i) => (
              <section key={s.heading} className={i === 0 ? "" : "mt-[2.4rem]"}>
                <h2 className="text-[1.125rem] font-semibold tracking-[-0.012em]">{s.heading}</h2>
                {s.body.map((para) => (
                  <p key={para} className="mt-[0.7rem] text-[0.9375rem] leading-[1.65] text-ink/75">
                    {para}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </Container>
      </section>
    </PageShell>
  );
}
