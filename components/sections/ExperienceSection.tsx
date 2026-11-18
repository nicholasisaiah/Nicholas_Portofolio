import { experience } from "@/content/experience";
import { sections, ui } from "@/content/ui";
import { t, type Locale } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";
import { ExperienceTimeline } from "@/components/motion/ExperienceTimeline";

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

  return (
    <Section id="experience" title={title}>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <ExperienceTimeline heading={t(ui.experience.workTitle, lang)} items={toEntries("work")} />
        <ExperienceTimeline
          heading={t(ui.experience.orgTitle, lang)}
          items={toEntries("organization")}
        />
      </div>
    </Section>
  );
}
