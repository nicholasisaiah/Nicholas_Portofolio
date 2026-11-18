import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import { profile } from "@/content/profile";
import { ui } from "@/content/ui";
import { t, type Locale } from "@/lib/i18n";
import { buttonClass } from "@/components/ui/Button";

function renderHeadline(headline: string, accentWord: string) {
  const index = headline.indexOf(accentWord);
  if (index === -1) return headline;

  const before = headline.slice(0, index);
  const after = headline.slice(index + accentWord.length);
  return (
    <>
      {before}
      <span className="underline decoration-accent decoration-[3px] underline-offset-[0.14em]">
        {accentWord}
      </span>
      {after}
    </>
  );
}

export function HeroSection({ lang }: { lang: Locale }) {
  const hasPortrait = fs.existsSync(path.join(process.cwd(), "public/images/profile.jpg"));
  const headline = t(profile.headline, lang);
  const accentWord = t(profile.accentWord, lang);

  return (
    <section aria-labelledby="hero-title" className="container-content py-20 md:py-28 lg:py-36">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className={hasPortrait ? "lg:col-span-9" : "lg:col-span-11"}>
          <p className="label mb-6 inline-flex items-center gap-2 rounded-pill border border-line bg-surface px-3.5 py-1.5 text-ink">
            <span aria-hidden className="size-2 rounded-full bg-accent" />
            {t(profile.status, lang)}
          </p>

          <h1 id="hero-title" className="max-w-[18ch] text-hero font-semibold text-ink">
            {renderHeadline(headline, accentWord)}
          </h1>

          <p className="mt-6 max-w-[52ch] text-body text-muted">{t(profile.sub, lang)}</p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#projects" className={buttonClass("primary")}>
              <span>{t(ui.hero.viewProjects, lang)}</span>
              <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.75} />
            </a>
            <a href="#resume" className={buttonClass("secondary")}>
              <FileText aria-hidden className="size-4" strokeWidth={1.75} />
              <span>{t(ui.hero.downloadCv, lang)}</span>
            </a>
          </div>
        </div>

        {hasPortrait && (
          <div className="lg:col-span-3 lg:justify-self-end">
            <div className="overflow-hidden rounded-card border border-line bg-surface p-1.5">
              <Image
                src="/images/profile.jpg"
                alt={t(ui.hero.portraitAlt, lang)}
                width={240}
                height={240}
                priority
                className="aspect-square w-36 rounded-[12px] object-cover sm:w-44 lg:w-56"
              />
            </div>
          </div>
        )}
      </div>

      <div className="mt-16 md:mt-24">
        <a
          href="#about"
          className="label inline-flex min-h-11 items-center gap-2 text-muted hover:text-ink"
        >
          <ArrowDown aria-hidden className="size-4 text-accent" strokeWidth={1.75} />
          <span>{t(ui.hero.scrollHint, lang)}</span>
        </a>
      </div>
    </section>
  );
}
