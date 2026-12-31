import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  WhatsAppIcon,
} from "@/components/Icons";
import PartCard from "@/components/PartCard";
import { copy } from "@/lib/copy";
import {
  fitmentModels,
  fitmentRangeFor,
  getCategory,
  getPart,
  partImage,
  parts,
  site,
} from "@/lib/data";
import { fill, formatPrice, formatYearRange, isLocale, locales } from "@/lib/i18n";
import type { FitmentRule, Locale, Part } from "@/lib/types";
import { getSiteUrl } from "@/lib/site-url";
import { waPartMessage, waUrl } from "@/lib/whatsapp";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => parts.map((part) => ({ locale, slug: part.id })));
}

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ar";
  const part = getPart(slug);
  if (!part) return {};
  const title = `${part.name[locale]} — ${part.partNumber}`;
  const description = part.description[locale];

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/parts/${part.id}`,
      languages: {
        ar: `/ar/parts/${part.id}`,
        en: `/en/parts/${part.id}`,
        "x-default": `/ar/parts/${part.id}`,
      },
    },
    openGraph: {
      title: `${title} | ${site.brand.en}`,
      description,
      url: `/${locale}/parts/${part.id}`,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      images: ["/images/hero-jeep.webp"],
    },
  };
}

export default async function PartDetailPage({ params }: PageProps) {
  const { locale: raw, slug } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ar";
  const part = getPart(slug);
  if (!part) notFound();

  const t = copy[locale];
  const category = getCategory(part.category);
  const hasPrice = part.price !== null && part.price !== undefined;
  const fits = fitmentModels(part);
  const rules = fits
    .map((model) => ({ model, range: fitmentRangeFor(part, model.id) }))
    .filter((item): item is { model: (typeof fits)[number]; range: { from: number; to: number | null } } =>
      Boolean(item.range),
    );

  const related: Part[] = [
    ...parts.filter((item) => item.category === part.category && item.id !== part.id),
    ...parts.filter((item) => item.category !== part.category && item.id !== part.id),
  ].slice(0, 4);

  const categoryName = category?.name[locale] ?? part.category;
  const canonical = `${getSiteUrl()}/${locale}/parts/${part.id}`;

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: part.name[locale],
    sku: part.partNumber,
    description: part.description[locale],
    category: categoryName,
    url: canonical,
    brand: { "@type": "Brand", name: "Jeep Agency" },
    ...(hasPrice
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: part.currency ?? "EGP",
            price: part.price,
            availability: "https://schema.org/InStock",
            url: canonical,
          },
        }
      : {}),
  };

  return (
    <main id="main" className="page part-page">
      <div className="container">
        <Link href={`/${locale}/parts`} className="back-link">
          <ArrowLeft />
          {t.part.back}
        </Link>

        <div className="part-detail">
          <div className="part-detail-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={partImage(part)} alt={part.name[locale]} width={800} height={600} />
            <span className="part-detail-cat">{categoryName}</span>
          </div>

          <div className="part-detail-info">
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              {t.part.eyebrow}
            </p>
            <h1>{part.name[locale]}</h1>
            <div className="part-detail-meta">
              <span className="part-detail-code">
                {t.common.partNumber}: <b dir="ltr">{part.partNumber}</b>
              </span>
              <span className={`part-price part-price--big ${hasPrice ? "" : "part-price--ask"}`}>
                {formatPrice(part, locale)}
              </span>
            </div>
            <p className="part-detail-desc">{part.description[locale]}</p>
            <div className="part-detail-actions">
              <a
                href={waUrl(waPartMessage(part, locale))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-dark btn-lg"
              >
                <WhatsAppIcon />
                {t.part.whatsappCta}
              </a>
              <Link href={`/${locale}/request?part=${part.id}`} className="btn btn-outline btn-lg">
                {t.part.requestCta}
                <ArrowUpRight />
              </Link>
            </div>
            <p className="part-detail-note">{site.fitmentNote[locale]}</p>
          </div>
        </div>

        <div className="part-detail-grid">
          <section className="fitment-card">
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              {t.part.fitTitle}
            </p>
            {part.fitment === "all" && <p className="fitment-all">{t.part.fitAll}</p>}
            <ul className={`fitment-list ${part.fitment === "all" ? "fitment-list--all" : ""}`}>
              {rules.map(({ model, range }) => (
                <li key={model.id}>
                  <span className="fitment-model">{model.name[locale]}</span>
                  <span className="fitment-years">{formatYearRange(range, locale)}</span>
                </li>
              ))}
            </ul>
            <p className="fitment-hint">{t.part.fitHint}</p>
          </section>

          <section className="part-about">
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              {t.part.details}
            </p>
            <p className="part-about-text">{part.description[locale]}</p>
            <Link href={`/${locale}/parts?category=${part.category}`} className="text-link">
              {fill(t.part.categoryLink, { category: categoryName })}
              <ArrowUpRight />
            </Link>
          </section>
        </div>

        <section className="related">
          <div className="related-head">
            <h2>{t.part.related}</h2>
            <Link href={`/${locale}/parts`} className="text-link">
              {t.common.viewAll}
              <ArrowUpRight />
            </Link>
          </div>
          <div className="parts-grid">
            {related.map((item) => (
              <PartCard key={item.id} part={item} locale={locale} />
            ))}
          </div>
        </section>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd).replace(/</g, "\\u003c") }}
      />
    </main>
  );
}
