import { NextResponse, type NextRequest } from "next/server";
import {
  defaultLocale,
  isLocale,
  LOCALE_COOKIE,
  locales,
} from "@/i18n/config";

/**
 * "/" goes to the visitor's saved language (set by the language switcher),
 * or to English for first-time visitors.
 * Unknown paths are rewritten into the default language so the localized
 * 404 page is shown.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/") {
    const saved = request.cookies.get(LOCALE_COOKIE)?.value;
    const locale = isLocale(saved) ? saved : defaultLocale;
    return NextResponse.redirect(new URL(`/${locale}`, request.url));
  }

  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next.js internals, project screenshots and files with an extension
  // (icon.svg, sitemap.xml, robots.txt, ...).
  matcher: ["/((?!_next/|work/|.*\\..*).*)"],
};
