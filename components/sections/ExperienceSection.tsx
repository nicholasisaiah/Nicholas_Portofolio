import { experience, experiencePhotos } from "@/content/experience";
import { sections, ui } from "@/content/ui";
import { t, type Locale } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";
import { ExperienceTimeline } from "@/components/motion/ExperienceTimeline";
import { ProjectGallery } from "@/components/projects/ProjectGallery";

export function ExperienceSection({ lang }: { lang: Locale }) {
  const title = t(sections.find((s) => s.id === "experience")!.title, lang);

  const toEntries = (group: "work" | "organization") =>
    experience
      .filter((e) => e.group === group)
      .map((item) => ({
        key: `${item.org.en}-${item.period.en}`,
        role: t(item.role, lang),
        org: t(item.org, lang),
        period: t(item.period, lang),
        description: t(item.description, lang),
      }));

  const photos = experiencePhotos.map((img) => ({
    src: img.src,
    alt: t(img.alt, lang),
    caption: t(img.caption, lang),
  }));

  return (
    <Section id="experience" title={title}>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <ExperienceTimeline heading={t(ui.experience.workTitle, lang)} items={toEntries("work")} />
        <ExperienceTimeline
          heading={t(ui.experience.orgTitle, lang)}
          items={toEntries("organization")}
        />
      </div>

      <div className="mt-14 border-t border-line pt-12">
        <h3 className="label mb-6 text-muted">{t(ui.experience.documentationTitle, lang)}</h3>
        <ProjectGallery
          items={photos}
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
      </div>
    </Section>
  );
}
