import { copy } from "@/lib/copy";
import type { Locale } from "@/lib/types";
import { ChatIcon, ShieldIcon, TruckIcon, WhatsAppIcon } from "./Icons";
import Reveal from "./Reveal";

const FEATURE_ICONS = [ShieldIcon, TruckIcon, ChatIcon] as const;

export default function WhySection({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <section className="section why" id="why">
      <div className="container why-grid">
        <div className="why-copy">
          <Reveal>
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              {t.why.kicker}
            </p>
            <h2 className="section-title">{t.why.title}</h2>
            <p className="section-lede why-lede">{t.why.body}</p>
          </Reveal>

          <div className="why-features">
            {t.why.features.map((feature, index) => {
              const Icon = FEATURE_ICONS[index];
              return (
                <Reveal key={feature.title} className="why-feature" delay={index * 80}>
                  <span className="why-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <div>
                    <h3>{feature.title}</h3>
                    <p>{feature.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <div className="why-visual">
          <Reveal className="why-visual-reveal" delay={100}>
            <div className="why-card">
              <span className="why-card-ring" aria-hidden="true" />
              <div className="why-art why-art--a" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/categories/engine.svg" alt="" loading="lazy" width={800} height={600} />
              </div>
              <div className="why-art why-art--b" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/categories/brakes.svg" alt="" loading="lazy" width={800} height={600} />
              </div>

              <div className="why-card-title">
                <h3>{t.why.visualTitle}</h3>
                <p>{t.why.visualBody}</p>
              </div>

              <div className="why-chat-pill">
                <span className="why-chat-icon" aria-hidden="true">
                  <WhatsAppIcon />
                </span>
                <span className="why-chat-copy">
                  <small>{t.why.chatTag}</small>
                  <strong>{t.why.chatText}</strong>
                </span>
              </div>

              <div className="why-card-years">
                <span>{t.why.statFrom}</span>
                <i aria-hidden="true" />
                <span>{t.why.statTo}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
