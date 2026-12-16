import { useMemo, useState } from 'react'
import { RefreshControl, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native'
import { useRouter } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import Animated, {
  FadeInDown, interpolate, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue, Extrapolation,
} from 'react-native-reanimated'

import { useAuth } from '@/lib/auth'
import { useCatalogue } from '@/lib/catalogue'
import { pick, t, useLang } from '@/lib/i18n'
import { duration, ease } from '@/lib/motion'
import { CategoryTile } from '@/components/CategoryTile'
import { Icon } from '@/components/Icon'
import { PressableScale } from '@/components/PressableScale'
import { ProductCard } from '@/components/ProductCard'
import { Note } from '@/components/ui'
import type { Product } from '@/lib/api'
import { color, font, space } from '@/theme/tokens'

const GAP = 10

/**
 * The catalogue's front: a search bar that opens search, the delivery promise,
 * the best sellers as a wide tile, every category as a tile, and a shelf of
 * each below — browse by picture first, then by row.
 */
export default function Shop () {
  const auth = useAuth()
  const catalogue = useCatalogue()
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const { width } = useWindowDimensions()
  useLang()

  const [refreshing, setRefreshing] = useState(false)
  const y = useSharedValue(0)
  const onScroll = useAnimatedScrollHandler((e) => { y.value = e.contentOffset.y })

  // The header gains an edge once there is something under it.
  const header = useAnimatedStyle(() => ({
    shadowOpacity: interpolate(y.value, [0, 24], [0, 0.08], Extrapolation.CLAMP),
    borderBottomColor: `rgba(13,12,10,${interpolate(y.value, [0, 24], [0, 0.08], Extrapolation.CLAMP)})`,
  }))

  const inner = Math.min(width, 560) - space.gutter * 2
  const tileW = Math.floor((inner - GAP) / 2)
  const shelfCard = Math.min(170, Math.floor(inner / 2.2))

  const shelves = useMemo(() => catalogue.categories
    .map(c => ({ category: c, products: catalogue.inCategory(c.id) }))
    .filter(x => x.products.length > 0), [catalogue])

  // The shop's selected pieces, topped up with the rest of the collection so
  // the shelf is never a lone card while only one or two are marked.
  const featured = useMemo(() => {
    const picked = catalogue.products.filter(p => p.is_popular && p.in_stock !== false)
    if (picked.length >= 4) return picked
    const rest = catalogue.products.filter(p => !picked.includes(p) && p.in_stock !== false && p.price_minor !== null)
    return [...picked, ...rest].slice(0, 8)
  }, [catalogue])

  const first = auth.user?.name?.trim().split(/\s+/)[0]

  async function onRefresh () {
    setRefreshing(true)
    try { await catalogue.refresh() } catch { /* the stale note says so */ } finally { setRefreshing(false) }
  }

  return (
    <View style={{ flex: 1, backgroundColor: color.paper }}>
      <Animated.View style={[s.header, { paddingTop: insets.top + 6 }, header]}>
        <View style={s.headRow}>
          <View style={{ flex: 1 }}>
            <Text style={s.hello} numberOfLines={1}>{first ? t('cat.greeting', { name: first }) : t('cat.title')}</Text>
            <Text style={s.whereText} numberOfLines={1}>{t('cat.since')}</Text>
          </View>
        </View>

        <PressableScale
          scaleTo={0.985}
          onPress={() => router.push('/search')}
          style={s.search}
          accessibilityRole="search"
          accessibilityLabel={t('cat.search')}
        >
          <Text style={s.searchText}>{t('cat.search')}</Text>
          <View style={s.searchBtn}><Icon name="search" size={16} color="#fff" /></View>
        </PressableScale>
      </Animated.View>

      <Animated.ScrollView
        onScroll={onScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{ paddingBottom: 100 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={color.accent} />}
        showsVerticalScrollIndicator={false}
      >
        <View style={[s.pad, { maxWidth: 560 + space.gutter * 2 }]}>
          {catalogue.stale ? <View style={{ marginBottom: 12 }}><Note warn>{t('err.offline')}</Note></View> : null}

          <Animated.View entering={FadeInDown.duration(duration.base).easing(ease.out)} style={s.banner}>
            <View style={s.bannerRule} />
            <View style={{ flex: 1 }}>
              <Text style={s.bannerTitle}>{t('cat.banner')}</Text>
              <Text style={s.bannerLead}>{t('cat.bannerLead')}</Text>
            </View>
          </Animated.View>

        </View>

        {/* What sells, with its price and a + to put it in the basket: the first
            thing under the search, not a banner above a list of categories. */}
        {featured.length > 0 ? (
          <Shelf
            title={t('cat.popular')}
            products={featured}
            cardWidth={shelfCard}
            onAll={() => router.push({ pathname: '/category/[id]', params: { id: 'all' } })}
          />
        ) : null}


        <View style={[s.pad, { maxWidth: 560 + space.gutter * 2 }]}>
          <Text style={[s.shelfTitle, { marginTop: 18, marginBottom: 12 }]}>{t('cat.title')}</Text>
          <View style={s.grid}>
            {catalogue.categories.map((c, i) => {
              const items = catalogue.inCategory(c.id)
              return (
                <CategoryTile
                  key={c.id}
                  id={c.id}
                  name={pick(c.name)}
                  cover={items.find(p => p.is_popular && p.in_stock !== false) ?? items[0]}
                  count={items.length}
                  index={i}
                  width={tileW}
                />
              )
            })}
          </View>

          <PressableScale
            onPress={() => router.push({ pathname: '/category/[id]', params: { id: 'all' } })}
            style={s.allRow}
            accessibilityRole="button"
          >
            <Icon name="grid" size={18} color={color.accent} />
            <Text style={s.allText}>{t('cat.all')}</Text>
            <Text style={s.allCount}>{catalogue.products.length}</Text>
            <Icon name="chevron-right" size={14} color={color.silverInk} />
          </PressableScale>
        </View>

        {shelves.map(({ category, products }) => (
          <Shelf
            key={category.id}
            title={pick(category.name)}
            products={products.slice(0, 10)}
            cardWidth={shelfCard}
            onAll={() => router.push({ pathname: '/category/[id]', params: { id: category.id } })}
          />
        ))}
      </Animated.ScrollView>
    </View>
  )
}

function Shelf ({ title, products, cardWidth, onAll }: {
  title: string; products: Product[]; cardWidth: number; onAll: () => void
}) {
  return (
    <View style={{ marginTop: 26 }}>
      <View style={s.shelfHead}>
        <Text style={s.shelfTitle} numberOfLines={1}>{title}</Text>
        <PressableScale onPress={onAll} style={s.seeAll} accessibilityRole="button" hitSlop={8}>
          <Text style={s.seeAllText}>{t('cat.seeAll')}</Text>
          <Icon name="chevron-right" size={11} color={color.goldDeep} />
        </PressableScale>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: space.gutter, gap: 12 }}
        decelerationRate="fast"
        snapToInterval={cardWidth + 12}
      >
        {products.map(p => <ProductCard key={p.id} product={p} width={cardWidth} />)}
      </ScrollView>
    </View>
  )
}

