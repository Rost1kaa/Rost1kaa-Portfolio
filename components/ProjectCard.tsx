import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ProjectMedia } from "@/components/ProjectMedia";
import { Reveal } from "@/components/Reveal";
import type { Project, ProjectId } from "@/data/projects";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";

type WorkDict = Dictionary["work"];
type ProjectCopy = WorkDict["projects"][ProjectId];

type CardProps = {
  project: Project;
  copy: ProjectCopy;
  index: string;
  dict: WorkDict;
  locale: Locale;
};

export function projectHref(locale: Locale, id: ProjectId) {
  return `/${locale}/work/${id}`;
}

function Meta({ index, category }: { index: string; category: string }) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
      <span className="text-paper">{index}</span>
      <span aria-hidden="true" className="text-line">
        /
      </span>
      <span>{category}</span>
    </p>
  );
}

function Tech({
  items,
  title,
  label,
  className = "",
}: {
  items: readonly string[];
  title: string;
  label: string;
  className?: string;
}) {
  return (
    <ul aria-label={`${label} ${title}`} className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((item) => (
        <li
          key={item}
          className="border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function Highlights({
  items,
  title,
  label,
  className = "",
}: {
  items: readonly string[];
  title: string;
  label: string;
  className?: string;
}) {
  return (
    <ul aria-label={`${label} ${title}`} className={`border-t border-line ${className}`}>
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 border-b border-line py-2.5 text-sm leading-relaxed text-paper/85"
        >
          <span aria-hidden="true" className="font-mono text-muted">
            +
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Invisible overlay link that makes the whole card open the details page.
 * It sits above the card content; external links use `relative z-10` to stay
 * clickable. The title link stays the accessible, keyboard-focusable link.
 */
function CardOverlay({ href }: { href: string }) {
  return (
    <Link
      href={href}
      aria-hidden="true"
      tabIndex={-1}
      className="absolute inset-0 z-[1] cursor-pointer"
    />
  );
}

const TITLE_LINK = "link-underline link-underline--group";

/**
 * BTA LAB: full-width featured project.
 * The title link stretches over the card, so the whole card opens the details page.
 */
export function FeaturedProject({ project, copy, index, dict, locale }: CardProps) {
  const href = projectHref(locale, project.id);
  const { live } = project.links;

  return (
    <Reveal>
      <article className="group relative">
        <ProjectMedia
          image={project.image}
          alt={copy.coverAlt}
          title={copy.title}
          sizes="(min-width: 1360px) 1200px, (min-width: 768px) 92vw, 100vw"
        />

        <div className="mt-7 grid gap-y-9 md:mt-9 md:grid-cols-12 md:gap-x-8 lg:gap-x-12">
          <div className="md:col-span-7">
            <Meta index={index} category={copy.category} />
            <h3 className="mt-4 text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.035em] md:text-5xl lg:text-6xl">
              <Link href={href}>
                {copy.title}
                <span className="sr-only"> — {dict.viewProject}</span>
              </Link>
            </h3>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              {copy.description}
            </p>
            {project.tech?.length ? (
              <Tech
                items={project.tech}
                title={copy.title}
                label={dict.techLabel}
                className="mt-7"
              />
            ) : null}

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-flex h-12 items-center gap-2.5 border border-paper bg-paper px-5 text-sm font-medium text-ink transition-colors duration-300 group-hover:bg-transparent group-hover:text-paper"
              >
                {dict.viewProject}
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              {live ? (
                <a
                  href={live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/live relative z-10 inline-flex h-12 items-center gap-2 border border-line px-5 text-sm font-medium text-paper transition-colors duration-300 hover:border-paper hover:bg-paper hover:text-ink"
                >
                  {dict.live}
                  <ArrowUpRight
                    className="size-4 transition-transform duration-300 group-hover/live:-translate-y-0.5 group-hover/live:translate-x-0.5"
                    aria-hidden="true"
                  />
                  <span className="sr-only">
                    {copy.title} — {dict.opensNewTab}
                  </span>
                </a>
              ) : null}
            </div>
          </div>

          <div className="md:col-span-5 lg:pl-4">
            <Highlights
              items={copy.highlights}
              title={copy.title}
              label={dict.highlightsLabel}
            />
          </div>
        </div>
        <CardOverlay href={href} />
      </article>
    </Reveal>
  );
}

/**
 * Grid card for the other projects. Same 16:10 preview frame as the featured
 * project, with a compact editorial caption below it.
 */
export function ProjectCard({ project, copy, index, dict, locale }: CardProps) {
  const href = projectHref(locale, project.id);
  const { live } = project.links;

  return (
    <Reveal className="h-full">
      <article className="group relative flex h-full flex-col">
        <ProjectMedia
          image={project.image}
          alt={copy.coverAlt}
          title={copy.title}
          sizes="(min-width: 1280px) 580px, (min-width: 768px) 45vw, 100vw"
        />

        <div className="flex flex-1 flex-col pt-6 md:pt-7">
          <Meta index={index} category={copy.category} />
          <h3 className="mt-3 text-balance text-2xl font-medium leading-tight tracking-[-0.025em] md:text-[1.75rem]">
            <Link href={href} className={TITLE_LINK}>
              {copy.title}
              <span className="sr-only"> — {dict.viewProject}</span>
            </Link>
          </h3>
          <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-muted">
            {copy.description}
          </p>
          {project.tech?.length ? (
            <Tech
              items={project.tech}
              title={copy.title}
              label={dict.techLabel}
              className="mt-5"
            />
          ) : null}

          <div className="mt-auto pt-7">
            <div className="flex items-center justify-between gap-4 border-t border-line pt-5">
              <span
                aria-hidden="true"
                className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-paper"
              >
                {dict.viewProject}
                <span className="flex size-9 items-center justify-center border border-line text-paper transition-colors duration-300 group-hover:border-paper group-hover:bg-paper group-hover:text-ink">
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </span>

              {live ? (
                <a
                  href={live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/live relative z-10 inline-flex items-center gap-1.5 text-sm text-muted transition-colors duration-300 hover:text-paper"
                >
                  <span className="link-underline">{dict.live}</span>
                  <ArrowUpRight
                    className="size-4 transition-transform duration-300 group-hover/live:-translate-y-0.5 group-hover/live:translate-x-0.5"
                    aria-hidden="true"
                  />
                  <span className="sr-only">
                    {copy.title} — {dict.opensNewTab}
                  </span>
                </a>
              ) : null}
            </div>
          </div>
        </div>
        <CardOverlay href={href} />
      </article>
    </Reveal>
  );
}
