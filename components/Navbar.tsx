"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { sectionIds, site } from "@/data/site";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { EASE } from "@/lib/motion";

type NavLinkKey = "home" | "work" | "about" | "contact";

const links: ReadonlyArray<{ id: string; key: NavLinkKey }> = [
  { id: "home", key: "home" },
  { id: "work", key: "work" },
  { id: "about", key: "about" },
  { id: "contact", key: "contact" },
];

type NavbarProps = {
  locale: Locale;
  dict: Dictionary["nav"];
};

export function Navbar({ locale, dict }: NavbarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState<string>("home");

  // Section links always point at the home page of the current language,
  // so they also work from a project details page.
  const homeHref = `/${locale}`;
  const onProjectPage = /^\/[^/]+\/work\/[^/]+/.test(pathname);
  const active = onProjectPage ? "work" : section;

  // Show the bottom hairline once the page moves.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu after a route change.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Track which section sits in the middle of the viewport. Re-runs when the
  // route changes, because the home sections mount again after a navigation.
  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          )[0];
        if (current) setSection(current.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-ink transition-colors duration-300 ${
        scrolled || open ? "border-line" : "border-transparent"
      }`}
    >
      <div className="shell flex h-16 items-center justify-between gap-6 md:h-20">
        <Link
          href={`${homeHref}#home`}
          onClick={() => setOpen(false)}
          className="shrink-0 text-sm font-semibold tracking-[0.08em] text-paper md:text-base"
          aria-label={`${site.wordmark} — ${dict.home}`}
        >
          {site.wordmark}
          <span className="text-muted">.</span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex lg:gap-10">
          <nav aria-label={dict.primary}>
            <ul className="flex items-center gap-8 xl:gap-10">
              {links.map((link) => {
                const isActive = active === link.id;
                return (
                  <li key={link.id}>
                    <Link
                      href={`${homeHref}#${link.id}`}
                      aria-current={isActive ? "location" : undefined}
                      className={`link-underline font-mono text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 ${
                        isActive ? "text-paper" : "text-muted hover:text-paper"
                      }`}
                    >
                      {dict[link.key]}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <span aria-hidden="true" className="h-4 w-px bg-line" />
          <LanguageSwitcher locale={locale} label={dict.language} />
        </div>

        <button
          type="button"
          className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? dict.close : dict.menu}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="mobile-menu"
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.38, ease: EASE }}
            className="overflow-hidden border-t border-line bg-ink lg:hidden"
          >
            <nav aria-label={dict.mobile} className="shell py-4">
              <ul className="flex flex-col">
                {links.map((link, i) => (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      ease: EASE,
                      delay: 0.06 + i * 0.05,
                    }}
                    className="border-b border-line last:border-b-0"
                  >
                    <Link
                      href={`${homeHref}#${link.id}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === link.id ? "location" : undefined}
                      className="flex items-baseline justify-between py-5 text-2xl font-medium tracking-[-0.02em] text-paper"
                    >
                      <span>{dict[link.key]}</span>
                      <span className="font-mono text-[11px] tracking-[0.18em] text-muted">
                        0{i + 1}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-6">
                <a
                  href={`mailto:${site.email}`}
                  className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors duration-300 hover:text-paper"
                >
                  {site.email}
                </a>
                <LanguageSwitcher
                  locale={locale}
                  label={dict.language}
                  onSwitch={() => setOpen(false)}
                />
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
