import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { locales } from "@/lib/i18n";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();

  const homeEntries: MetadataRoute.Sitemap = locales.map((lang) => ({
    url: `${base}/${lang}`,
    changeFrequency: "monthly",
    priority: 1,
    alternates: {
      languages: {
        en: `${base}/en`,
        id: `${base}/id`,
      },
    },
  }));

  const projectEntries: MetadataRoute.Sitemap = projects.flatMap((project) =>
    locales.map((lang) => ({
      url: `${base}/${lang}/projects/${project.slug}`,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${base}/en/projects/${project.slug}`,
          id: `${base}/id/projects/${project.slug}`,
        },
      },
    }))
  );

  return [...homeEntries, ...projectEntries];
}
