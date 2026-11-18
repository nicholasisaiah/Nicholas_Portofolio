"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { ui } from "@/content/ui";
import { t, type Locale } from "@/lib/i18n";

type Theme = "light" | "dark";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const getSnapshot = (): Theme =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";
const getServerSnapshot = (): Theme => "light";

export function ThemeToggle({ lang }: { lang: Locale }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const next: Theme = theme === "dark" ? "light" : "dark";

  function toggle() {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be unavailable (private mode); the theme still switches for this visit.
    }
  }

  const label = t(next === "dark" ? ui.a11y.switchToDark : ui.a11y.switchToLight, lang);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="inline-flex size-11 items-center justify-center rounded-pill text-ink hover:bg-line/60"
    >
      {/* Show the icon for the active theme: Sun in light mode, Moon in dark mode. */}
      <Sun aria-hidden className="size-[18px] dark:hidden" strokeWidth={1.75} />
      <Moon aria-hidden className="hidden size-[18px] dark:block" strokeWidth={1.75} />
    </button>
  );
}
