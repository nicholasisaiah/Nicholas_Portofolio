import { sections, ui } from "@/content/ui";
import { t, type Locale } from "@/lib/i18n";
import { Logo } from "@/components/ui/Logo";
import { Toggles } from "@/components/toggles/Toggles";
import { NavbarClient } from "@/components/motion/NavbarClient";
import { MobileMenu } from "./MobileMenu";

export function Navbar({ lang }: { lang: Locale }) {
  const links = sections
    .filter((s) => s.inNav)
    .map((s) => ({ id: s.id, href: `/${lang}#${s.id}`, label: t(s.title, lang) }));

  return (
    <NavbarClient
      logo={<Logo lang={lang} />}
      links={links}
      navLabel={t(ui.a11y.primaryNav, lang)}
      rightSlot={
        <div className="flex items-center gap-1">
          <Toggles lang={lang} />
          <MobileMenu
            links={links}
            labels={{ open: t(ui.a11y.openMenu, lang), close: t(ui.a11y.closeMenu, lang) }}
            navLabel={t(ui.a11y.primaryNav, lang)}
          />
        </div>
      }
    />
  );
}
