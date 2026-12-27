import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { GitHubIcon } from "@/components/icons";
import { ProjectScreenshot } from "@/components/ProjectScreenshot";
import { Reveal } from "@/components/Reveal";
import { Stagger, StaggerItem } from "@/components/Stagger";
import type { Project, ProjectId } from "@/data/projects";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";

type ProjectCopy = Dictionary["work"]["projects"][ProjectId];

type ProjectDetailProps = {
  project: Project;
  copy: ProjectCopy;
  next: { project: Project; copy: ProjectCopy };
  index: string;
  dict: Dictionary;
  locale: Locale;
};

const FULL_SIZES = "(min-width: 1360px) 1200px, (min-width: 768px) 92vw, 100vw";
const HALF_SIZES = "(min-width: 1280px) 585px, (min-width: 768px) 46vw, 100vw";

const SOLID_BUTTON =
  "group/btn inline-flex h-12 items-center gap-2 border border-paper bg-paper px-5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-transparent hover:text-paper md:px-6";
const OUTLINE_BUTTON =
  "group/btn inline-flex h-12 items-center gap-2 border border-line px-5 text-sm font-medium text-paper transition-colors duration-300 hover:border-paper hover:bg-paper hover:text-ink md:px-6";

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Reveal className="grid gap-4 border-b border-line py-9 md:grid-cols-12 md:gap-8 md:py-11">
      <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted md:col-span-3">
        {label}
      </dt>
      <dd className="md:col-span-8 md:col-start-5">{children}</dd>
    </Reveal>
  );
}

export function ProjectDetail({
  project,
  copy,
  next,
  index,
  dict,
  locale,
}: ProjectDetailProps) {
  const { work, project: labels } = dict;
  const { live, source } = project.links;
  const backHref = `/${locale}#work`;
  const nextHref = `/${locale}/work/${next.project.id}`;
  const gallery = project.gallery ?? [];
  const technical = "technical" in copy ? copy.technical : undefined;
  const hasActions = Boolean(live || source);

  return (
    <article aria-labelledby="project-title">
      <header className="shell pb-12 pt-28 md:pb-16 md:pt-36">
        <Stagger>
          <StaggerItem>
            <Link
              href={backHref}
              className="group inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition-colors duration-300 hover:text-paper"
            >
              <ArrowLeft
                className="size-3.5 transition-transform duration-300 group-hover:-translate-x-1"
                aria-hidden="true"
              />
              {labels.back}
            </Link>
          </StaggerItem>

          <StaggerItem>
            <p className="mt-10 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.2em] text-muted md:mt-14">
              <span className="text-paper">{index}</span>
              <span aria-hidden="true" className="text-line">
                /
              </span>
              <span>{copy.category}</span>
            </p>
          </StaggerItem>

          <StaggerItem>
            <h1
              id="project-title"
              className="mt-5 max-w-[16ch] text-balance text-[clamp(2.6rem,7.4vw,6.5rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-paper"
            >
              {copy.title}
            </h1>
          </StaggerItem>

          <StaggerItem>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
              {copy.description}
            </p>
          </StaggerItem>

          {hasActions ? (
            <StaggerItem>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                {live ? (
                  <a
                    href={live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={SOLID_BUTTON}
                  >
                    {work.live}
                    <ArrowUpRight
                      className="size-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                      aria-hidden="true"
                    />
                    <span className="sr-only">
                      {copy.title} — {labels.opensNewTab}
                    </span>
                  </a>
                ) : null}
                {source ? (
                  <a
                    href={source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={OUTLINE_BUTTON}
                  >
                    <GitHubIcon className="size-4" />
                    {work.github}
                    <span className="sr-only">
                      {copy.title} — {labels.opensNewTab}
                    </span>
                  </a>
                ) : null}
              </div>
            </StaggerItem>
          ) : null}
        </Stagger>
      </header>

      {project.image ? (
        <div className="shell">
          <ProjectScreenshot
            src={project.image.src}
            width={project.image.width}
            height={project.image.height}
            alt={copy.coverAlt || copy.title}
            sizes={FULL_SIZES}
            eager
          />
        </div>
      ) : null}

      <section className="shell py-16 md:py-24 lg:py-28">
        <dl className="border-t border-line">
          <Row label={labels.overview}>
            <p className="max-w-2xl text-lg leading-relaxed text-paper/90 md:text-xl">
              {copy.purpose}
            </p>
          </Row>

          {technical?.length ? (
            <Row label={labels.technical}>
              <ul className="max-w-2xl border-t border-line">
                {technical.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 border-b border-line py-3.5 text-base leading-relaxed text-paper/90"
                  >
                    <span aria-hidden="true" className="font-mono text-muted">
                      +
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Row>
          ) : null}

          <Row label={labels.features}>
            <ul className="max-w-2xl border-t border-line">
              {copy.highlights.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 border-b border-line py-3.5 text-base leading-relaxed text-paper/90"
                >
                  <span aria-hidden="true" className="font-mono text-muted">
                    +
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Row>

          {project.tech?.length ? (
            <Row label={labels.tech}>
              <ul className="flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <li
                    key={item}
                    className="border border-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-paper/85"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Row>
          ) : null}

          <Row label={labels.contribution}>
            <p className="max-w-2xl text-lg leading-relaxed text-paper/90 md:text-xl">
              {copy.contribution}
            </p>
          </Row>
        </dl>
      </section>

      {gallery.length > 0 ? (
        <section
          id="screenshots"
          aria-labelledby="screenshots-title"
          className="shell pb-16 md:pb-24 lg:pb-28"
        >
          <Reveal>
            <h2
              id="screenshots-title"
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted"
            >
              {labels.screenshots}
            </h2>
          </Reveal>
          <div
            className={`mt-7 grid gap-6 md:gap-8 ${
              gallery.length > 1 ? "md:grid-cols-2" : ""
            }`}
          >
            {gallery.map((image, i) => (
              <ProjectScreenshot
                key={image.src}
                src={image.src}
                width={image.width}
                height={image.height}
                alt={copy.galleryAlts[i] ?? copy.title}
                sizes={gallery.length > 1 ? HALF_SIZES : FULL_SIZES}
              />
            ))}
          </div>
        </section>
      ) : null}

      <section className="border-t border-line">
        <div className="shell py-14 md:py-20">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
              {labels.next}
            </p>
            <Link
              href={nextHref}
              className="group mt-5 inline-flex items-center gap-4 md:gap-6"
            >
              <span className="link-underline text-balance text-3xl font-semibold leading-[1.02] tracking-[-0.035em] text-paper md:text-5xl lg:text-6xl">
                {next.copy.title}
              </span>
              <ArrowRight
                className="size-7 shrink-0 text-muted transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-paper md:size-9"
                aria-hidden="true"
              />
            </Link>
          </Reveal>

          <Reveal delay={0.08} className="mt-12 flex flex-wrap items-center gap-3 md:mt-16">
            <Link href={backHref} className={OUTLINE_BUTTON}>
              <ArrowLeft
                className="size-4 transition-transform duration-300 group-hover/btn:-translate-x-0.5"
                aria-hidden="true"
              />
              {labels.back}
            </Link>
            {live ? (
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                className={SOLID_BUTTON}
              >
                {work.live}
                <ArrowUpRight
                  className="size-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                  aria-hidden="true"
                />
                <span className="sr-only">
                  {copy.title} — {labels.opensNewTab}
                </span>
              </a>
            ) : null}
          </Reveal>
        </div>
      </section>
    </article>
  );
}
