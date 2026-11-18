import Link from "next/link";
import { lang as getLang } from "next/root-params";
import { ui } from "@/content/ui";
import { defaultLocale, isLocale, t } from "@/lib/i18n";

/** Friendly, localized 404 rendered inside the [lang] layout. */
export default async function NotFound() {
  const raw = await getLang();
  const lang = isLocale(raw) ? raw : defaultLocale;

  return (
    <section className="container-content py-24 md:py-36">
      <p className="label mb-6 text-accent">{t(ui.notFound.eyebrow, lang)}</p>
      <h1 className="max-w-[18ch] text-section font-semibold">{t(ui.notFound.title, lang)}</h1>
      <p className="mt-4 max-w-[52ch] text-muted">{t(ui.notFound.body, lang)}</p>
      <Link
        href={`/${lang}`}
        className="mt-10 inline-flex min-h-11 items-center rounded-pill bg-accent px-6 font-medium text-accent-ink"
      >
        {t(ui.notFound.cta, lang)}
      </Link>
    </section>
  );
}
