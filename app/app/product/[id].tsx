import { useEffect, useState } from 'react'
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native'
import { Image } from 'expo-image'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated'

import { useCatalogue } from '@/lib/catalogue'
import { pick, t, useLang } from '@/lib/i18n'
import { price } from '@/lib/money'
import { duration, ease, spring } from '@/lib/motion'
import { productGallery } from '@/lib/photos'
import { callShop, enquire } from '@/lib/whatsapp'
import { Icon } from '@/components/Icon'
import { PressableScale } from '@/components/PressableScale'
import { priceLabel } from '@/components/ProductCard'
import { color, font, space } from '@/theme/tokens'

/**
 * A piece, close up, in a sheet over the shelf it came from — so closing it
 * puts you back exactly where you were. Its photographs page sideways; its
 * details read like a label; and it ends in the way the shop actually sells:
 * a WhatsApp message with the piece already named, or a call.
 */
export default function ProductSheet () {
  const { id } = useLocalSearchParams<{ id: string }>()
  const catalogue = useCatalogue()
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const { height, width } = useWindowDimensions()
  useLang()

  const product = catalogue.byId(id ?? '')
  const category = catalogue.categories.find(c => c.id === product?.category_id)
  const photos = productGallery(product)
  const [page, setPage] = useState(0)

  const y = useSharedValue(height)
  useEffect(() => { y.value = withSpring(0, spring) }, [y])

  function close () {
    y.value = withTiming(height, { duration: duration.base, easing: ease.in }, (ok) => {
      if (ok) runOnJS(router.back)()
    })
  }

  const panel = useAnimatedStyle(() => ({ transform: [{ translateY: y.value }] }))
  const backdrop = useAnimatedStyle(() => ({ opacity: 1 - y.value / height }))

  if (!product) return null

  const frame = Math.min(width, 620)
  const out = product.in_stock === false
  const was = product.regular_price_minor
  const onSale = product.price_minor !== null && was != null && was > product.price_minor
  const details: [string, string][] = [
    [t('product.size'), pick(product.unit_label)],
    [t('product.colour'), pick(product.color)],
    [t('product.category'), pick(category?.name)],
  ].filter(([, v]) => v) as [string, string][]

  return (
    <View style={StyleSheet.absoluteFill}>
      <Animated.View style={[StyleSheet.absoluteFill, s.backdrop, backdrop]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={close} accessibilityLabel={t('product.close')} />
      </Animated.View>

      <Animated.View style={[s.panel, { maxHeight: height - insets.top - 16, maxWidth: 620, alignSelf: 'center', width: '100%' }, panel]}>
        <ScrollView bounces={false} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 150 }}>
          <View style={{ height: frame * 1.1, backgroundColor: product.cutout ? '#FAF9F7' : color.wash }}>
            <ScrollView
              horizontal pagingEnabled showsHorizontalScrollIndicator={false}
              onMomentumScrollEnd={e => setPage(Math.round(e.nativeEvent.contentOffset.x / frame))}
              onScroll={e => setPage(Math.round(e.nativeEvent.contentOffset.x / frame))}
              scrollEventThrottle={32}
            >
              {photos.map((src, i) => (
                <Image
                  key={i}
                  source={src}
                  style={{ width: frame, height: frame * 1.1, opacity: out ? 0.6 : 1 }}
                  contentFit={product.cutout ? 'contain' : 'cover'}
                  transition={200}
                  accessibilityLabel={`${pick(product.name)} ${i + 1}/${photos.length}`}
                />
              ))}
            </ScrollView>
            <PressableScale onPress={close} style={s.close} accessibilityRole="button" accessibilityLabel={t('product.close')}>
              <Icon name="x-lg" size={15} color={color.ink} />
            </PressableScale>
            {photos.length > 1 ? (
              <View style={s.dots} pointerEvents="none">
                {photos.map((_, i) => <View key={i} style={[s.dot, i === page && s.dotOn]} />)}
              </View>
            ) : null}
          </View>

          <View style={s.body}>
            {category ? <Text style={s.cat}>{pick(category.name)}</Text> : null}
            <Text style={s.name}>{pick(product.name)}</Text>

            <View style={s.priceRow}>
              <Text style={[s.price, product.price_minor === null && s.onRequest]}>{priceLabel(product)}</Text>
              {onSale ? <Text style={s.was}>{price(was, product.currency)}</Text> : null}
            </View>
            {out ? (
              <View style={s.outNote}>
                <Icon name="clock" size={14} color={color.goldDeep} />
                <Text style={s.outText}>{t('product.outLead')}</Text>
              </View>
            ) : null}

            <View style={s.rule} />

            {details.map(([k, v]) => (
              <View key={k} style={s.detail}>
                <Text style={s.detailKey}>{k}</Text>
                <Text style={s.detailVal}>{v}</Text>
              </View>
            ))}

            {pick(product.description) ? (
              <Text style={s.desc}>{pick(product.description)}</Text>
            ) : null}

            <View style={s.craft}>
              <Icon name="patch-check-fill" size={16} color={color.gold} />
              <Text style={s.craftText}>{t('product.craft')}</Text>
            </View>
          </View>
        </ScrollView>

        <View style={[s.footer, { paddingBottom: insets.bottom + 12 }]}>
          <PressableScale onPress={() => { enquire(product) }} style={s.cta} accessibilityRole="button">
            <Icon name="whatsapp" size={18} color="#fff" />
            <Text style={s.ctaText}>{out ? t('product.notify') : t('product.order')}</Text>
          </PressableScale>
          <PressableScale onPress={() => { callShop() }} style={s.call} accessibilityRole="button" accessibilityLabel={t('product.call')}>
            <Icon name="telephone" size={18} color={color.ink} />
          </PressableScale>
        </View>
      </Animated.View>
    </View>
  )
}

