import Link from "next/link";
import { profile } from "@/content/profile";
import { ui } from "@/content/ui";
import { t, type Locale } from "@/lib/i18n";

/** "NI" wordmark in Geist with a small accent dot (PRD 2.3). */
export function Logo({ lang }: { lang: Locale }) {
  return (
    <Link
      href={`/${lang}`}
      aria-label={t(ui.a11y.home, lang)}
      className="inline-flex h-11 items-center gap-0.5 text-xl font-semibold tracking-[-0.04em] text-ink"
    >
      <span aria-hidden>{profile.initials}</span>
      <span aria-hidden className="mb-1 size-1.5 self-end rounded-full bg-accent" />
    </Link>
  );
}
