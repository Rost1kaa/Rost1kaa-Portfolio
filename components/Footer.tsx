import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { GitHubIcon } from "@/components/icons";
import { site } from "@/data/site";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";

type FooterProps = {
  locale: Locale;
  dict: Dictionary["footer"];
};

export function Footer({ locale, dict }: FooterProps) {
  const year = new Date().getFullYear();
  const homeHref = `/${locale}#home`;

  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-col gap-6 py-8 text-sm md:flex-row md:items-center md:justify-between md:py-10">
        <Link
          href={homeHref}
          className="self-start text-base font-semibold tracking-[0.08em] text-paper"
        >
          {site.wordmark}
          <span className="text-muted">.</span>
        </Link>

        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          © {year} {site.name}. {dict.rights}
        </p>

        <div className="flex items-center gap-8">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline inline-flex items-center gap-2 text-muted transition-colors duration-300 hover:text-paper"
          >
            <GitHubIcon className="size-4" />
            {dict.github}
            <span className="sr-only">— {dict.opensNewTab}</span>
          </a>
          <Link
            href={homeHref}
            className="link-underline inline-flex items-center gap-2 text-muted transition-colors duration-300 hover:text-paper"
          >
            {dict.backToTop}
            <ArrowUp className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
