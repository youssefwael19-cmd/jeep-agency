export type Locale = "ar" | "en";

export type Localized = { en: string; ar: string };

export type YearRange = { from: number; to: number | null };

export interface SiteConfig {
  brand: Localized;
  whatsapp: string;
  whatsappIsPlaceholder: boolean;
  phoneDisplay: string;
  address: Localized;
  hours: Localized;
  mapUrl: string;
  email: string;
  instagram: string;
  catalogueIsDemo: boolean;
  deliveryNote: Localized;
  fitmentNote: Localized;
  seo: {
    title: Localized;
    description: Localized;
  };
}

export interface Model {
  id: string;
  name: Localized;
  years: YearRange;
  onRequest: boolean;
  blurb: Localized;
}

export interface Category {
  id: string;
  name: Localized;
  image: string;
  blurb: Localized;
}

export interface FitmentRule {
  model: string;
  from: number;
  to: number | null;
}

export type Fitment = "all" | FitmentRule[];

export interface Part {
  id: string;
  partNumber: string;
  name: Localized;
  category: string;
  description: Localized;
  fitment: Fitment;
  price?: number | null;
  currency?: string;
  featured?: boolean;
  keywords?: string;
  image?: string;
}
