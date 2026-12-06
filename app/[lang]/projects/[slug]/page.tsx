import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getProject, projects } from "@/content/projects";
import { ui } from "@/content/ui";
import { isLocale, locales, t } from "@/lib/i18n";
import { buttonClass } from "@/components/ui/Button";
import { Pill } from "@/components/ui/Pill";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectGallery } from "@/components/projects/ProjectGallery";

export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const project = getProject(slug);
  if (!project) return {};

  const title = t(project.title, lang);
  const description = t(project.summary, lang);
  const fullTitle = `${title} | Nicholas Isaiah`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: `/${lang}/projects/${slug}`,
      languages: {
        en: `/en/projects/${slug}`,
        id: `/id/projects/${slug}`,
        "x-default": `/en/projects/${slug}`,
      },
    },
    openGraph: {
      type: "article",
      locale: lang === "id" ? "id_ID" : "en_US",
      title: fullTitle,
      description,
      url: `/${lang}/projects/${slug}`,
      ...(project.cover.src
        ? { images: [{ url: project.cover.src, alt: t(project.cover.alt, lang) }] }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(project.cover.src ? { images: [project.cover.src] } : {}),
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();

  const project = getProject(slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length]!;

  const galleryItems = project.gallery.map((img) => ({
    src: img.src,
    alt: t(img.alt, lang),
    caption: t(img.caption, lang),
  }));

  return (
    <article className="container-content py-16 md:py-24">
      <Link
        href={`/${lang}#projects`}
        className="label inline-flex min-h-11 items-center gap-2 text-muted hover:text-ink"
      >
        <ArrowLeft aria-hidden className="size-4" strokeWidth={1.75} />
        <span>{t(ui.projects.backToProjects, lang)}</span>
      </Link>

      {/* Hero */}
      <header className="mt-8 border-b border-line pb-12">
        <div className="flex flex-wrap items-center gap-3">
          <Pill variant="accent">{t(project.roleBadge, lang)}</Pill>
          {project.liveUrl && (
            <span className="label inline-flex items-center gap-1.5 rounded-pill border border-line bg-surface px-3 py-1.5 text-ink">
              <span aria-hidden className="size-2 rounded-full bg-accent" />
              {t(ui.projects.liveBadge, lang)}
            </span>
          )}
          <span className="label text-muted">{t(project.period, lang)}</span>
        </div>

        <h1 className="mt-5 max-w-[20ch] text-section font-semibold text-ink sm:text-5xl">
          {t(project.title, lang)}
        </h1>

        <p className="mt-5 max-w-[60ch] text-body text-muted">{t(project.summary, lang)}</p>

        <p className="mt-4 max-w-[60ch] text-[15px] text-ink">
          <span className="label mr-2 text-muted">{t(ui.projects.roleLabel, lang)}:</span>
          {t(project.roleDetail, lang)}
        </p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <li key={item}>
              <Pill>{item}</Pill>
            </li>
          ))}
        </ul>

        {(project.links.length > 0 || project.note) && (
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.links.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass(idx === 0 ? "primary" : "secondary")}
              >
                <span>{t(link.label, lang)}</span>
                <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.75} />
              </a>
            ))}
            {project.note && (
              <p className="label text-muted">{t(project.note, lang)}</p>
            )}
          </div>
        )}
      </header>

      {/* Hero cover visual */}
      {project.cover.src && (
        <div className="mt-10 overflow-hidden rounded-card border border-line bg-surface p-2 sm:p-4">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[12px] bg-bg">
            <Image
              src={project.cover.src}
              alt={t(project.cover.alt, lang)}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1120px"
              className="object-contain p-2 sm:p-4"
            />
          </div>
        </div>
      )}

      {/* Body sections (PRD 2.5) */}
      <div className="grid gap-12 py-12 md:py-16 lg:grid-cols-12">
        <Reveal className="space-y-12 lg:col-span-8">
          <section aria-labelledby="context-heading">
            <h2 id="context-heading" className="text-2xl font-semibold text-ink">
              {t(ui.projects.contextTitle, lang)}
            </h2>
            <p className="mt-3 max-w-[65ch] text-body text-ink">{t(project.context, lang)}</p>
          </section>

          <section aria-labelledby="built-heading">
            <h2 id="built-heading" className="text-2xl font-semibold text-ink">
              {t(ui.projects.builtTitle, lang)}
            </h2>
            <ul className="mt-4 space-y-3">
              {project.facts.map((fact) => (
                <li key={fact.en} className="flex gap-3 text-body text-ink">
                  <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{t(fact, lang)}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="results-heading">
            <h2 id="results-heading" className="text-2xl font-semibold text-ink">
              {t(ui.projects.resultsTitle, lang)}
            </h2>
            <ul className="mt-4 space-y-3">
              {project.results.map((result) => (
                <li key={result.en} className="flex gap-3 text-body text-ink">
                  <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{t(result, lang)}</span>
                </li>
              ))}
            </ul>
          </section>

          {project.lessons.length > 0 && (
            <section aria-labelledby="lessons-heading">
              <h2 id="lessons-heading" className="text-2xl font-semibold text-ink">
                {t(ui.projects.lessonsTitle, lang)}
              </h2>
              <ul className="mt-4 space-y-3">
                {project.lessons.map((lesson) => (
                  <li key={lesson.en} className="flex gap-3 text-body text-ink">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{t(lesson, lang)}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.nextSteps && project.nextSteps.length > 0 && (
            <section aria-labelledby="next-steps-heading">
              <h2 id="next-steps-heading" className="text-2xl font-semibold text-ink">
                {t(ui.projects.nextStepsTitle, lang)}
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.nextSteps.map((step) => (
                  <li key={step.en}>
                    <Pill>{t(step, lang)}</Pill>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </Reveal>
      </div>

      {/* Screenshot gallery */}
      <Reveal>
        <section aria-labelledby="screenshots-heading" className="border-t border-line py-12 md:py-16">
          <h2 id="screenshots-heading" className="mb-8 text-2xl font-semibold text-ink">
            {t(ui.projects.screenshotsTitle, lang)}
          </h2>
          <ProjectGallery
            items={galleryItems}
            labels={{
              pending: t(ui.projects.coverPending, lang),
              enlarge: t(ui.projects.enlargeImage, lang),
              close: t(ui.projects.closeLightbox, lang),
              previous: t(ui.projects.previousImage, lang),
              next: t(ui.projects.nextImage, lang),
              zoomIn: t(ui.projects.zoomIn, lang),
              zoomOut: t(ui.projects.zoomOut, lang),
              resetZoom: t(ui.projects.resetZoom, lang),
            }}
          />
        </section>
      </Reveal>

      {/* Next project */}
      <nav
        aria-label={t(ui.projects.nextProjectLabel, lang)}
        className="border-t border-line pt-12"
      >
        <Link
          href={`/${lang}/projects/${nextProject.slug}`}
          className="group flex items-center justify-between gap-4 rounded-card border border-line bg-surface p-6 hover:border-ink"
        >
          <div>
            <p className="label text-muted">{t(ui.projects.nextProjectLabel, lang)}</p>
            <p className="mt-1 text-xl font-semibold text-ink">{t(nextProject.title, lang)}</p>
          </div>
          <ArrowRight
            aria-hidden
            className="size-5 shrink-0 text-accent transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
            strokeWidth={1.75}
          />
        </Link>
      </nav>
    </article>
  );
}
