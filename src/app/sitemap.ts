import type { MetadataRoute } from "next";
import { parts } from "@/lib/data";
import { locales } from "@/lib/i18n";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    const languages = { ar: `${base}/ar`, en: `${base}/en` };

    entries.push({
      url: `${base}/${locale}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
      alternates: { languages },
    });
    entries.push({
      url: `${base}/${locale}/parts`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: { languages: { ar: `${base}/ar/parts`, en: `${base}/en/parts` } },
    });
    entries.push({
      url: `${base}/${locale}/request`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
      alternates: { languages: { ar: `${base}/ar/request`, en: `${base}/en/request` } },
    });

    for (const part of parts) {
      entries.push({
        url: `${base}/${locale}/parts/${part.id}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.6,
        alternates: {
          languages: {
            ar: `${base}/ar/parts/${part.id}`,
            en: `${base}/en/parts/${part.id}`,
          },
        },
      });
    }
  }

  return entries;
}
