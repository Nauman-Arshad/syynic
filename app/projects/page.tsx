import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { CtaButtons } from "@/components/ui/CtaButtons";
import { Projects } from "@/components/sections/Projects";
import { getProjects, getProjectsPage } from "@/lib/cms";
import { links, site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const intro = await getProjectsPage();
  return { title: `Projects — ${site.name}`, description: intro.intro };
}

export default async function ProjectsPage() {
  const [projectsIntro, projects] = await Promise.all([getProjectsPage(), getProjects()]);

  return (
    <PageShell>
      <PageHero eyebrow={projectsIntro.eyebrow} title={projectsIntro.headline} intro={projectsIntro.intro} />

      <Projects projects={projects} embedded />

      <section className="bg-page pb-[4.5rem] pt-[1rem]">
        <Container>
          <Reveal>
            <Card className="flex flex-col items-start gap-6 p-[2rem] hover:translate-y-0 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-[1.5rem] font-medium leading-[1.15] tracking-[-0.02em]">Want to see the numbers behind these?</h2>
                <p className="mt-[0.5rem] max-w-[44ch] text-[0.9375rem] leading-[1.55] text-ink/75">
                  The case studies tell the outcome story for several of these builds. Or tell us what you need and we will scope it.
                </p>
              </div>
              <CtaButtons secondary={{ label: "Read the case studies", href: links.work }} />
            </Card>
          </Reveal>
        </Container>
      </section>
    </PageShell>
  );
}
