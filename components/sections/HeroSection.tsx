import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import { profile } from "@/content/profile";
import { ui } from "@/content/ui";
import { t, type Locale } from "@/lib/i18n";
import { buttonClass } from "@/components/ui/Button";
import { HeroMotion } from "@/components/motion/HeroMotion";
import { MagneticButton } from "@/components/motion/MagneticButton";

export function HeroSection({ lang }: { lang: Locale }) {
  const hasPortrait = fs.existsSync(path.join(process.cwd(), "public/images/profile.jpg"));

  const statusNode = (
    <p className="label mb-6 inline-flex items-center gap-2 rounded-pill border border-line bg-surface px-3.5 py-1.5 text-ink">
      <span aria-hidden className="size-2 rounded-full bg-accent" />
      {t(profile.status, lang)}
    </p>
  );

  const subNode = <p className="mt-6 max-w-[52ch] text-body text-muted">{t(profile.sub, lang)}</p>;

  const actionsNode = (
    <div className="mt-10 flex flex-wrap items-center gap-3">
      <MagneticButton>
        <a href="#projects" className={buttonClass("primary")}>
          <span>{t(ui.hero.viewProjects, lang)}</span>
          <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.75} />
        </a>
      </MagneticButton>
      <a href="#resume" className={buttonClass("secondary")}>
        <FileText aria-hidden className="size-4" strokeWidth={1.75} />
        <span>{t(ui.hero.downloadCv, lang)}</span>
      </a>
    </div>
  );

  const portraitNode = hasPortrait ? (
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
  ) : undefined;

  const scrollHintNode = (
    <a
      href="#about"
      className="label inline-flex min-h-11 items-center gap-2 text-muted hover:text-ink"
    >
      <ArrowDown aria-hidden className="size-4 text-accent" strokeWidth={1.75} />
      <span>{t(ui.hero.scrollHint, lang)}</span>
    </a>
  );

  return (
    <section aria-labelledby="hero-title" className="container-content py-20 md:py-28 lg:py-36">
      <HeroMotion
        status={statusNode}
        headline={t(profile.headline, lang)}
        accentWord={t(profile.accentWord, lang)}
        sub={subNode}
        actions={actionsNode}
        portrait={portraitNode}
        scrollHint={scrollHintNode}
      />
    </section>
  );
}
