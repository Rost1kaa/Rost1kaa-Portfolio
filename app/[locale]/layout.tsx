import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { PageTransition } from "@/components/PageTransition";
import { SiteLoader } from "@/components/SiteLoader";
import { site } from "@/data/site";
import { getDictionary } from "@/i18n";
import {
  getOgLocale,
  isLocale,
  localeOptions,
  locales,
  type Locale,
} from "@/i18n/config";
import "../globals.css";

type LocaleParams = { locale: string };

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<LocaleParams>;
};

export function generateStaticParams(): LocaleParams[] {
  return locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<LocaleParams>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dict = getDictionary(locale);
  const { title, description } = dict.meta;

  return {
    metadataBase: new URL(site.url),
    title: { default: title, template: `%s — ${site.name}` },
    description,
    applicationName: site.name,
    authors: [{ name: site.name }],
    creator: site.name,
    keywords: [
      site.name,
      "Developer",
      "Digital Creator",
      "Web Developer",
      "Portfolio",
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "AI",
      "SEO",
      "Georgia",
    ],
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ...Object.fromEntries(locales.map((code) => [code, `/${code}`])),
        "x-default": "/en",
      },
    },
    openGraph: {
      type: "website",
      locale: getOgLocale(locale),
      alternateLocale: localeOptions
        .filter((option) => option.code !== locale)
        .map((option) => option.ogLocale),
      url: `/${locale}`,
      siteName: site.name,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  colorScheme: "dark",
};

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const htmlLang: Locale = locale;

  return (
    <html
      lang={htmlLang}
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-paper focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
        >
          {dict.nav.skip}
        </a>
        <MotionProvider>
          <SiteLoader tagline={dict.hero.titleAccent} />
          <Navbar locale={locale} dict={dict.nav} />
          <main id="main">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer locale={locale} dict={dict.footer} />
        </MotionProvider>
      </body>
    </html>
  );
}
