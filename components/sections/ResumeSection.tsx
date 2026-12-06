import fs from "node:fs";
import path from "node:path";
import { ArrowUpRight, Download, FileText } from "lucide-react";
import { profile } from "@/content/profile";
import type { DocumentItem } from "@/content/types";
import { sections, ui } from "@/content/ui";
import { t, type Locale } from "@/lib/i18n";
import { buttonClass } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

function DocumentGroup({
  heading,
  items,
  lang,
}: {
  heading: string;
  items: DocumentItem[];
  lang: Locale;
}) {
  return (
    <div>
      <h3 className="label mb-4 text-accent">{heading}</h3>
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((item) => {
          const filePath = path.join(process.cwd(), "public", item.href.replace(/^\//, ""));
          const exists = fs.existsSync(filePath);
          const label = t(item.label, lang);
          const subtitle = t(item.subtitle, lang);

          return (
            <article
              key={item.href}
              className="flex flex-col justify-between rounded-card border border-line bg-surface p-5"
            >
              <div>
                <div className="flex items-start gap-2.5">
                  <FileText aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" strokeWidth={1.75} />
                  <h4 className="text-[16px] font-semibold leading-snug text-ink">{label}</h4>
                </div>
                <p className="mt-2.5 text-[14px] leading-relaxed text-muted">{subtitle}</p>
              </div>

              {exists ? (
                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClass("primary", "px-4 py-2 text-[14px]")}
                  >
                    <span>{t(ui.resume.preview, lang)}</span>
                    <ArrowUpRight aria-hidden className="size-3.5" strokeWidth={1.75} />
                  </a>
                  <a
                    href={item.href}
                    download
                    className={buttonClass("secondary", "px-4 py-2 text-[14px]")}
                  >
                    <Download aria-hidden className="size-3.5" strokeWidth={1.75} />
                    <span>{t(ui.resume.download, lang)}</span>
                  </a>
                </div>
              ) : (
                <div className="mt-5 border-t border-line pt-4">
                  <span className="label text-muted">{t(ui.resume.pending, lang)}</span>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

export function ResumeSection({ lang }: { lang: Locale }) {
  const title = t(sections.find((s) => s.id === "resume")!.title, lang);
  const cvs = profile.resume.filter((d) => d.kind === "cv");
  const portfolios = profile.resume.filter((d) => d.kind === "portfolio");

  return (
    <Section id="resume" title={title}>
      <p className="max-w-[58ch] text-body text-muted">{t(ui.resume.intro, lang)}</p>

      <div className="mt-10 space-y-10">
        <DocumentGroup
          heading={t(ui.resume.cvGroupTitle, lang)}
          items={cvs}
          lang={lang}
        />
        <DocumentGroup
          heading={t(ui.resume.portfolioGroupTitle, lang)}
          items={portfolios}
          lang={lang}
        />
      </div>
    </Section>
  );
}
