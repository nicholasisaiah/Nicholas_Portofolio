import { notFound } from "next/navigation";
import { profile } from "@/content/profile";
import { sections, ui } from "@/content/ui";
import { isLocale, t } from "@/lib/i18n";

/**
 * Phase 0 shell: hero text plus empty, anchored sections.
 * Real sections are built in Phase 1.
 */
export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <>
      <section aria-labelledby="hero-title" className="container-content py-24 md:py-36">
        <p className="label mb-6 inline-flex items-center gap-2 text-muted">
          <span aria-hidden className="size-2 rounded-full bg-accent" />
          {t(profile.status, lang)}
        </p>
        <h1 id="hero-title" className="max-w-[18ch] text-hero font-semibold">
          {t(profile.headline, lang)}
        </h1>
        <p className="mt-6 max-w-[52ch] text-body text-muted">{t(profile.sub, lang)}</p>
      </section>

      {sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          aria-labelledby={`${section.id}-title`}
          className="container-content border-t border-line py-16 md:py-24"
        >
          <h2 id={`${section.id}-title`} className="text-section font-semibold">
            {t(section.title, lang)}
          </h2>
          <p className="mt-4 text-muted">{t(ui.placeholder.comingSoon, lang)}</p>
        </section>
      ))}
    </>
  );
}
