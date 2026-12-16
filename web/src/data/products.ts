import { reactive, ref } from "vue";
import { asset } from "@/asset";
import { fallbackCatalogue } from "./catalogue.generated";
import type { ApiCatalogue, ApiProduct, Translated } from "./catalogueTypes";

/*
 * The catalogue the website shows. It starts from the copy bundled at build time
 * (generated from shared/catalogue.json) and is replaced in place by /api/catalogue,
 * which serves what the shop has set in the admin panel. `products` and
 * `categories` are reactive arrays, so every computed that reads them updates
 * when the live catalogue arrives.
 */

export type CategoryId = string;

export type Category = { id: CategoryId; label: string; short: string };

export type Product = {
  slug: string;
  name: string;
  category: CategoryId;
  /** AZN. `null` means price on request. */
  price: number | null;
  size?: string;
  color?: string;
  images: string[];
  /** Product shot on a white background (blended into the card surface). */
  cutout?: boolean;
  description: string;
  badge?: string;
  /** false: still listed, but cannot be ordered until restocked. */
  inStock: boolean;
};

// Tab labels for the long category names; a category added in the panel uses its full name.
const SHORT: Record<string, string> = {
  yastiq: "Yastıqlar",
  sufre: "Süfrələr",
  salfet: "Salfetlər",
  usaq: "Uşaq otağı",
};

const az = (t: Translated | undefined) => t?.az ?? t?.en ?? t?.ru ?? "";
const photo = (file: string) => asset(`images/products/${file}`);

function toProduct(p: ApiProduct, inStock: boolean): Product {
  // An uploaded photograph wins; the bundled set is the fallback.
  const bundled = (p.images?.length ? p.images : p.image ? [p.image] : []).map(photo);
  const uploaded = [p.image_url, ...(p.gallery ?? []).map((g) => g.image_url)].filter((u): u is string => !!u);
  const images = uploaded.length ? uploaded : bundled;
  return {
    slug: p.slug || p.id,
    name: az(p.name),
    category: p.category_id,
    price: p.price_minor === null ? null : p.price_minor / 100,
    size: az(p.unit_label) || undefined,
    color: az(p.color) || undefined,
    images,
    cutout: uploaded.length ? false : !!p.cutout,
    description: az(p.description),
    badge: p.is_popular ? "Seçilmiş" : undefined,
    inStock,
  };
}

export type Zone = { id: string; name: string; fee: number };

export const categories = reactive<Category[]>([]);
/** Delivery areas, with the fee in AZN. */
export const zones = reactive<Zone[]>([]);
export const products = reactive<Product[]>([]);
/** "bundled" until the live catalogue has loaded. */
export const catalogueSource = ref<"bundled" | "live">("bundled");

function apply(data: ApiCatalogue) {
  categories.splice(0, categories.length, ...data.categories.map((c) => ({ id: c.id, label: az(c.name), short: SHORT[c.id] ?? az(c.name) })));
  products.splice(
    0,
    products.length,
    ...data.products.map((p) => toProduct(p, p.in_stock !== false)),
    ...(data.unavailable ?? []).map((p) => toProduct(p, false)),
  );
  if (data.zones?.length) zones.splice(0, zones.length, ...data.zones.map((z) => ({ id: z.id, name: az(z.name), fee: z.fee_minor / 100 })));
}

apply(fallbackCatalogue);

export const API = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, "");

let loading: Promise<void> | null = null;

/** Fetches the live catalogue once (repeat calls share the request). Silent on failure: the bundled copy stays. */
export function loadCatalogue() {
  loading ??= fetchCatalogue();
  return loading;
}

async function fetchCatalogue() {
  if (!API) return;
  try {
    const res = await fetch(`${API}/api/catalogue`, { headers: { Accept: "application/json" } });
    if (!res.ok) return;
    const data = (await res.json()) as ApiCatalogue;
    if (Array.isArray(data?.products) && Array.isArray(data?.categories)) {
      apply(data);
      catalogueSource.value = "live";
    }
  } catch {
    /* offline or API down: keep the bundled catalogue */
  }
}

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function formatPrice(price: number | null) {
  return price === null ? "Qiymət sorğu ilə" : `${Number.isInteger(Math.round(price * 100) / 100) ? Math.round(price) : price.toFixed(2)} ₼`;
}
