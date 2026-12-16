import { StyleSheet, Text, View } from 'react-native'
import { Image } from 'expo-image'
import { useRouter } from 'expo-router'
import Animated, { FadeInDown } from 'react-native-reanimated'

import type { Product } from '@/lib/api'
import { t } from '@/lib/i18n'
import { productPhoto } from '@/lib/photos'
import { duration, ease, STAGGER } from '@/lib/motion'
import { PressableScale } from './PressableScale'
import { color, font, space } from '@/theme/tokens'

/**
 * A collection as a framed photograph: its best piece fills the frame, the
 * name sits under it in the display face with the count beside it. A
 * category added later in the panel gets a tile too, from its first piece.
 */
export function CategoryTile ({ id, name, cover, count, index, width }: {
  id: string; name: string; cover?: Product; count: number; index: number; width: number
}) {
  const router = useRouter()
  const photo = productPhoto(cover)

  return (
    <Animated.View entering={FadeInDown.delay(60 + index * STAGGER).duration(duration.base).easing(ease.out)}>
      <PressableScale
        onPress={() => router.push({ pathname: '/category/[id]', params: { id } })}
        style={{ width }}
        accessibilityRole="button"
        accessibilityLabel={name}
      >
        <View style={[s.frame, { height: width * 1.18 }]}>
          {photo ? <Image source={photo} style={StyleSheet.absoluteFill} contentFit={cover?.cutout ? 'contain' : 'cover'} transition={200} /> : null}
          <View style={s.inner} pointerEvents="none" />
        </View>
        <View style={s.label}>
          <Text style={s.name} numberOfLines={2}>{name}</Text>
          <Text style={s.count}>{t('cat.count', { n: count })}</Text>
        </View>
      </PressableScale>
    </Animated.View>
  )
}

const s = StyleSheet.create({
  frame: { borderRadius: space.radius, overflow: 'hidden', backgroundColor: color.wash },
  // A hairline gold rule inset from the edge — the frame a print gets.
  inner: {
    position: 'absolute', top: 7, left: 7, right: 7, bottom: 7,
    borderWidth: StyleSheet.hairlineWidth * 2, borderColor: 'rgba(233,207,140,0.85)', borderRadius: 2,
  },
  label: { paddingTop: 9, gap: 2 },
  name: { fontFamily: font.displaySemi, fontSize: 17, lineHeight: 20, color: color.ink },
  count: { fontFamily: font.body, fontSize: 11.5, letterSpacing: 0.4, color: color.silverInk },
})
