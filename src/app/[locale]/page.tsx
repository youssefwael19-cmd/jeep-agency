import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Statement from "@/components/Statement";
import ModelPicker from "@/components/ModelPicker";
import CategoriesSection from "@/components/CategoriesSection";
import StickyScenes from "@/components/StickyScenes";
import WhySection from "@/components/WhySection";
import HowSection from "@/components/HowSection";
import ContactSection from "@/components/ContactSection";
import PartCard from "@/components/PartCard";
import Reveal from "@/components/Reveal";
import { ArrowUpRight } from "@/components/Icons";
import Link from "next/link";
import { copy } from "@/lib/copy";
import { featuredParts, site } from "@/lib/data";
import { isLocale } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ar";
  const title = site.seo.title[locale];
  const description = site.seo.description[locale];

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: { ar: "/ar", en: "/en", "x-default": "/ar" },
    },
    openGraph: {
      title,
      description,
      url: `/${locale}`,
      locale: locale === "ar" ? "ar_EG" : "en_US",
    },
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ar";
  const t = copy[locale];
  const popular = featuredParts(4);

  return (
    <main id="main">
      <Hero locale={locale} />
      <Marquee locale={locale} />
      <Statement locale={locale} />
      <ModelPicker locale={locale} />
      <CategoriesSection locale={locale} />
      <StickyScenes locale={locale} />

      <section className="section popular" id="popular">
        <div className="container">
          <Reveal className="section-head">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                {t.popular.kicker}
              </p>
              <h2 className="section-title">{t.popular.title}</h2>
            </div>
            <div className="section-head-side">
              <p className="section-lede">{t.popular.body}</p>
              <Link href={`/${locale}/parts`} className="btn btn-outline">
                {t.popular.cta}
                <ArrowUpRight />
              </Link>
            </div>
          </Reveal>

          <div className="parts-grid parts-grid--home">
            {popular.map((part, index) => (
              <Reveal key={part.id} delay={index * 70}>
                <PartCard part={part} locale={locale} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WhySection locale={locale} />
      <HowSection locale={locale} />
      <ContactSection locale={locale} />
    </main>
  );
}
