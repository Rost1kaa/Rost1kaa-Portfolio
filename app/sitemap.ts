import type { MetadataRoute } from "next";
import { projectIds } from "@/data/projects";
import { site } from "@/data/site";
import { locales } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const homeLanguages = Object.fromEntries(
    locales.map((locale) => [locale, `${site.url}/${locale}`]),
  );

  const homePages: MetadataRoute.Sitemap = locales.map((locale) => ({
    url: `${site.url}/${locale}`,
    lastModified,
    changeFrequency: "monthly",
    priority: locale === "en" ? 1 : 0.8,
    alternates: { languages: homeLanguages },
  }));

  const projectPages: MetadataRoute.Sitemap = locales.flatMap((locale) =>
    projectIds.map((slug) => ({
      url: `${site.url}/${locale}/work/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: {
        languages: {
          ...Object.fromEntries(
            locales.map((code) => [code, `${site.url}/${code}/work/${slug}`]),
          ),
          "x-default": `${site.url}/en/work/${slug}`,
        },
      },
    })),
  );

  return [...homePages, ...projectPages];
}
