import Link from "next/link";
import { copy } from "@/lib/copy";
import { getCategory, partImage } from "@/lib/data";
import { formatPrice } from "@/lib/i18n";
import type { Locale, Part } from "@/lib/types";
import { waPartMessage, waUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

interface PartCardProps {
  part: Part;
  locale: Locale;
  modelId?: string;
  year?: string;
}

export default function PartCard({ part, locale, modelId, year }: PartCardProps) {
  const t = copy[locale];
  const category = getCategory(part.category);
  const hasPrice = part.price !== null && part.price !== undefined;
  const href = `/${locale}/parts/${part.id}`;

  return (
    <article className="part-card">
      <Link href={href} className="part-card-media" tabIndex={-1} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={partImage(part)} alt="" loading="lazy" width={800} height={600} />
        {category && <span className="part-card-cat">{category.name[locale]}</span>}
        <span className="part-card-view">
          {t.part.eyebrow}
          <span aria-hidden="true">↗</span>
        </span>
      </Link>

      <div className="part-card-body">
        <p className="part-card-code">
          <span>{t.common.partNumber}</span>
          <b dir="ltr">{part.partNumber}</b>
        </p>
        <h3 className="part-card-name">
          <Link href={href}>{part.name[locale]}</Link>
        </h3>
        <div className="part-card-foot">
          <span className={`part-price ${hasPrice ? "" : "part-price--ask"}`}>{formatPrice(part, locale)}</span>
          <a
            className="btn btn-dark btn-sm part-card-btn"
            href={waUrl(waPartMessage(part, locale, { modelId, year }))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t.common.whatsapp}: ${part.name[locale]}`}
          >
            <WhatsAppIcon />
            {t.common.whatsapp}
          </a>
        </div>
      </div>
    </article>
  );
}
