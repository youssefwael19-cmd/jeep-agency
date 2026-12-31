export type Locale = "ar" | "en";

export type Localized = { en: string; ar: string };

export type YearRange = { from: number; to: number | null };

export interface SiteConfig {
  brand: Localized;
  tagline: Localized;
  owner: Localized;
  whatsapp: string;
  whatsappIsPlaceholder: boolean;
  phoneDisplay: string;
  address: Localized;
  postalCode: string;
  mapUrl: string;
  placeId: string;
  mapEmbedQuery: string;
  hours: Localized;
  hoursSchedule: {
    opens: string;
    closes: string;
    closedWeekday: string;
    timeZone: string;
  };
  payment: Localized;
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
  partial?: boolean;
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
