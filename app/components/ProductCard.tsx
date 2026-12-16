import { memo } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { Image } from 'expo-image'
import { useRouter } from 'expo-router'

import { pick, t, useLang } from '@/lib/i18n'
import { price } from '@/lib/money'
import { productPhoto } from '@/lib/photos'
import type { Product } from '@/lib/api'
import { Icon } from './Icon'
import { PressableScale } from './PressableScale'
import { color, font, space } from '@/theme/tokens'

/** "120 ₼", or the words the shop uses when a piece is priced on request. */
export function priceLabel (product: Product): string {
  return product.price_minor === null ? t('price.onRequest') : price(product.price_minor, product.currency)
}

/**
 * A piece on the shelf, framed the way the shop frames it: a tall photograph
 * on a pale ground, then the name in the display face, the size, the price.
 * No basket button — every piece is ordered by a conversation, so a tap
 * opens the piece itself.
 */
export const ProductCard = memo(function ProductCard ({ product, width }: { product: Product; width?: number }) {
  const router = useRouter()
  // memo() would otherwise keep the old language's labels on screen.
  useLang()
  const image = productPhoto(product)
  const out = product.in_stock === false
  const was = product.regular_price_minor
  const onSale = product.price_minor !== null && was != null && was > product.price_minor

  return (
    <PressableScale
      scaleTo={0.98}
      onPress={() => router.push({ pathname: '/product/[id]', params: { id: product.id } })}
      style={[s.card, width ? { width } : { flex: 1 }]}
      accessibilityRole="button"
      accessibilityLabel={pick(product.name)}
    >
      <View style={[s.media, product.cutout && s.mediaCutout]}>
        {image ? (
          <Image
            source={image}
            style={[StyleSheet.absoluteFill, product.cutout && s.cutoutImg, out && { opacity: 0.55 }]}
            contentFit={product.cutout ? 'contain' : 'cover'}
            transition={200}
          />
        ) : (
          <View style={s.noPhoto}><Icon name="stars" size={26} color={color.silver} /></View>
        )}

        {out ? (
          <View style={[s.tag, s.tagOut]}><Text style={[s.tagText, { color: '#fff' }]}>{t('shop.outOfStock')}</Text></View>
        ) : product.is_popular ? (
          <View style={s.tag}><Text style={s.tagText}>{t('cat.hit')}</Text></View>
        ) : null}
      </View>

      <View style={s.body}>
        <Text style={s.name} numberOfLines={2}>{pick(product.name)}</Text>
        {pick(product.unit_label) ? <Text style={s.unit} numberOfLines={1}>{pick(product.unit_label)}</Text> : null}
        <View style={s.priceRow}>
          <Text style={[s.price, product.price_minor === null && s.onRequest]}>{priceLabel(product)}</Text>
          {onSale ? <Text style={s.was}>{price(was, product.currency)}</Text> : null}
        </View>
      </View>
    </PressableScale>
  )
})

const s = StyleSheet.create({
  card: { },
  media: {
    aspectRatio: 4 / 5, borderRadius: space.radius, overflow: 'hidden',
    backgroundColor: color.wash,
  },
  mediaCutout: { backgroundColor: '#FAF9F7' },
  cutoutImg: { margin: 10 },
  noPhoto: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tag: {
    position: 'absolute', left: 8, top: 8,
    paddingVertical: 3, paddingHorizontal: 8, borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.92)',
  },
  tagOut: { backgroundColor: color.ink },
  tagText: { fontFamily: font.semi, fontSize: 9.5, letterSpacing: 1.1, textTransform: 'uppercase', color: color.goldDeep },
  body: { paddingTop: 10, paddingHorizontal: 1, gap: 3 },
  name: { fontFamily: font.displaySemi, fontSize: 16.5, lineHeight: 20, color: color.ink },
  unit: { fontFamily: font.body, fontSize: 12, color: color.silverInk, letterSpacing: 0.2 },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 7, marginTop: 3 },
  price: { fontFamily: font.medium, fontSize: 14, color: color.ink, letterSpacing: 0.3 },
  onRequest: { fontFamily: font.body, fontSize: 12.5, color: color.goldDeep, letterSpacing: 0.4 },
  was: { fontFamily: font.body, fontSize: 12, color: color.silverInk, textDecorationLine: 'line-through' },
})
