import Link from "next/link";
import { copy } from "@/lib/copy";
import type { Locale } from "@/lib/types";
import { waGeneralMessage, waUrl } from "@/lib/whatsapp";
import { ArrowUpRight, WhatsAppIcon } from "./Icons";
import Reveal from "./Reveal";

export default function HowSection({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <section className="how" id="how">
      <span className="how-glow" aria-hidden="true" />
      <div className="container">
        <Reveal className="how-head">
          <div>
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow-dot" aria-hidden="true" />
              {t.how.kicker}
            </p>
            <h2 className="section-title section-title--light">{t.how.title}</h2>
          </div>
          <p className="section-lede section-lede--light">{t.how.body}</p>
        </Reveal>

        <ol className="how-steps">
          {t.how.steps.map((step, index) => (
            <li key={step.title} className="how-step">
              <Reveal className="how-step-inner" delay={index * 90}>
                <span className="how-num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="how-actions" delay={120}>
          <Link href={`/${locale}/request`} className="btn btn-orange btn-lg">
            {t.how.cta}
            <ArrowUpRight />
          </Link>
          <a
            href={waUrl(waGeneralMessage(locale))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-link btn-link--light"
          >
            <WhatsAppIcon />
            {t.how.whatsapp}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
