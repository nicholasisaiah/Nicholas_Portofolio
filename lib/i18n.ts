import type { Localized } from "@/content/types";

export const locales = ["en", "id"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Pick the string for the given locale. Falls back to English when the
 * translation is missing and logs a warning in development.
 */
export function t(field: Localized, lang: Locale): string {
  const value = field[lang];
  if (value && value.trim() !== "") return value;
  if (process.env.NODE_ENV === "development") {
    console.warn(`[i18n] Missing "${lang}" translation, falling back to "en":`, field.en);
  }
  return field.en;
}

/** Swap the locale segment of a pathname, e.g. /en/projects/x -> /id/projects/x */
export function switchLocalePath(pathname: string, target: Locale): string {
  const segments = pathname.split("/");
  if (segments.length > 1 && isLocale(segments[1] ?? "")) {
    segments[1] = target;
    return segments.join("/") || `/${target}`;
  }
  return `/${target}${pathname === "/" ? "" : pathname}`;
}

export const otherLocale = (lang: Locale): Locale => (lang === "en" ? "id" : "en");
