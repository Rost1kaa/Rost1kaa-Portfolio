"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getDictionary } from "@/i18n";
import { defaultLocale, isLocale } from "@/i18n/config";

export default function NotFound() {
  const pathname = usePathname();
  const segment = pathname.split("/")[1];
  const locale = isLocale(segment) ? segment : defaultLocale;
  const dict = getDictionary(locale).notFound;

  return (
    <section className="border-b border-line">
      <div className="shell flex min-h-[70svh] flex-col justify-center py-28">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
          404
        </p>
        <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.035em] md:text-6xl">
          {dict.title}
        </h1>
        <p className="mt-5 max-w-md text-base leading-relaxed text-muted md:text-lg">
          {dict.description}
        </p>
        <Link
          href={`/${locale}`}
          className="group mt-10 inline-flex h-12 w-fit items-center gap-2 border border-paper bg-paper px-5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-transparent hover:text-paper"
        >
          <ArrowLeft
            className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
          {dict.back}
        </Link>
      </div>
    </section>
  );
}