const s = StyleSheet.create({
  header: {
    backgroundColor: color.paper, paddingHorizontal: space.gutter, paddingBottom: 12, zIndex: 2,
    borderBottomWidth: StyleSheet.hairlineWidth,
    shadowColor: '#0D0C0A', shadowRadius: 10, shadowOffset: { width: 0, height: 4 },
  },
  headRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  hello: { fontFamily: font.displaySemi, fontSize: 24, lineHeight: 27, color: color.ink },
  where: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 1 },
  whereText: { fontFamily: font.medium, fontSize: 12, color: color.silverInk, flexShrink: 1 },

  search: {
    flexDirection: 'row', alignItems: 'center', height: 46, borderRadius: space.radius,
    borderWidth: 1, borderColor: color.line, backgroundColor: color.wash, paddingLeft: 16, paddingRight: 4,
  },
  searchText: { flex: 1, fontFamily: font.body, fontSize: 15.5, color: '#9A9A9E' },
  searchBtn: { width: 38, height: 38, borderRadius: 3, backgroundColor: color.ink, alignItems: 'center', justifyContent: 'center' },

  pad: { paddingHorizontal: space.gutter, paddingTop: 14, width: '100%', alignSelf: 'center' },
  banner: {
    flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, marginBottom: GAP,
    borderRadius: space.radius, backgroundColor: '#FCF9F1',
  },
  bannerRule: { width: 2, alignSelf: 'stretch', backgroundColor: color.gold },
  bannerTitle: { fontFamily: font.displaySemi, fontSize: 17, lineHeight: 21, color: color.ink },
  bannerLead: { fontFamily: font.body, fontSize: 12.5, color: color.silverInk, marginTop: 2 },

  popular: {
    height: 128, borderRadius: space.radiusLg, overflow: 'hidden', marginBottom: GAP,
    backgroundColor: color.accent, padding: 16, flexDirection: 'row',
  },
  popularTag: {
    alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: color.goldLight, borderRadius: 999, paddingVertical: 3, paddingHorizontal: 8, marginBottom: 8,
  },
  popularTagText: { fontFamily: font.bold, fontSize: 11, color: color.ink },
  popularTitle: { fontFamily: font.displaySemi, fontSize: 26, lineHeight: 28, color: '#fff' },
  popularLead: { fontFamily: font.medium, fontSize: 12.5, color: color.goldWash, marginTop: 3 },
  fan: { width: 150, height: '100%' },
  fanPlate: {
    position: 'absolute', width: 86, height: 86, borderRadius: 43, overflow: 'hidden',
    borderWidth: 3, borderColor: 'rgba(255,255,255,0.85)', backgroundColor: color.wash2,
  },

  grid: { flexDirection: 'row', flexWrap: 'wrap', columnGap: GAP, rowGap: 18 },
  allRow: {
    flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: GAP,
    paddingVertical: 15, paddingHorizontal: 16, borderRadius: space.radiusLg, backgroundColor: color.wash,
  },
  allText: { flex: 1, fontFamily: font.semi, fontSize: 15, color: color.ink },
  allCount: { fontFamily: font.bold, fontSize: 13, color: color.silverInk },

  shelfHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: space.gutter, marginBottom: 12 },
  shelfTitle: { fontFamily: font.displaySemi, fontSize: 24, color: color.ink, flexShrink: 1 },
  shelfLead: { fontFamily: font.body, fontSize: 12.5, color: color.silverInk, marginTop: 1 },
  seeAll: { flexDirection: 'row', alignItems: 'center', gap: 3, paddingVertical: 6, paddingLeft: 10 },
  seeAllText: { fontFamily: font.semi, fontSize: 11.5, letterSpacing: 1.2, textTransform: 'uppercase', color: color.goldDeep },
})
