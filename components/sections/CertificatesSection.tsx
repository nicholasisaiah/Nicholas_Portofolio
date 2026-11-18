import { certificates } from "@/content/certificates";
import { sections, ui } from "@/content/ui";
import { t, type Locale } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";
import { CertificatesGrid } from "./CertificatesGrid";

export function CertificatesSection({ lang }: { lang: Locale }) {
  const title = t(sections.find((s) => s.id === "certificates")!.title, lang);

  const items = certificates.map((cert) => ({
    title: t(cert.title, lang),
    issuer: cert.issuer,
    date: t(cert.date, lang),
    description: t(cert.description, lang),
    verifyUrl: cert.verifyUrl,
    imageSrc: cert.image.src,
    imageAlt: t(cert.image.alt, lang),
  }));

  return (
    <Section id="certificates" title={title}>
      <CertificatesGrid
        items={items}
        labels={{
          verify: t(ui.certificates.verify, lang),
          enlarge: t(ui.projects.enlargeImage, lang),
          close: t(ui.projects.closeLightbox, lang),
          previous: t(ui.projects.previousImage, lang),
          next: t(ui.projects.nextImage, lang),
          zoomIn: t(ui.projects.zoomIn, lang),
          zoomOut: t(ui.projects.zoomOut, lang),
          resetZoom: t(ui.projects.resetZoom, lang),
        }}
      />
    </Section>
  );
}
