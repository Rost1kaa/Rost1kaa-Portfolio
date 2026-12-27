import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/ProjectDetail";
import { getProject, isProjectId, projectIds } from "@/data/projects";
import { site } from "@/data/site";
import { getDictionary } from "@/i18n";
import { getOgLocale, isLocale, locales } from "@/i18n/config";

type ProjectParams = { locale: string; slug: string };

type ProjectPageProps = {
  params: Promise<ProjectParams>;
};

export const dynamicParams = false;

export function generateStaticParams(): ProjectParams[] {
  return locales.flatMap((locale) =>
    projectIds.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isProjectId(slug)) return {};

  const project = getProject(slug);
  const copy = getDictionary(locale).work.projects[slug];
  const path = `/${locale}/work/${slug}`;
  const languages = {
    ...Object.fromEntries(
      locales.map((code) => [code, `/${code}/work/${slug}`]),
    ),
    "x-default": `/en/work/${slug}`,
  };

  return {
    title: copy.title,
    description: copy.description,
    alternates: { canonical: path, languages },
    openGraph: {
      type: "website",
      locale: getOgLocale(locale),
      url: path,
      siteName: site.name,
      title: copy.title,
      description: copy.description,
      images: project.image
        ? [
            {
              url: project.image.src,
              width: project.image.width,
              height: project.image.height,
              alt: copy.coverAlt,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
      images: project.image ? [project.image.src] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isProjectId(slug)) notFound();

  const dict = getDictionary(locale);
  const project = getProject(slug);
  const position = projectIds.indexOf(slug);
  const nextId = projectIds[(position + 1) % projectIds.length];

  return (
    <ProjectDetail
      project={project}
      copy={dict.work.projects[slug]}
      index={String(position + 1).padStart(2, "0")}
      next={{ project: getProject(nextId), copy: dict.work.projects[nextId] }}
      dict={dict}
      locale={locale}
    />
  );
}