const s = StyleSheet.create({
  backdrop: { backgroundColor: 'rgba(13,12,10,0.5)' },
  panel: {
    position: 'absolute', bottom: 0,
    backgroundColor: color.paper, borderTopLeftRadius: 18, borderTopRightRadius: 18, overflow: 'hidden',
  },
  close: {
    position: 'absolute', top: 14, right: 14, width: 38, height: 38, borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.94)', alignItems: 'center', justifyContent: 'center',
  },
  dots: { position: 'absolute', bottom: 14, left: 0, right: 0, flexDirection: 'row', justifyContent: 'center', gap: 6 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.6)', borderWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(13,12,10,0.2)' },
  dotOn: { backgroundColor: color.gold, borderColor: color.gold, width: 18 },
  body: { paddingHorizontal: space.gutter + 6, paddingTop: 22 },
  cat: { fontFamily: font.semi, fontSize: 10.5, letterSpacing: 2, textTransform: 'uppercase', color: color.goldDeep },
  name: { fontFamily: font.displaySemi, fontSize: 32, lineHeight: 36, color: color.ink, marginTop: 8 },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 10, marginTop: 12 },
  price: { fontFamily: font.medium, fontSize: 21, color: color.ink, letterSpacing: 0.3 },
  onRequest: { fontFamily: font.body, fontSize: 16, color: color.goldDeep },
  was: { fontFamily: font.body, fontSize: 15, color: color.silverInk, textDecorationLine: 'line-through' },
  outNote: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 12 },
  outText: { fontFamily: font.body, fontSize: 13.5, color: color.inkSoft, flex: 1 },
  rule: { height: 1, backgroundColor: color.line, marginVertical: 20 },
  detail: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 7, gap: 16 },
  detailKey: { fontFamily: font.semi, fontSize: 11, letterSpacing: 1.4, textTransform: 'uppercase', color: color.silverInk },
  detailVal: { fontFamily: font.body, fontSize: 14.5, color: color.ink, flexShrink: 1, textAlign: 'right' },
  desc: { fontFamily: font.body, fontSize: 15, lineHeight: 24, color: color.inkSoft, marginTop: 18 },
  craft: {
    flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 22, padding: 14,
    borderWidth: 1, borderColor: color.goldLight, borderRadius: space.radius, backgroundColor: '#FCF9F1',
  },
  craftText: { fontFamily: font.body, fontSize: 13, lineHeight: 18, color: color.inkSoft, flex: 1 },
  footer: {
    position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: space.gutter, paddingTop: 12,
    flexDirection: 'row', gap: 10,
    backgroundColor: 'rgba(255,255,255,0.97)', borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: color.line,
  },
  cta: {
    flex: 1, height: 54, borderRadius: space.radius, backgroundColor: color.ink,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, paddingHorizontal: 18,
  },
  ctaText: { fontFamily: font.semi, fontSize: 15.5, color: '#fff', letterSpacing: 0.3 },
  call: {
    width: 54, height: 54, borderRadius: space.radius, borderWidth: 1, borderColor: color.ink,
    alignItems: 'center', justifyContent: 'center',
  },
})
