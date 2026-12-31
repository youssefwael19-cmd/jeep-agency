import siteJson from "../../data/site.json";
import modelsJson from "../../data/models.json";
import categoriesJson from "../../data/categories.json";
import partsJson from "../../data/parts.json";
import type { Category, FitmentRule, Model, Part, SiteConfig } from "./types";

export const site = siteJson as unknown as SiteConfig;
export const models = modelsJson as unknown as Model[];
export const categories = categoriesJson as unknown as Category[];
export const parts = partsJson as unknown as Part[];

export const CURRENT_YEAR = new Date().getFullYear();

const modelMap = new Map(models.map((model) => [model.id, model]));
const categoryMap = new Map(categories.map((category) => [category.id, category]));
const partMap = new Map(parts.map((part) => [part.id, part]));

export function getModel(id: string | null | undefined): Model | undefined {
  return id ? modelMap.get(id) : undefined;
}

export function getCategory(id: string | null | undefined): Category | undefined {
  return id ? categoryMap.get(id) : undefined;
}

export function getPart(slug: string): Part | undefined {
  return partMap.get(slug);
}

export function partImage(part: Part): string {
  return part.image || getCategory(part.category)?.image || "/images/categories/engine.svg";
}

export function partsInCategory(categoryId: string): Part[] {
  return parts.filter((part) => part.category === categoryId);
}

export function featuredParts(limit = 4): Part[] {
  return parts.filter((part) => part.featured).slice(0, limit);
}

function yearInRange(year: number, from: number, to: number | null): boolean {
  return year >= from && (to === null || year <= to);
}

export function fitmentModels(part: Part): Model[] {
  if (part.fitment === "all") return models;
  return part.fitment
    .map((rule) => modelMap.get(rule.model))
    .filter((model): model is Model => Boolean(model));
}

export function fitmentRangeFor(part: Part, modelId: string): { from: number; to: number | null } | null {
  const model = modelMap.get(modelId);
  if (!model) return null;
  if (part.fitment === "all") return model.years;
  const rule = part.fitment.find((item) => item.model === modelId);
  return rule ? { from: Math.max(rule.from, model.years.from), to: rule.to ?? model.years.to } : null;
}

export function partFits(
  part: Part,
  filters: { category?: string; model?: string; year?: number },
): boolean {
  const { category, model, year } = filters;
  if (category && part.category !== category) return false;

  if (model) {
    const range = fitmentRangeFor(part, model);
    if (!range) return false;
    if (year && !yearInRange(year, range.from, range.to)) return false;
    return true;
  }

  if (year) {
    if (part.fitment === "all") {
      return models.some((item) => yearInRange(year, item.years.from, item.years.to));
    }
    return (part.fitment as FitmentRule[]).some(
      (rule) => yearInRange(year, rule.from, rule.to) && Boolean(modelMap.get(rule.model)),
    );
  }

  return true;
}

export function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/\s+/g, " ")
    .trim();
}

export function partMatchesQuery(part: Part, query: string): boolean {
  const tokens = normalizeText(query).split(" ").filter(Boolean);
  if (tokens.length === 0) return true;
  const category = getCategory(part.category);
  const haystack = normalizeText(
    [
      part.name.en,
      part.name.ar,
      part.partNumber,
      part.keywords ?? "",
      part.description.en,
      part.description.ar,
      category?.name.en ?? "",
      category?.name.ar ?? "",
    ].join(" "),
  );
  return tokens.every((token) => haystack.includes(token));
}

export function searchParts(query: string, limit = 40): Part[] {
  const clean = query.trim();
  if (!clean) return [];
  return parts.filter((part) => partMatchesQuery(part, clean)).slice(0, limit);
}
