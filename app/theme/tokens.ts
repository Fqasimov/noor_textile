/**
 * The app's theme.
 *
 * The palette comes from shared/tokens.json by way of palette.ts, which the
 * website reads too — change a colour there, run `npm run sync` at the
 * repository root, and both surfaces change together. Everything else in this
 * file is the app's own: type sizes and tap targets that a phone wants and a
 * desktop page does not. See shared/README.md.
 */
import { palette } from './palette'

/**
 * The colours components use, named for their role. Every value is either
 * a brand token from shared/tokens.json or a tint of one; nothing else.
 * White, black, gold, silver — the gold is for one accent per screen, and
 * goldDeep is the shade of it that can carry text on white.
 */
export const color = {
  ink: palette.ink,
  inkSoft: palette.inkSoft,
  silverInk: palette.silverInk,
  silver: palette.silver,
  paper: palette.paper,
  wash: palette.wash,
  wash2: '#ECEAE6',
  line: palette.line,
  lineSoft: 'rgba(13,12,10,0.07)',
  gold: palette.gold,
  goldLight: palette.goldLight,
  goldDeep: palette.goldDeep,
  goldWash: '#F6EFDC',
  accent: palette.goldDeep,
  accentDeep: '#5E4515',
  danger: '#9B2C1F',
  night: palette.night,
} as const

export type ColorName = keyof typeof color
export { foil } from './palette'

/**
 * Font families are referenced through these names, never as literal strings
 * in a component. The TTFs in assets/fonts are built by
 * scripts/fonts/build_fonts.py, which adds the Azerbaijani schwa (ə Ə) that
 * Bodoni Moda and Jost lack — without it every ə falls back to the system face.
 *
 * Verify any replacement covers `ə Ə ş Ş ğ Ğ ı İ ç Ç ö Ö ü Ü` and Cyrillic
 * before adopting it.
 */
export const font = {
  // The brand's name and nothing else, as on the website. Latin only, like
  // the name itself.
  wordmark: 'BodoniModa-SemiBold',
  displaySemi: 'BodoniModa-Medium',
  displayBold: 'BodoniModa-SemiBold',
  body: 'Jost-Regular',
  medium: 'Jost-Medium',
  semi: 'Jost-SemiBold',
  bold: 'Jost-Bold',
} as const

export const space = {
  gutter: 16,
  // Near-square corners: a luxury textile house frames its pieces, it does
  // not round them into app tiles. radiusLg is for tiles and sheets.
  radius: 4,
  radiusLg: 6,
  // 48 is the smallest target reliably hit with a thumb.
  tap: 48,
} as const

export const type = {
  h1: { fontFamily: font.displaySemi, fontSize: 32, lineHeight: 36 },
  h2: { fontFamily: font.displaySemi, fontSize: 24, lineHeight: 28 },
  h3: { fontFamily: font.displaySemi, fontSize: 18, lineHeight: 22 },
  body: { fontFamily: font.body, fontSize: 16, lineHeight: 24 },
  small: { fontFamily: font.body, fontSize: 14, lineHeight: 20 },
  tiny: { fontFamily: font.body, fontSize: 12, lineHeight: 16 },
  label: {
    fontFamily: font.semi,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.7,
    textTransform: 'uppercase' as const,
  },
} as const

/**
 * The browser's own focus ring, removed from fields that draw their own
 * (the web preview only — phones have none). The field's border already
 * shows focus, so the ring would be a second, clashing outline.
 */
export const WEB_NO_OUTLINE = { outlineWidth: 0 } as object
