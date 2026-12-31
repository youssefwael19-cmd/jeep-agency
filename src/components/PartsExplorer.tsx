"use client";

import { useDeferredValue, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { copy } from "@/lib/copy";
import {
  CURRENT_YEAR,
  categories,
  getModel,
  models,
  partFits,
  partMatchesQuery,
  parts,
  site,
} from "@/lib/data";
import { fill, formatYearRange } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import { waUrl } from "@/lib/whatsapp";
import { CloseIcon, SearchIcon, WhatsAppIcon } from "./Icons";
import PartCard from "./PartCard";

interface PartsExplorerProps {
  locale: Locale;
  initialCategory?: string;
  initialModel?: string;
  initialYear?: string;
  initialQuery?: string;
}

export default function PartsExplorer({
  locale,
  initialCategory = "",
  initialModel = "",
  initialYear = "",
  initialQuery = "",
}: PartsExplorerProps) {
  const t = copy[locale];
  const pathname = usePathname();
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [model, setModel] = useState(initialModel);
  const [year, setYear] = useState(initialYear);
  const deferredQuery = useDeferredValue(query);

  const modelInfo = getModel(model);
  const minYear = modelInfo ? modelInfo.years.from : 2006;
  const maxYear = modelInfo?.years.to ?? CURRENT_YEAR;
  const yearOptions = Array.from({ length: Math.max(0, maxYear - minYear + 1) }, (_, index) =>
    String(maxYear - index),
  );

  const filtered = parts.filter(
    (part) =>
      partMatchesQuery(part, deferredQuery) &&
      partFits(part, {
        category: category || undefined,
        model: model || undefined,
        year: year ? Number(year) : undefined,
      }),
  );

  const hasFilters = Boolean(query || category || model || year);

  useEffect(() => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (category) params.set("category", category);
    if (model) params.set("model", model);
    if (year) params.set("year", year);
    const search = params.toString();
    const next = `${pathname}${search ? `?${search}` : ""}`;
    if (`${window.location.pathname}${window.location.search}` !== next) {
      window.history.replaceState(null, "", next);
    }
  }, [query, category, model, year, pathname]);

  function changeModel(value: string) {
    setModel(value);
    const nextModel = getModel(value);
    const currentYear = Number(year);
    if (
      value &&
      year &&
      nextModel &&
      (currentYear < nextModel.years.from || (nextModel.years.to !== null && currentYear > nextModel.years.to))
    ) {
      setYear("");
    }
  }

  function resetAll() {
    setQuery("");
    setCategory("");
    setModel("");
    setYear("");
  }

  function buildMissingMessage() {
    if (locale === "ar") {
      const modelPart = modelInfo ? ` لجيب ${modelInfo.name.ar}` : "";
      const yearPart = year ? ` موديل ${year}` : "";
      const queryPart = query.trim() ? `: ${query.trim()}` : " مش موجودة في الكتالوج";
      return `مرحبًا ${site.brand.ar}، بدوّر على قطعة${queryPart}${modelPart}${yearPart}. ممكن تساعدوني؟`;
    }
    const modelPart = modelInfo ? ` for my Jeep ${modelInfo.name.en}` : "";
    const yearPart = year ? ` (${year})` : "";
    const queryPart = query.trim() ? `: ${query.trim()}` : " that is not in the catalogue";
    return `Hello ${site.brand.en}, I am looking for a part${queryPart}${modelPart}${yearPart}. Can you help?`;
  }

  return (
    <div className="catalogue">
      <div className="search-box">
        <SearchIcon />
        <label htmlFor="parts-search" className="sr-only">
          {t.parts.searchLabel}
        </label>
        <input
          id="parts-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t.parts.searchPh}
          autoComplete="off"
          spellCheck={false}
        />
        {query && (
          <button type="button" className="search-clear" onClick={() => setQuery("")} aria-label={t.parts.reset}>
            <CloseIcon />
          </button>
        )}
      </div>

      <div className="catalogue-layout">
        <aside className="filters" aria-label={t.parts.filters}>
          <div className="filters-head">
            <span className="filters-title">{t.parts.filters}</span>
            <button type="button" onClick={resetAll} disabled={!hasFilters} className="filters-reset">
              {t.parts.reset}
            </button>
          </div>

          <div className="filter-field">
            <label htmlFor="filter-category">{t.parts.category}</label>
            <div className="select-wrap">
              <select id="filter-category" value={category} onChange={(event) => setCategory(event.target.value)}>
                <option value="">{t.parts.allCategories}</option>
                {categories.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name[locale]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="filter-field">
            <label htmlFor="filter-model">{t.parts.model}</label>
            <div className="select-wrap">
              <select id="filter-model" value={model} onChange={(event) => changeModel(event.target.value)}>
                <option value="">{t.parts.allModels}</option>
                {models.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name[locale]} — {formatYearRange(item.years, locale)}
                    {item.onRequest ? ` (${t.models.onRequest})` : ""}
                    {item.partial ? ` — ${t.models.partial}` : ""}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="filter-field">
            <label htmlFor="filter-year">{t.parts.year}</label>
            <div className="select-wrap">
              <select id="filter-year" value={year} onChange={(event) => setYear(event.target.value)}>
                <option value="">{t.parts.allYears}</option>
                {yearOptions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="filters-help">
            <p>{t.categories.askBody}</p>
            <a
              href={waUrl(buildMissingMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark btn-sm btn-block"
            >
              <WhatsAppIcon />
              {t.common.whatsapp}
            </a>
          </div>
        </aside>

        <div className="catalogue-results">
          <div className="results-bar">
            <p aria-live="polite">{fill(t.parts.results, { count: filtered.length })}</p>
            {modelInfo && (
              <span className="results-chip">
                {modelInfo.name[locale]}
                {year ? ` — ${year}` : ""}
              </span>
            )}
          </div>
          {modelInfo?.partial && <p className="model-partial-note">{t.models.partialNote}</p>}

          {filtered.length > 0 ? (
            <div className="parts-grid">
              {filtered.map((part) => (
                <PartCard
                  key={part.id}
                  part={part}
                  locale={locale}
                  modelId={model || undefined}
                  year={year || undefined}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span className="empty-mark" aria-hidden="true">
                <SearchIcon />
              </span>
              <h2>{t.parts.noResults}</h2>
              <p>{t.parts.noResultsBody}</p>
              <div className="empty-actions">
                <button type="button" className="btn btn-outline" onClick={resetAll}>
                  {t.parts.clear}
                </button>
                <a
                  href={waUrl(buildMissingMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-orange"
                >
                  <WhatsAppIcon />
                  {t.parts.askMissing}
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
