import fs from "node:fs";
import path from "node:path";
import { Download } from "lucide-react";
import { profile } from "@/content/profile";
import { sections, ui } from "@/content/ui";
import { t, type Locale } from "@/lib/i18n";
import { buttonClass } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

export function ResumeSection({ lang }: { lang: Locale }) {
  const title = t(sections.find((s) => s.id === "resume")!.title, lang);

  return (
    <Section id="resume" title={title}>
      <p className="max-w-[54ch] text-body text-muted">{t(ui.resume.intro, lang)}</p>

      <div className="mt-8 flex flex-wrap gap-3">
        {profile.resume.map((item) => {
          const filePath = path.join(process.cwd(), "public", item.href.replace(/^\//, ""));
          const exists = fs.existsSync(filePath);
          const label = t(item.label, lang);

          if (exists) {
            return (
              <a key={item.href} href={item.href} download className={buttonClass("secondary")}>
                <Download aria-hidden className="size-4" strokeWidth={1.75} />
                <span>{label}</span>
              </a>
            );
          }

          return (
            <button
              key={item.href}
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex min-h-11 cursor-not-allowed items-center gap-2 rounded-pill border border-line bg-surface px-6 py-2.5 text-[15px] font-medium text-muted opacity-70"
            >
              <Download aria-hidden className="size-4" strokeWidth={1.75} />
              <span>{label}</span>
              <span className="label text-muted">· {t(ui.resume.pending, lang)}</span>
            </button>
          );
        })}
      </div>
    </Section>
  );
}
