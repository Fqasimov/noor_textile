/** The shape /api/catalogue serves, and the shape of the bundled fallback generated from shared/catalogue.json. */
export type Locale = "az" | "ru" | "en";
export type Translated = Partial<Record<Locale, string | null>>;

export type ApiCategory = { id: string; slug: string; name: Translated };

export type ApiProduct = {
  id: string;
  slug: string;
  category_id: string;
  /** qəpik; null means price on request */
  price_minor: number | null;
  regular_price_minor?: number | null;
  currency: string;
  unit_kind: string;
  unit_qty: number;
  is_popular: boolean;
  cutout?: boolean;
  in_stock?: boolean;
  /** file name inside the bundled photo set */
  image: string | null;
  /** a photograph uploaded in the admin panel; preferred when present */
  image_url: string | null;
  images?: string[];
  gallery?: { image_url: string; thumb_url?: string }[];
  name: Translated;
  description: Translated;
  unit_label: Translated;
  color?: Translated;
};

export type ApiZone = { id: string; name: Translated; fee_minor: number; min_order_minor: number };

export type ApiCatalogue = { categories: ApiCategory[]; products: ApiProduct[]; unavailable?: ApiProduct[]; zones?: ApiZone[] };
