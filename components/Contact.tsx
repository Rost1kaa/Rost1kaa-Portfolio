import { ArrowUpRight } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { Stagger, StaggerItem } from "@/components/Stagger";
import { site } from "@/data/site";
import type { Dictionary } from "@/i18n";

export function Contact({ dict }: { dict: Dictionary["contact"] }) {
  const socials = [
    { label: dict.github, href: site.github, Icon: GitHubIcon },
    ...(site.linkedin
      ? [{ label: dict.linkedin, href: site.linkedin, Icon: LinkedInIcon }]
      : []),
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-line py-24 md:py-32 lg:py-40"
    >
      <div className="shell">
        <Stagger>
          <StaggerItem>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
              <span className="text-paper">{dict.index}</span>
              <span className="mx-2.5 text-line">/</span>04
            </p>
          </StaggerItem>
          <StaggerItem>
            <h2
              id="contact-title"
              aria-label={dict.titleFull}
              className="mt-6 max-w-[15ch] text-balance text-[clamp(2.5rem,7.2vw,6.75rem)] font-semibold leading-[0.98] tracking-[-0.04em]"
            >
              {dict.titleTop} <span className="text-muted">{dict.titleAccent}</span>
            </h2>
          </StaggerItem>
          <StaggerItem>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted md:mt-8 md:text-xl">
              {dict.description}
            </p>
          </StaggerItem>
        </Stagger>

        <Reveal delay={0.1} className="mt-12 md:mt-16">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex w-full max-w-xl flex-col items-start gap-3 border border-paper bg-paper px-6 py-5 text-base font-medium text-ink transition-colors duration-300 hover:bg-transparent hover:text-paper sm:flex-row sm:items-center sm:justify-between sm:gap-6 md:px-8 md:py-7 md:text-xl"
            >
              <span className="break-all">{site.email}</span>
              <span className="flex shrink-0 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em]">
                {dict.emailCta}
                <ArrowUpRight
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </a>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-sm">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-flex items-center gap-2 text-paper"
                >
                  <Icon className="size-4" />
                  {label}
                  <span className="sr-only">— {dict.opensNewTab}</span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
