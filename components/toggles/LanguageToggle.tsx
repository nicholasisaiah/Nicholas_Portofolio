"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ui } from "@/content/ui";
import { otherLocale, switchLocalePath, t, type Locale } from "@/lib/i18n";

const className =
  "label inline-flex h-11 min-w-11 items-center justify-center rounded-pill px-3 text-ink hover:bg-line/60";

function ToggleLink({ lang, href }: { lang: Locale; href: string }) {
  const target = otherLocale(lang);
  return (
    <Link
      href={href}
      hrefLang={target}
      lang={target}
      aria-label={t(ui.a11y.switchLanguage, lang)}
      className={className}
    >
      <span className="inline-flex items-center gap-1.5">
        <span className={lang === "en" ? "font-semibold text-ink" : "text-muted"}>
          {t(ui.language.en, lang)}
        </span>
        <span aria-hidden className="text-line">
          /
        </span>
        <span className={lang === "id" ? "font-semibold text-ink" : "text-muted"}>
          {t(ui.language.id, lang)}
        </span>
      </span>
    </Link>
  );
}

/** Swaps /en/... <-> /id/... while keeping the rest of the path. */
export function LanguageToggle({ lang }: { lang: Locale }) {
  const pathname = usePathname();
  return <ToggleLink lang={lang} href={switchLocalePath(pathname, otherLocale(lang))} />;
}

/** Suspense fallback: links to the other locale's home page. */
export function LanguageToggleFallback({ lang }: { lang: Locale }) {
  return <ToggleLink lang={lang} href={`/${otherLocale(lang)}`} />;
}
