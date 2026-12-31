import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@/components/Icons";
import { copy } from "@/lib/copy";
import { isLocale } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ar";
  const title = copy[locale].credits.kicker;
  return {
    title,
    description: copy[locale].credits.licenses,
    alternates: {
      canonical: `/${locale}/credits`,
      languages: { ar: "/ar/credits", en: "/en/credits", "x-default": "/ar/credits" },
    },
  };
}

export default async function CreditsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ar";
  const t = copy[locale];

  return (
    <main id="main" className="page credits-page">
      <div className="container credits-inner">
        <Link href={`/${locale}`} className="back-link">
          <ArrowLeft />
          {t.credits.back}
        </Link>
        <p className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          {t.credits.kicker}
        </p>
        <h1 className="page-title">{t.credits.title}</h1>
        <p className="page-lede">{t.credits.body}</p>

        <div className="credits-card">
          <ul>
            {t.credits.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="credits-licenses">{t.credits.licenses}</p>
          <p className="credits-note">{t.credits.note}</p>
        </div>
      </div>
    </main>
  );
}
