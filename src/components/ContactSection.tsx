import { copy } from "@/lib/copy";
import { site } from "@/lib/data";
import type { Locale } from "@/lib/types";
import { waGeneralMessage, waUrl } from "@/lib/whatsapp";
import EnquiryForm from "./EnquiryForm";
import OpenNow from "./OpenNow";
import { ArrowUpRight, CheckIcon, ClockIcon, MapPinIcon, WhatsAppIcon } from "./Icons";
import Reveal from "./Reveal";

export default function ContactSection({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <section className="section contact" id="contact">
      <div className="container contact-grid">
        <div className="contact-copy">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              {t.contact.kicker}
            </p>
            <h2 className="section-title">{t.contact.title}</h2>
            <p className="section-lede why-lede">{t.contact.body}</p>
            <p className="contact-owner">
              <small>{t.contact.ownerLabel}</small>
              <strong>{site.owner[locale]}</strong>
            </p>
          </Reveal>

          <Reveal className="contact-cards" delay={90}>
            <a
              href={waUrl(waGeneralMessage(locale))}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-wa-card"
            >
              <span className="contact-wa-icon" aria-hidden="true">
                <WhatsAppIcon />
              </span>
              <span className="contact-wa-copy">
                <small>{t.contact.whatsappLabel}</small>
                <strong dir="ltr">{site.phoneDisplay}</strong>
                <span>{t.contact.directBody}</span>
              </span>
              <span className="contact-wa-arrow" aria-hidden="true">
                <ArrowUpRight />
              </span>
            </a>

            <div className="contact-info-grid">
              <div className="contact-info">
                <span className="contact-info-icon" aria-hidden="true">
                  <MapPinIcon />
                </span>
                <div>
                  <small>{t.contact.addressLabel}</small>
                  <p>{site.address[locale]}</p>
                  {site.mapUrl && (
                    <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                      {t.contact.mapCta}
                      <ArrowUpRight />
                    </a>
                  )}
                </div>
              </div>
              <div className="contact-info">
                <span className="contact-info-icon" aria-hidden="true">
                  <ClockIcon />
                </span>
                <div>
                  <small>{t.contact.hoursLabel}</small>
                  <p>{site.hours[locale]}</p>
                  <OpenNow locale={locale} />
                </div>
              </div>
              <div className="contact-info">
                <span className="contact-info-icon" aria-hidden="true">
                  <WhatsAppIcon />
                </span>
                <div>
                  <small>{t.contact.deliveryLabel}</small>
                  <p>{site.deliveryNote[locale]}</p>
                </div>
              </div>
              <div className="contact-info">
                <span className="contact-info-icon" aria-hidden="true">
                  <CheckIcon />
                </span>
                <div>
                  <small>{t.contact.paymentLabel}</small>
                  <p>{site.payment[locale]}</p>
                </div>
              </div>
            </div>

            <div className="contact-map">
              <iframe
                title={t.contact.mapFrameTitle}
                src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapEmbedQuery)}&z=16&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            {site.whatsappIsPlaceholder && (
              <div className="demo-alert" role="note">
                <span className="demo-alert-dot" aria-hidden="true" />
                <div>
                  <strong>{t.contact.placeholderTitle}</strong>
                  <p>{t.contact.placeholderBody}</p>
                </div>
              </div>
            )}
          </Reveal>
        </div>

        <Reveal className="contact-form-wrap" delay={120}>
          <div className="form-card">
            <div className="form-card-head">
              <h3>{t.contact.formTitle}</h3>
              <span className="form-card-mark" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/logo.svg" alt="" width={38} height={38} />
              </span>
            </div>
            <EnquiryForm locale={locale} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
