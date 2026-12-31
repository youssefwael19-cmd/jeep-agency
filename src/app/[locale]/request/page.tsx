import type { Metadata } from "next";
import EnquiryForm, { type EnquiryInitial } from "@/components/EnquiryForm";
import { ArrowUpRight, CheckIcon, WhatsAppIcon } from "@/components/Icons";
import { copy } from "@/lib/copy";
import { CURRENT_YEAR, getModel, getPart, site } from "@/lib/data";
import { isLocale } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import { waGeneralMessage, waUrl } from "@/lib/whatsapp";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "ar";
  const t = copy[locale];
  const title = t.meta.requestTitle;
  const description = t.meta.requestDescription;

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/request`,
      languages: { ar: "/ar/request", en: "/en/request", "x-default": "/ar/request" },
    },
    openGraph: {
      title: `${title} | ${site.brand.en}`,
      description,
      url: `/${locale}/request`,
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

export default async function RequestPage({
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

  const initial: EnquiryInitial = {};
  const model = getModel(first(sp.model));
  if (model) initial.model = model.id;

  const yearRaw = first(sp.year);
  const yearNumber = Number(yearRaw);
  if (/^\d{4}$/.test(yearRaw) && yearNumber >= 2006 && yearNumber <= CURRENT_YEAR) {
    initial.year = String(yearNumber);
  }

  const part = getPart(first(sp.part));
  if (part) {
    initial.part = part.name[locale];
    initial.partNumber = part.partNumber;
  }

  return (
    <main id="main" className="page request-page">
      <div className="container request-grid">
        <section className="request-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            {t.request.kicker}
          </p>
          <h1 className="page-title page-title--request">{t.request.title}</h1>
          <p className="page-lede">{t.request.body}</p>

          <ol className="request-tips">
            {t.request.tips.map((tip, index) => (
              <li key={tip}>
                <span className="request-tip-num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ol>

          <div className="request-help">
            <span className="request-help-icon" aria-hidden="true">
              <CheckIcon />
            </span>
            <div>
              <h2>{t.request.helpTitle}</h2>
              <p>{t.request.helpBody}</p>
              <a
                href={waUrl(waGeneralMessage(locale))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-link"
              >
                <WhatsAppIcon />
                {t.common.whatsapp}
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </section>

        <section className="contact-form-wrap">
          <div className="form-card form-card--request">
            <div className="form-card-head">
              <h2>{t.contact.formTitle}</h2>
              <span className="form-card-mark" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/logo.svg" alt="" width={38} height={38} />
              </span>
            </div>
            <EnquiryForm locale={locale} initial={initial} />
          </div>
        </section>
      </div>
    </main>
  );
}
