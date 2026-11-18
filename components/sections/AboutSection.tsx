import { profile } from "@/content/profile";
import { sections, ui } from "@/content/ui";
import { t, type Locale } from "@/lib/i18n";
import { Pill } from "@/components/ui/Pill";
import { Section } from "@/components/ui/Section";

export function AboutSection({ lang }: { lang: Locale }) {
  const title = t(sections.find((s) => s.id === "about")!.title, lang);

  return (
    <Section id="about" title={title}>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-4 lg:col-span-7">
          {profile.about.map((sentence, idx) => (
            <p key={idx} className="max-w-[58ch] text-body text-ink">
              {t(sentence, lang)}
            </p>
          ))}

          <div className="pt-4">
            <p className="label mb-3 text-muted">{t(ui.about.pillarsLabel, lang)}</p>
            <ul className="flex flex-wrap gap-2">
              {profile.pillars.map((pillar) => (
                <li key={pillar.en}>
                  <Pill variant="accent">{t(pillar, lang)}</Pill>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <dl className="divide-y divide-line rounded-card border border-line bg-surface px-6 py-2 lg:col-span-5 lg:self-start">
          <div className="py-4">
            <dt className="label text-muted">{t(ui.about.locationLabel, lang)}</dt>
            <dd className="mt-1 text-[16px] font-medium text-ink">{t(profile.location, lang)}</dd>
          </div>

          <div className="py-4">
            <dt className="label text-muted">{t(ui.about.educationLabel, lang)}</dt>
            <dd className="mt-2 space-y-3">
              {profile.education.map((edu) => (
                <div key={edu.school}>
                  <p className="text-[16px] font-medium text-ink">{edu.school}</p>
                  <p className="text-[15px] text-muted">{t(edu.degree, lang)}</p>
                  <p className="label mt-1 text-muted">{t(edu.period, lang)}</p>
                </div>
              ))}
            </dd>
          </div>

          <div className="grid grid-cols-2 gap-4 py-4">
            <div>
              <dt className="label text-muted">{t(ui.about.gpaLabel, lang)}</dt>
              <dd className="mt-1 font-mono text-[16px] font-medium text-ink">{profile.gpa}</dd>
            </div>
            <div>
              <dt className="label text-muted">{t(ui.about.languagesLabel, lang)}</dt>
              <dd className="mt-1 text-[15px] text-muted">{t(profile.languages, lang)}</dd>
            </div>
          </div>
        </dl>
      </div>
    </Section>
  );
}
