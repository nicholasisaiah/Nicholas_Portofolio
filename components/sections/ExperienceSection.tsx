import { experience } from "@/content/experience";
import type { ExperienceItem } from "@/content/types";
import { sections, ui } from "@/content/ui";
import { t, type Locale } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";

function TimelineGroup({
  heading,
  items,
  lang,
}: {
  heading: string;
  items: ExperienceItem[];
  lang: Locale;
}) {
  return (
    <div>
      <h3 className="label mb-6 text-accent">{heading}</h3>
      <ol className="relative space-y-8 border-l border-line pl-6">
        {items.map((item) => (
          <li key={`${item.org.en}-${item.period.en}`} className="relative">
            <span
              aria-hidden
              className="absolute -left-[29px] top-1.5 size-2.5 rounded-full border-2 border-accent bg-bg"
            />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="text-lg font-semibold text-ink">{t(item.role, lang)}</h4>
              <span className="label text-muted">{t(item.period, lang)}</span>
            </div>
            <p className="mt-0.5 text-[15px] font-medium text-muted">{t(item.org, lang)}</p>
            <p className="mt-2 max-w-[65ch] text-[15px] leading-relaxed text-ink">
              {t(item.description, lang)}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ExperienceSection({ lang }: { lang: Locale }) {
  const title = t(sections.find((s) => s.id === "experience")!.title, lang);
  const work = experience.filter((e) => e.group === "work");
  const orgs = experience.filter((e) => e.group === "organization");

  return (
    <Section id="experience" title={title}>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <TimelineGroup heading={t(ui.experience.workTitle, lang)} items={work} lang={lang} />
        <TimelineGroup heading={t(ui.experience.orgTitle, lang)} items={orgs} lang={lang} />
      </div>
    </Section>
  );
}
