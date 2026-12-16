/**
 * What `npm run sync` writes from shared/, and the checks it runs first.
 * Each generated file carries a header naming its source; never edit one by hand.
 */
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const read = (f) => JSON.parse(readFileSync(join(ROOT, 'shared', f), 'utf8'))
const strip = (o) => Object.fromEntries(Object.entries(o).filter(([k]) => !k.startsWith('_')))

const HEADER = (src) => `// GENERATED from shared/${src} by \`npm run sync\`. Do not edit: change shared/${src} instead.\n`

export function validate () {
  const cat = read('catalogue.json')
  const cats = new Set(cat.categories.map((c) => c.id))
  const ids = new Set()
  let last = -Infinity
  for (const p of cat.products) {
    if (ids.has(p.id)) throw new Error(`catalogue.json: duplicate product id ${p.id}`)
    ids.add(p.id)
    if (!cats.has(p.category_id)) throw new Error(`catalogue.json: ${p.id} has unknown category ${p.category_id}`)
    if (p.price_minor !== null && !(Number.isInteger(p.price_minor) && p.price_minor > 0)) throw new Error(`catalogue.json: ${p.id} price_minor must be a positive integer or null`)
    if (p.sort <= last) throw new Error(`catalogue.json: sort must increase down the list (at ${p.id})`)
    last = p.sort
    for (const lang of ['az', 'ru', 'en']) if (!p.translations[lang]?.name) throw new Error(`catalogue.json: ${p.id} has no ${lang} name`)
    for (const img of p.images) if (!existsSync(join(ROOT, 'shared/products', img))) throw new Error(`catalogue.json: ${p.id} names missing photo shared/products/${img}`)
  }
}

/** The catalogue in the same shape /api/catalogue serves, so a client has one reader for both. */
export function catalogueAsApi () {
  const cat = read('catalogue.json')
  const delivery = read('delivery.json')
  const tmap = (p, key) => Object.fromEntries(['az', 'ru', 'en'].map((l) => [l, p.translations[l]?.[key] ?? null]))
  return {
    categories: cat.categories.map((c) => ({ id: c.id, slug: c.id, name: c.names })),
    products: cat.products.map((p) => ({
      id: p.id,
      slug: p.id,
      category_id: p.category_id,
      price_minor: p.price_minor,
      regular_price_minor: p.price_minor,
      currency: 'AZN',
      unit_kind: p.unit_kind,
      unit_qty: p.unit_qty,
      is_popular: p.is_popular,
      cutout: p.cutout,
      in_stock: true,
      image: p.images[0],
      image_url: null,
      images: p.images,
      gallery: [],
      name: tmap(p, 'name'),
      description: tmap(p, 'description'),
      unit_label: tmap(p, 'unit_label'),
      color: tmap(p, 'color'),
    })),
    zones: delivery.zones.map((z) => ({ id: z.id, name: { az: z.az, ru: z.ru, en: z.en }, fee_minor: Math.round(z.fee[0] * 100), min_order_minor: 0 })),
  }
}

export const FILES = [
  {
    path: 'web/src/data/catalogue.generated.ts',
    build: () => HEADER('catalogue.json') + `// The website's bundled fallback, shown when /api/catalogue cannot be reached.\nimport type { ApiCatalogue } from "./catalogueTypes";\n\nexport const fallbackCatalogue: ApiCatalogue = ${JSON.stringify(catalogueAsApi(), null, 2)};\n`,
  },
  {
    path: 'web/src/data/brand.generated.ts',
    build: () => HEADER('brand.json') + `export const brand = ${JSON.stringify(strip(read('brand.json')), null, 2)} as const;\n`,
  },
  {
    path: 'app/lib/fallbackCatalogue.ts',
    build: () => HEADER('catalogue.json') + `// The app's copy for a first launch with no signal.\nimport type { CatalogueResponse } from "./api";\n\nexport const fallbackCatalogue: CatalogueResponse = ${JSON.stringify({ ...catalogueAsApi(), currency: 'AZN' }, null, 2)};\n`,
  },
  {
    path: 'app/lib/brand.ts',
    build: () => HEADER('brand.json') + `export const brand = ${JSON.stringify(strip(read('brand.json')), null, 2)} as const;\n`,
  },
  {
    // The wordmark's vectors are drawn once, for the website; the app draws the same paths.
    path: 'app/components/logoPaths.ts',
    build: () => `// GENERATED from web/src/logo/logo-paths.ts by \`npm run sync\`. Do not edit.\n` +
      readFileSync(join(ROOT, 'web/src/logo/logo-paths.ts'), 'utf8'),
  },
  {
    path: 'app/theme/palette.ts',
    build: () => {
      const t = read('tokens.json')
      return HEADER('tokens.json') + `export const palette = ${JSON.stringify(t.colour, null, 2)} as const;\n\nexport const foil = ${JSON.stringify(t.foil)} as const;\n`
    },
  },
]
