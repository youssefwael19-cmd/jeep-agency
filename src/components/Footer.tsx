import Link from "next/link";
import { categories, site } from "@/lib/data";
import { copy } from "@/lib/copy";
import type { Locale } from "@/lib/types";
import { waGeneralMessage, waUrl } from "@/lib/whatsapp";
import { ArrowUpRight, WhatsAppIcon } from "./Icons";

export default function Footer({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const home = `/${locale}`;
  const year = new Date().getFullYear();

  const explore = [
    { href: `${home}#models`, label: t.nav.models },
    { href: `/${locale}/parts`, label: t.nav.parts },
    { href: `${home}#why`, label: t.nav.why },
    { href: `${home}#how`, label: t.nav.how },
    { href: `/${locale}/request`, label: t.nav.request },
    { href: `${home}#contact`, label: t.nav.contact },
  ];

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand-col">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt={`${site.brand.en} — ${site.brand.ar}`} width={112} height={112} className="footer-logo" loading="lazy" />
            <p className="footer-kicker">{site.tagline[locale]}</p>
            <p className="footer-blurb">{t.footer.blurb}</p>
            <a
              href={waUrl(waGeneralMessage(locale))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-orange"
            >
              <WhatsAppIcon />
              {t.common.whatsapp}
            </a>
          </div>

          <div className="footer-col">
            <p className="footer-heading">{t.footer.explore}</p>
            <ul>
              {explore.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-heading">{t.footer.categoriesTitle}</p>
            <ul className="footer-cats">
              {categories.map((category) => (
                <li key={category.id}>
                  <Link href={`/${locale}/parts?category=${category.id}`}>{category.name[locale]}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-heading">{t.footer.contactTitle}</p>
            <ul className="footer-contact">
              <li>
                <span>{site.address[locale]}</span>
              </li>
              <li>
                <a href={waUrl(waGeneralMessage(locale))} target="_blank" rel="noopener noreferrer" className="footer-phone">
                  {site.phoneDisplay}
                  <ArrowUpRight />
                </a>
              </li>
              <li>
                <span>{site.hours[locale]}</span>
              </li>
              <li>
                <span>{t.contact.deliveryLabel}: {site.deliveryNote[locale]}</span>
              </li>
              <li>
                <span>{t.contact.paymentLabel}: {site.payment[locale]}</span>
              </li>
            </ul>
            <Link href={`/${locale}/credits`} className="footer-credits-link">
              {t.footer.credits}
              <ArrowUpRight />
            </Link>
          </div>
        </div>

        {(site.whatsappIsPlaceholder || site.catalogueIsDemo) && (
          <div className="footer-demo">
            <span className="footer-demo-dot" aria-hidden="true" />
            <div>
              <strong>{t.footer.demoTitle}</strong>
              <p>
                {site.whatsappIsPlaceholder ? t.common.placeholderWhatsapp : ""}{" "}
                {site.catalogueIsDemo ? t.common.demoCatalogue : ""}
              </p>
            </div>
          </div>
        )}

        <div className="footer-wordmark" aria-hidden="true">
          {site.brand.en.toUpperCase()}
        </div>

        <div className="footer-bottom">
          <span>{t.footer.rights.replace("{year}", String(year))}</span>
          <span>{site.brand.ar} — {t.hero.years}</span>
        </div>
      </div>
    </footer>
  );
}
