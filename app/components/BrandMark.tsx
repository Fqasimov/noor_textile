import { Text, View } from 'react-native'
import Svg, { Defs, G, LinearGradient, Path, Stop } from 'react-native-svg'

import {
  LETTER_N, LETTER_R, LOGO_VIEWBOX as V, ORNAMENT_FILLS, ORNAMENT_STROKES, QUARTERS, RING_CENTERS, RING_CY, TEXTILE,
} from './logoPaths'
import { color, font, foil as FOIL } from '@/theme/tokens'

export const WORDMARK_RATIO = V.height / V.width

/**
 * The NOOR TEXTILE wordmark, drawn from the same vectors as the website's.
 * N, R and the two O-frames are gold foil; TEXTILE, inside the O's, is ink.
 * `plain` draws every part in one colour, for small sizes where foil muddies.
 */
export function Wordmark ({ width = 180, textile = color.ink, plain, showTextile = true }: {
  width?: number; textile?: string; plain?: string; showTextile?: boolean
}) {
  const gold = plain ?? 'url(#nt-foil)'
  const goldB = plain ?? 'url(#nt-foilb)'
  return (
    <Svg width={width} height={width * WORDMARK_RATIO} viewBox={`${V.x} ${V.y} ${V.width} ${V.height}`} accessibilityLabel="Noor Textile">
      {plain ? null : (
        <Defs>
          <LinearGradient id="nt-foil" x1="20" y1="30" x2="316" y2="114" gradientUnits="userSpaceOnUse">
            {FOIL.map((c, i) => <Stop key={i} offset={[0, 0.22, 0.4, 0.58, 0.78, 1][i]} stopColor={c} />)}
          </LinearGradient>
          <LinearGradient id="nt-foilb" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor="#9c7a2e" />
            <Stop offset="0.45" stopColor="#f0d998" />
            <Stop offset="1" stopColor="#a8822f" />
          </LinearGradient>
        </Defs>
      )}
      <G fill={gold}>
        <Path d={LETTER_N} />
        <Path d={LETTER_R} />
      </G>
      {showTextile ? <G fill={textile}>{TEXTILE.map((d, i) => <Path key={i} d={d} />)}</G> : null}
      {RING_CENTERS.map(cx => <Ring key={cx} cx={cx} stroke={goldB} />)}
    </Svg>
  )
}

/** One ornamented O-frame: a quarter drawn once and mirrored four ways. */
export function Ring ({ cx, cy = RING_CY, stroke }: { cx: number; cy?: number; stroke: string }) {
  return (
    <G transform={`translate(${cx} ${cy})`}>
      {QUARTERS.map(q => (
        <G key={q} transform={q}>
          {ORNAMENT_STROKES.map((s, i) => (
            <Path key={i} d={s.d} fill="none" stroke={stroke} strokeWidth={s.w} strokeLinecap="round" />
          ))}
          {ORNAMENT_FILLS.map((d, i) => <Path key={`f${i}`} d={d} fill={stroke} />)}
        </G>
      ))}
    </G>
  )
}

/** The single ornamented O, as a small square mark (tab headers, the avatar). */
export function BrandMark ({ size = 36, tint }: { size?: number; tint?: string }) {
  return (
    <Svg width={size} height={size} viewBox="-40 -40 80 80">
      {tint ? null : (
        <Defs>
          <LinearGradient id="nt-mark" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor="#9c7a2e" />
            <Stop offset="0.45" stopColor="#f0d998" />
            <Stop offset="1" stopColor="#a8822f" />
          </LinearGradient>
        </Defs>
      )}
      <Ring cx={0} cy={0} stroke={tint ?? 'url(#nt-mark)'} />
    </Svg>
  )
}

/** Initials in a gold-washed disc: the person, without asking for a photo. */
export function Avatar ({ name, size = 52 }: { name: string | null | undefined; size?: number }) {
  const initials = (name ?? '').trim().split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]!.toUpperCase()).join('') || '·'
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: color.goldWash, borderWidth: 1, borderColor: color.goldLight, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontFamily: font.displaySemi, fontSize: size * 0.38, color: color.goldDeep }}>{initials}</Text>
    </View>
  )
}
