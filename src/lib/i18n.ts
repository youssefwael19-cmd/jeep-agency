import type { Locale, Localized, YearRange } from "./types";

export const locales: Locale[] = ["ar", "en"];
export const defaultLocale: Locale = "ar";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function pick(value: Localized, locale: Locale): string {
  return value[locale];
}

export function dirFor(locale: Locale): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}

export function formatYearRange(years: YearRange, locale: Locale): string {
  const end = years.to === null ? (locale === "ar" ? "الآن" : "today") : String(years.to);
  return `${years.from} — ${end}`;
}

export function fill(template: string, values: Record<string, string | number>): string {
  return Object.entries(values).reduce(
    (result, [key, value]) => result.replaceAll(`{${key}}`, String(value)),
    template,
  );
}

export function formatPrice(part: { price?: number | null; currency?: string }, locale: Locale): string {
  if (part.price === null || part.price === undefined) {
    return locale === "ar" ? "اسأل عن السعر" : "Ask for price";
  }
  const amount = new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-EG", {
    maximumFractionDigits: 0,
  }).format(part.price);
  const currency = part.currency ?? (locale === "ar" ? "ج.م" : "EGP");
  return `${amount} ${currency}`;
}
