import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { HighlightsSection } from "@/components/sections/HighlightsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { CertificatesSection } from "@/components/sections/CertificatesSection";
import { ResumeSection } from "@/components/sections/ResumeSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <>
      <HeroSection lang={lang} />
      <AboutSection lang={lang} />
      <HighlightsSection lang={lang} />
      <ProjectsSection lang={lang} />
      <SkillsSection lang={lang} />
      <ExperienceSection lang={lang} />
      <CertificatesSection lang={lang} />
      <ResumeSection lang={lang} />
      <ContactSection lang={lang} />
    </>
  );
}
