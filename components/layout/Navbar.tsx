import Link from "next/link";
import { sections, ui } from "@/content/ui";
import { t, type Locale } from "@/lib/i18n";
import { Logo } from "@/components/ui/Logo";
import { Toggles } from "@/components/toggles/Toggles";
import { MobileMenu } from "./MobileMenu";

export function Navbar({ lang }: { lang: Locale }) {
  const links = sections
    .filter((s) => s.inNav)
    .map((s) => ({ href: `/${lang}#${s.id}`, label: t(s.title, lang) }));

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <div className="container-content flex h-(--nav-h) items-center justify-between gap-4">
        <Logo lang={lang} />

        <nav aria-label={t(ui.a11y.primaryNav, lang)} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex h-11 items-center rounded-pill px-3 text-[15px] text-muted hover:text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <Toggles lang={lang} />
          <MobileMenu
            links={links}
            labels={{ open: t(ui.a11y.openMenu, lang), close: t(ui.a11y.closeMenu, lang) }}
            navLabel={t(ui.a11y.primaryNav, lang)}
          />
        </div>
      </div>
    </header>
  );
}
