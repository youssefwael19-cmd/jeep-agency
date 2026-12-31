import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Archivo, IBM_Plex_Sans_Arabic } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/data";
import { dirFor, isLocale, locales } from "@/lib/i18n";
import { getSiteUrl } from "@/lib/site-url";
import type { Locale } from "@/lib/types";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plex-arabic",
  display: "swap",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f2eee6",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ar";
  const siteUrl = getSiteUrl();
  const title = site.seo.title[locale];
  const description = site.seo.description[locale];

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: `%s | ${site.brand.en}`,
    },
    description,
    applicationName: site.brand.en,
    keywords:
      locale === "ar"
        ? ["قطع غيار جيب", "قطع غيار جيب في مصر", "جيب رانجلر", "جيب جراند شيروكي", "Jeep Agency"]
        : ["Jeep spare parts Egypt", "Jeep parts", "Jeep Wrangler parts", "Jeep Grand Cherokee parts", "Jeep Agency"],
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ar: "/ar",
        en: "/en",
        "x-default": "/ar",
      },
    },
    openGraph: {
      type: "website",
      siteName: site.brand.en,
      title,
      description,
      url: `/${locale}`,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      images: [
        {
          url: "/images/hero-jeep.webp",
          width: 960,
          height: 505,
          alt: "Jeep Agency — every part for every Jeep",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/hero-jeep.webp"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const siteUrl = getSiteUrl();
  const dir = dirFor(locale);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AutoPartsStore",
    "@id": `${siteUrl}/#store`,
    name: site.brand.en,
    alternateName: site.brand.ar,
    url: siteUrl,
    image: `${siteUrl}/images/hero-jeep.webp`,
    logo: `${siteUrl}/icon.svg`,
    description: site.seo.description[locale],
    slogan:
      locale === "ar"
        ? "كل قطعة. لكل جيب. من 2006 لحد النهارده."
        : "Every part for every Jeep. 2006 to today.",
    areaServed: {
      "@type": "Country",
      name: locale === "ar" ? "مصر" : "Egypt",
    },
    address: {
      "@type": "PostalAddress",
      addressCountry: "EG",
    },
    knowsLanguage: ["ar", "en"],
    ...(site.whatsappIsPlaceholder
      ? {}
      : { telephone: `+${site.whatsapp.replace(/\D/g, "")}` }),
    ...(site.instagram ? { sameAs: [site.instagram] } : {}),
  };

  return (
    <html lang={locale} dir={dir} className={`${archivo.variable} ${plexArabic.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          {locale === "ar" ? "تخطَّ إلى المحتوى" : "Skip to content"}
        </a>
        <Header locale={locale} />
        {children}
        <Footer locale={locale} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
