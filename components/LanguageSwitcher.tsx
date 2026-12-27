"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import {
  LOCALE_COOKIE,
  localeOptions,
  locales,
  type Locale,
} from "@/i18n/config";

type LanguageSwitcherProps = {
  locale: Locale;
  /** Accessible group label, translated. */
  label: string;
  /** Called after a language is chosen (used to close the mobile menu). */
  onSwitch?: () => void;
  className?: string;
};

const LOCALE_PREFIX = new RegExp(`^/(${locales.join("|")})(?=/|$)`);

/**
 * Language links. Next.js swaps the [locale] segment on the client while
 * keeping the current path (for example a project details page) and hash.
 */
export function LanguageSwitcher({
  locale,
  label,
  onSwitch,
  className = "",
}: LanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [hash, setHash] = useState("");

  // Path without the language segment, e.g. "/work/qey".
  const rest = pathname.replace(LOCALE_PREFIX, "");

  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const remember = (code: Locale) => {
    // Cookie is read by proxy.ts for the "/" redirect; localStorage keeps the
    // choice on the client as well.
    document.cookie = `${LOCALE_COOKIE}=${code}; path=/; max-age=31536000; samesite=lax`;
    try {
      window.localStorage.setItem(LOCALE_COOKIE, code);
    } catch {
      // Storage can be blocked; the cookie still works.
    }
    onSwitch?.();
  };

  // Keep the visitor on the same page and section after the language changes.
  const handleClick = (event: MouseEvent<HTMLAnchorElement>, code: Locale) => {
    remember(code);
    const currentHash = window.location.hash;
    if (!currentHash) return;

    event.preventDefault();
    const id = decodeURIComponent(currentHash.slice(1));
    const targetPath = `/${code}${rest}`;

    // The page stays at the same height after the language changes, so scroll
    // to the section now. The scroll position survives the locale swap.
    document.getElementById(id)?.scrollIntoView({ block: "start" });
    router.push(`${targetPath}${currentHash}`);

    // If the section was not in the page yet, scroll again once it renders
    // on the new page. (The router does not always do this on its own.)
    const startedAt = Date.now();
    const scrollToSection = () => {
      const target =
        window.location.pathname === targetPath
          ? document.getElementById(id)
          : null;
      if (target) {
        target.scrollIntoView({ block: "start" });
        return;
      }
      if (Date.now() - startedAt < 15000) window.setTimeout(scrollToSection, 100);
    };
    window.setTimeout(scrollToSection, 100);
  };

  return (
    <div
      role="group"
      aria-label={label}
      className={`flex items-center ${className}`}
    >
      {localeOptions.map((option, i) => {
        const active = option.code === locale;
        return (
          <span key={option.code} className="flex items-center">
            {i > 0 ? (
              <span aria-hidden="true" className="mx-2 text-[10px] text-line">
                /
              </span>
            ) : null}
            <Link
              href={`/${option.code}${rest}${hash}`}
              lang={option.code}
              hrefLang={option.code}
              aria-label={option.name}
              aria-current={active ? "true" : undefined}
              onClick={(event) => handleClick(event, option.code)}
              className={`link-underline font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-300 ${
                active ? "text-paper" : "text-muted hover:text-paper"
              }`}
            >
              {option.label}
            </Link>
          </span>
        );
      })}
    </div>
  );
}
