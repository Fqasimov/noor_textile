import { useEffect, useRef } from 'react'
import { Pressable, StyleSheet, View, useWindowDimensions } from 'react-native'
import Animated, {
  Easing, runOnJS, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withTiming,
} from 'react-native-reanimated'

import { LOGO_VIEWBOX as V, RING_CENTERS, RING_CY } from './logoPaths'
import { Wordmark, WORDMARK_RATIO } from './BrandMark'
import { color } from '@/theme/tokens'

/* The website's opening, on the phone: a white page, NOOR settles in gold,
   TEXTILE appears in black inside the O's, then the camera flies through the
   first O and the catalogue opens behind it. Same beats as
   web/src/components/IntroOverlay.vue, a little quicker — a site is opened
   once, an app many times a day. Tapping skips straight to the fly-through. */
const ZOOM_AT = 1900
const ZOOM_MS = 1100
const MAX_SCALE = 70

const quart = Easing.bezier(0.76, 0, 0.24, 1)

export function Intro ({ onDone }: { onDone: () => void }) {
  const reduced = useReducedMotion()
  const { width } = useWindowDimensions()
  const done = useRef(false)

  const logoW = Math.min(width * 0.78, 420)
  const ppu = logoW / V.width
  // The first O's centre, relative to the wordmark's centre — the point the camera aims at.
  const dx = (RING_CENTERS[0] - (V.x + V.width / 2)) * ppu
  const dy = (RING_CY - (V.y + V.height / 2)) * ppu

  const gold = useSharedValue(0)
  const textile = useSharedValue(0)
  const zoom = useSharedValue(0)
  const sheet = useSharedValue(1)

  function finish () {
    if (done.current) return
    done.current = true
    onDone()
  }

  function flyThrough () {
    zoom.value = withTiming(1, { duration: ZOOM_MS, easing: quart }, ok => { if (ok) runOnJS(finish)() })
    sheet.value = withDelay(ZOOM_MS * 0.55, withTiming(0, { duration: ZOOM_MS * 0.45 }))
  }

  useEffect(() => {
    if (reduced) {
      gold.value = 1; textile.value = 1
      sheet.value = withDelay(500, withTiming(0, { duration: 300 }, ok => { if (ok) runOnJS(finish)() }))
      return
    }
    gold.value = withTiming(1, { duration: 900, easing: Easing.out(Easing.cubic) })
    textile.value = withDelay(950, withTiming(1, { duration: 600, easing: Easing.out(Easing.quad) }))
    const t = setTimeout(() => flyThrough(), ZOOM_AT)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced])

  const logo = useAnimatedStyle(() => {
    const s = Math.exp(Math.log(MAX_SCALE) * zoom.value)
    return {
      opacity: gold.value,
      transform: [
        { translateX: dx }, { translateY: dy },
        { scale: s * (0.96 + 0.04 * gold.value) },
        { translateX: -dx }, { translateY: -dy },
        // Bring the O to the middle of the screen as the camera closes in.
        { translateX: -dx * zoom.value }, { translateY: -dy * zoom.value },
      ],
    }
  })
  const textileStyle = useAnimatedStyle(() => ({ opacity: textile.value }))
  const sheetStyle = useAnimatedStyle(() => ({ opacity: sheet.value }))

  return (
    <Animated.View style={[StyleSheet.absoluteFill, s.sheet, sheetStyle]}>
      <Pressable style={s.center} onPress={() => { if (zoom.value === 0) flyThrough() }} accessibilityLabel="Noor Textile">
        <Animated.View style={[{ width: logoW, height: logoW * WORDMARK_RATIO }, logo]}>
          <View style={StyleSheet.absoluteFill}>
            <Wordmark width={logoW} showTextile={false} />
          </View>
          <Animated.View style={[StyleSheet.absoluteFill, textileStyle]}>
            <Wordmark width={logoW} plain="transparent" textile={color.ink} />
          </Animated.View>
        </Animated.View>
      </Pressable>
    </Animated.View>
  )
}

const s = StyleSheet.create({
  sheet: { backgroundColor: color.paper },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
})
