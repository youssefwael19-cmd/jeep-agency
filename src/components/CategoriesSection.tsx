import Link from "next/link";
import { copy } from "@/lib/copy";
import { categories, partsInCategory, site } from "@/lib/data";
import { fill } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import { waGeneralMessage, waUrl } from "@/lib/whatsapp";
import { ArrowUpRight, WhatsAppIcon } from "./Icons";
import Reveal from "./Reveal";

export default function CategoriesSection({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <section className="section categories" id="categories">
      <div className="container">
        <Reveal className="section-head">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              {t.categories.kicker}
            </p>
            <h2 className="section-title">{t.categories.title}</h2>
          </div>
          <p className="section-lede">{t.categories.body}</p>
        </Reveal>

        <div className="cat-grid">
          {categories.map((category, index) => (
            <Reveal
              key={category.id}
              className={`cat-tile ${index === 0 ? "cat-tile--feature" : ""}`}
              delay={Math.min(index * 45, 270)}
            >
              <Link
                href={`/${locale}/parts?category=${category.id}`}
                className="cat-tile-link"
                aria-label={`${category.name[locale]} — ${t.categories.cta}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="cat-tile-img"
                  src={category.image}
                  alt=""
                  loading="lazy"
                  width={800}
                  height={600}
                />
                <div className="cat-tile-overlay">
                  <div className="cat-tile-text">
                    <span className="cat-tile-name">{category.name[locale]}</span>
                    <span className="cat-tile-count">
                      {fill(t.categories.partsCount, { count: partsInCategory(category.id).length })}
                    </span>
                  </div>
                  <span className="cat-tile-arrow" aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                </div>
                {index === 0 && <p className="cat-tile-blurb">{category.blurb[locale]}</p>}
              </Link>
            </Reveal>
          ))}

          <Reveal className="cat-tile cat-tile--ask" delay={280}>
            <a
              href={waUrl(waGeneralMessage(locale))}
              target="_blank"
              rel="noopener noreferrer"
              className="cat-tile-link cat-tile-link--ask"
            >
              <span className="cat-ask-mark" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/logo.svg" alt="" width={54} height={54} />
              </span>
              <span className="cat-ask-copy">
                <strong>{t.categories.askTitle}</strong>
                <span>{t.categories.askBody}</span>
              </span>
              <span className="cat-tile-arrow cat-tile-arrow--light" aria-hidden="true">
                <WhatsAppIcon />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
