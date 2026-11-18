import { skillGroups } from "@/content/profile";
import { sections, ui } from "@/content/ui";
import { t, type Locale } from "@/lib/i18n";
import { Pill } from "@/components/ui/Pill";
import { Section } from "@/components/ui/Section";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { SkillsMarquee } from "@/components/motion/SkillsMarquee";

const toolNames = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Flutter",
  "Python",
  "scikit-learn",
  "pandas",
  "PostgreSQL",
  "Supabase",
  "Linux",
  "Git",
  "Vercel",
];

export function SkillsSection({ lang }: { lang: Locale }) {
  const title = t(sections.find((s) => s.id === "skills")!.title, lang);

  return (
    <Section id="skills" title={title}>
      <SkillsMarquee tools={toolNames} ariaLabel={t(ui.a11y.toolsList, lang)} />

      <RevealGroup className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((group) => (
          <RevealItem key={group.title.en} className="h-full">
            <div className="h-full rounded-card border border-line bg-surface p-6">
              <h3 className="text-lg font-semibold text-ink">{t(group.title, lang)}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const label = typeof item === "string" ? item : t(item, lang);
                  return (
                    <li key={label}>
                      <Pill>{label}</Pill>
                    </li>
                  );
                })}
              </ul>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
