import { Suspense } from "react";
import type { Locale } from "@/lib/i18n";
import { LanguageToggle, LanguageToggleFallback } from "./LanguageToggle";
import { ThemeToggle } from "./ThemeToggle";

export function Toggles({ lang }: { lang: Locale }) {
  return (
    <div className="flex items-center gap-1">
      <Suspense fallback={<LanguageToggleFallback lang={lang} />}>
        <LanguageToggle lang={lang} />
      </Suspense>
      <ThemeToggle lang={lang} />
    </div>
  );
}
