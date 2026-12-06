import { ArrowUpRight, Mail } from "lucide-react";
import { profile } from "@/content/profile";
import { sections, ui } from "@/content/ui";
import { t, type Locale } from "@/lib/i18n";
import { buttonClass } from "@/components/ui/Button";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { Section } from "@/components/ui/Section";
import { MagneticButton } from "@/components/motion/MagneticButton";

export function ContactSection({ lang }: { lang: Locale }) {
  const title = t(sections.find((s) => s.id === "contact")!.title, lang);
  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    t(ui.contact.emailSubject, lang)
  )}`;

  return (
    <Section id="contact" title={title}>
      <div className="max-w-[46ch]">
        <p className="text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-3xl">
          {t(ui.contact.headline, lang)}
        </p>
        <p className="mt-3 font-mono text-[15px] text-muted">{profile.email}</p>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <MagneticButton>
          <a href={mailtoHref} className={buttonClass("primary")}>
            <Mail aria-hidden className="size-4" strokeWidth={1.75} />
            <span>{t(ui.contact.sendEmail, lang)}</span>
          </a>
        </MagneticButton>

        <CopyEmailButton
          email={profile.email}
          label={t(ui.contact.copyEmail, lang)}
          copiedLabel={t(ui.contact.copied, lang)}
        />

        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass("secondary")}
        >
          <span>{t(ui.contact.github, lang)}</span>
          <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.75} />
        </a>

        {profile.linkedin && (
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass("secondary")}
          >
            <span>{t(ui.contact.linkedin, lang)}</span>
            <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.75} />
          </a>
        )}
      </div>
    </Section>
  );
}
