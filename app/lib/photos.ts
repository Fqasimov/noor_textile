import { productPhotos } from '@/assets/products'
import type { Product } from './api'

export type PhotoSource = number | { uri: string } | undefined

const bundled = (file: string | null | undefined): number | undefined =>
  file ? productPhotos[file] : undefined

/**
 * The picture for a product, the same way the website chooses it: a
 * photograph uploaded in the panel wins; otherwise the one that ships with
 * the app. Removing an upload therefore restores the original.
 *
 * `thumb` for cards and lists, `full` for the product page.
 */
export function productPhoto (product: Product | undefined, size: 'thumb' | 'full' = 'thumb'): PhotoSource {
  if (!product) return undefined

  const uploaded = size === 'thumb'
    ? product.thumb_url ?? product.image_url
    : product.image_url ?? product.thumb_url
  if (uploaded) return { uri: uploaded }

  return bundled(product.image) ?? bundled(`${product.id}.jpg`)
}

/** Every photograph of a product, the main one first — the product page's gallery. */
export function productGallery (product: Product | undefined): Exclude<PhotoSource, undefined>[] {
  if (!product) return []
  const out: Exclude<PhotoSource, undefined>[] = []
  const main = productPhoto(product, 'full')
  if (main) out.push(main)
  for (const g of product.gallery ?? []) if (g.url) out.push({ uri: g.url })
  if (!product.image_url) {
    for (const file of (product.images ?? []).slice(1)) {
      const src = bundled(file)
      if (src) out.push(src)
    }
  }
  return out
}
