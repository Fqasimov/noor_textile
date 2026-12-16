import { Linking } from 'react-native'

import type { Product } from './api'
import { brand } from './brand'
import { pick, t } from './i18n'
import { price } from './money'

/**
 * The app does not take orders: every piece is embroidered, and the shop
 * confirms the size, the colour and the time by hand. So a product page ends
 * in a conversation — WhatsApp, with the piece already named — or a call.
 */
export function enquiryMessage (product: Product): string {
  const lines = [t('wa.hello'), '', `• ${pick(product.name)}`]
  const size = pick(product.unit_label)
  if (size) lines.push(`  ${t('product.size')}: ${size}`)
  const colour = pick(product.color)
  if (colour) lines.push(`  ${t('product.colour')}: ${colour}`)
  lines.push(`  ${t('product.price')}: ${product.price_minor === null ? t('price.onRequest') : price(product.price_minor, product.currency)}`)
  if (product.in_stock === false) lines.push('', t('wa.whenBack'))
  return lines.join('\n')
}

/** Opens WhatsApp on the shop's number. Never throws. */
export async function enquire (product: Product): Promise<boolean> {
  const url = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(enquiryMessage(product))}`
  try {
    await Linking.openURL(url)
    return true
  } catch {
    return false
  }
}

export async function callShop (): Promise<boolean> {
  try {
    await Linking.openURL(`tel:${brand.phone}`)
    return true
  } catch {
    return false
  }
}
