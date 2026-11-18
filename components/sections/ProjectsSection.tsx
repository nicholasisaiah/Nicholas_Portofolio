import { projects } from "@/content/projects";
import { sections, ui } from "@/content/ui";
import { t, type Locale } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";
import { ProjectCard } from "@/components/motion/ProjectCard";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";

export function ProjectsSection({ lang }: { lang: Locale }) {
  const title = t(sections.find((s) => s.id === "projects")!.title, lang);
  const featured = projects.filter((p) => p.featured);

  return (
    <Section id="projects" title={title}>
      <RevealGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((project) => {
          const roleLabel =
            project.role === "group" ? ui.projects.roleGroup : ui.projects.roleIndividual;

          return (
            <RevealItem key={project.slug} className="flex">
              <ProjectCard
                href={`/${lang}/projects/${project.slug}`}
                coverSrc={project.cover.src}
                coverAlt={t(project.cover.alt, lang)}
                coverPendingLabel={t(ui.projects.coverPending, lang)}
                roleLabel={t(roleLabel, lang)}
                period={t(project.period, lang)}
                title={t(project.title, lang)}
                summary={t(project.summary, lang)}
                tech={project.tech}
                viewDetailLabel={t(ui.projects.viewDetail, lang)}
                cursorViewLabel={t(ui.projects.cursorView, lang)}
              />
            </RevealItem>
          );
        })}
      </RevealGroup>
    </Section>
  );
}
