import { notFound } from "next/navigation";
import { profile } from "@/content/profile";
import { isLocale, t } from "@/lib/i18n";
import { getSiteUrl } from "@/lib/site";
import { HeroSection } from "@/components/sections/HeroSection";
import { HighlightsSection } from "@/components/sections/HighlightsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { CertificatesSection } from "@/components/sections/CertificatesSection";
import { ResumeSection } from "@/components/sections/ResumeSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: `${getSiteUrl()}/${lang}`,
    email: `mailto:${profile.email}`,
    description: t(profile.sub, lang),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jakarta",
      addressCountry: "ID",
    },
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: profile.education[0]?.school,
    },
    sameAs: [profile.github, ...(profile.linkedin ? [profile.linkedin] : [])],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection lang={lang} />
      <HighlightsSection lang={lang} />
      <ProjectsSection lang={lang} />
      <AboutSection lang={lang} />
      <SkillsSection lang={lang} />
      <ExperienceSection lang={lang} />
      <CertificatesSection lang={lang} />
      <ResumeSection lang={lang} />
      <ContactSection lang={lang} />
    </>
  );
}
