"use client";

import { useState } from "react";
import Link from "next/link";
import { copy } from "@/lib/copy";
import { getModel, models } from "@/lib/data";
import { fill, formatYearRange } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import { waModelMessage, waUrl } from "@/lib/whatsapp";
import { ArrowUpRight, WhatsAppIcon } from "./Icons";
import Reveal from "./Reveal";

export default function ModelPicker({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [activeId, setActiveId] = useState("wrangler");
  const active = getModel(activeId) ?? models[0];
  const activeIndex = models.findIndex((model) => model.id === active.id);

  return (
    <section className="section models" id="models">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              {t.models.kicker}
            </p>
            <h2 className="section-title">{t.models.title}</h2>
          </div>
          <p className="section-lede">{t.models.body}</p>
        </Reveal>

        <div className="models-grid">
          <ol className="models-list">
            {models.map((model, index) => {
              const isActive = model.id === active.id;
              return (
                <li
                  key={model.id}
                  className={`model-row ${isActive ? "is-active" : ""}`}
                  onMouseEnter={() => setActiveId(model.id)}
                >
                  <button
                    type="button"
                    className="model-row-main"
                    onClick={() => setActiveId(model.id)}
                    onFocus={() => setActiveId(model.id)}
                    aria-pressed={isActive}
                  >
                    <span className="model-row-index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="model-row-name">
                      {model.name[locale]}
                      <small>{locale === "ar" ? model.name.en : model.name.ar}</small>
                    </span>
                    <span className="model-row-years">
                      {formatYearRange(model.years, locale)}
                      {model.onRequest && <em>{t.models.onRequest}</em>}
                      {model.partial && <em className="is-partial">{t.models.partial}</em>}
                    </span>
                  </button>
                  <Link
                    href={`/${locale}/parts?model=${model.id}`}
                    className="model-row-go"
                    aria-label={fill(t.models.cta, { model: model.name[locale] })}
                  >
                    <ArrowUpRight />
                  </Link>
                </li>
              );
            })}
          </ol>

          <div className="model-stage">
            <Reveal delay={90}>
              <article className="model-card" key={active.id}>
                <div className="model-card-top">
                  <span>{t.models.kicker}</span>
                  <span dir="ltr">
                    {String(activeIndex + 1).padStart(2, "0")} / {String(models.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="model-card-art" aria-hidden="true">
                  <span className="model-card-ring" />
                  <span className="model-card-bars">
                    <i /><i /><i /><i /><i /><i /><i />
                  </span>
                  <span className="model-card-ghost">{String(activeIndex + 1).padStart(2, "0")}</span>
                </div>
                <div className="model-card-copy">
                  <h3>{active.name[locale]}</h3>
                  <p className="model-card-years">{formatYearRange(active.years, locale)}</p>
                  <p className="model-card-blurb">{active.blurb[locale]}</p>
                  {active.partial && <p className="model-card-partial">{t.models.partialNote}</p>}
                  <div className="model-card-actions">
                    {active.onRequest ? (
                      <a
                        href={waUrl(waModelMessage(active.id, "", locale))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-light"
                      >
                        <WhatsAppIcon />
                        {t.models.ctaOnRequest}
                      </a>
                    ) : (
                      <>
                        <Link href={`/${locale}/parts?model=${active.id}`} className="btn btn-light">
                          {fill(t.models.cta, { model: active.name[locale] })}
                          <ArrowUpRight />
                        </Link>
                        <a
                          href={waUrl(waModelMessage(active.id, "", locale))}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-ghost-light"
                        >
                          <WhatsAppIcon />
                          {t.common.whatsapp}
                        </a>
                      </>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
