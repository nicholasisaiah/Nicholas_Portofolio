import { ArrowUpRight } from "lucide-react";
import { certificates } from "@/content/certificates";
import { sections, ui } from "@/content/ui";
import { t, type Locale } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";

export function CertificatesSection({ lang }: { lang: Locale }) {
  const title = t(sections.find((s) => s.id === "certificates")!.title, lang);

  return (
    <Section id="certificates" title={title}>
      <RevealGroup className="grid gap-4 md:grid-cols-2">
        {certificates.map((cert) => (
          <RevealItem key={cert.title.en} className="h-full">
            <article className="flex h-full flex-col justify-between rounded-card border border-line bg-surface p-6">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="label text-muted">{cert.issuer}</p>
                  <p className="label text-muted">{t(cert.date, lang)}</p>
                </div>
                <h3 className="mt-2 text-lg font-semibold text-ink">{t(cert.title, lang)}</h3>
                <p className="mt-2 text-[15px] text-muted">{t(cert.description, lang)}</p>
              </div>

              {cert.verifyUrl && (
                <div className="mt-5 pt-2">
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-accent hover:underline"
                  >
                    <span>{t(ui.certificates.verify, lang)}</span>
                    <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.75} />
                  </a>
                </div>
              )}
            </article>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
