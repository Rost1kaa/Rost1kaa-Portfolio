export const locales = ["en", "ka", "ru"] as const;

export type Locale = (typeof locales)[number];

/** English is the default for first-time visitors. */
export const defaultLocale: Locale = "en";

/** Cookie read by `proxy.ts` when a visitor opens "/". */
export const LOCALE_COOKIE = "locale";

export const localeOptions = [
  { code: "en", label: "EN", name: "English", ogLocale: "en_US" },
  { code: "ka", label: "KA", name: "ქართული", ogLocale: "ka_GE" },
  { code: "ru", label: "RU", name: "Русский", ogLocale: "ru_RU" },
] satisfies ReadonlyArray<{
  code: Locale;
  label: string;
  name: string;
  ogLocale: string;
}>;

export function isLocale(value: unknown): value is Locale {
  return (
    typeof value === "string" && (locales as readonly string[]).includes(value)
  );
}

export function getOgLocale(locale: Locale): string {
  return localeOptions.find((option) => option.code === locale)!.ogLocale;
}
