import type { Metadata } from "next";
import PartsExplorer from "@/components/PartsExplorer";
import { copy } from "@/lib/copy";
import { CURRENT_YEAR, getCategory, getModel, site } from "@/lib/data";
import { isLocale } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ar";
  const t = copy[locale];
  const title = t.meta.partsTitle;
  const description = t.meta.partsDescription;

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/parts`,
      languages: { ar: "/ar/parts", en: "/en/parts", "x-default": "/ar/parts" },
    },
    openGraph: {
      title: `${title} | ${site.brand.en}`,
      description,
      url: `/${locale}/parts`,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      images: ["/images/hero-jeep.webp"],
    },
  };
}

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function first(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export default async function PartsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: SearchParams;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ar";
  const t = copy[locale];
  const sp = await searchParams;

  const category = getCategory(first(sp.category))?.id ?? "";
  const model = getModel(first(sp.model))?.id ?? "";
  const yearRaw = first(sp.year);
  const yearNumber = Number(yearRaw);
  const year =
    /^\d{4}$/.test(yearRaw) && yearNumber >= 2006 && yearNumber <= CURRENT_YEAR ? String(yearNumber) : "";
  const query = first(sp.q).slice(0, 80);

  return (
    <main id="main" className="page catalogue-page">
      <section className="catalogue-hero">
        <div className="container">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            {t.parts.kicker}
          </p>
          <h1 className="page-title">{t.parts.title}</h1>
          <p className="page-lede">{t.parts.body}</p>
          {site.catalogueIsDemo && (
            <p className="demo-pill">
              <span aria-hidden="true" />
              {t.common.demoCatalogue}
            </p>
          )}
        </div>
      </section>

      <section className="catalogue-section">
        <div className="container">
          <PartsExplorer
            locale={locale}
            initialCategory={category}
            initialModel={model}
            initialYear={year}
            initialQuery={query}
          />
        </div>
      </section>
    </main>
  );
}
