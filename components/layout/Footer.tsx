import { cacheLife } from "next/cache";
import { ArrowUp } from "lucide-react";
import { profile } from "@/content/profile";
import { ui } from "@/content/ui";
import { t, type Locale } from "@/lib/i18n";
import { Toggles } from "@/components/toggles/Toggles";

async function getYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer({ lang }: { lang: Locale }) {
  const year = await getYear();

  return (
    <footer className="border-t border-line">
      <div className="container-content flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="label text-muted">
          © {year} {profile.name}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <a
            href="#top"
            className="label inline-flex h-11 items-center gap-2 rounded-pill px-3 text-ink hover:bg-line/60"
          >
            <ArrowUp aria-hidden className="size-4" strokeWidth={1.75} />
            {t(ui.footer.backToTop, lang)}
          </a>
          <Toggles lang={lang} />
        </div>
      </div>
    </footer>
  );
}
