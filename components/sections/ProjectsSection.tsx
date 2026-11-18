import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/projects";
import { sections, ui } from "@/content/ui";
import { t, type Locale } from "@/lib/i18n";
import { Pill } from "@/components/ui/Pill";
import { Section } from "@/components/ui/Section";

export function ProjectsSection({ lang }: { lang: Locale }) {
  const title = t(sections.find((s) => s.id === "projects")!.title, lang);
  const featured = projects.filter((p) => p.featured);

  return (
    <Section id="projects" title={title}>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((project) => {
          const roleLabel =
            project.role === "group" ? ui.projects.roleGroup : ui.projects.roleIndividual;

          return (
            <article
              key={project.slug}
              className="group flex flex-col overflow-hidden rounded-card border border-line bg-surface"
            >
              <Link
                href={`/${lang}/projects/${project.slug}`}
                className="flex flex-1 flex-col focus-visible:outline-offset-[-3px]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-bg">
                  {project.cover.src ? (
                    <Image
                      src={project.cover.src}
                      alt={t(project.cover.alt, lang)}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center px-6 text-center">
                      <span className="label text-muted">{t(ui.projects.coverPending, lang)}</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <Pill variant="accent">{t(roleLabel, lang)}</Pill>
                    <span className="label text-muted">{t(project.period, lang)}</span>
                  </div>

                  <h3 className="text-xl font-semibold text-ink">{t(project.title, lang)}</h3>

                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">
                    {t(project.summary, lang)}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 4).map((tech) => (
                      <li key={tech}>
                        <Pill>{tech}</Pill>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-[15px] font-medium text-accent">
                    <span>{t(ui.projects.viewDetail, lang)}</span>
                    <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.75} />
                  </div>
                </div>
              </Link>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
