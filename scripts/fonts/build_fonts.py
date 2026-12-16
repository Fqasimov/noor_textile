"""
Bodoni Moda and Jost have no ə (U+0259) or Ə (U+018F), the most common letter in
Azerbaijani after a. Left alone, every ə on the website and in the app is drawn
from some fallback font. This adds both, built the way type designers build them:
a schwa is a turned e, so each is a composite of the font's own "e" rotated 180°
(Ə scaled up to cap height). Being composites, they follow the "e" exactly.

Outputs:
  app/assets/fonts/*.ttf          complete static fonts for the app (Latin, Latin
                                  Extended, Cyrillic where the family has it, plus ə Ə)
  web/src/assets/fonts/*.woff2    tiny supplements holding only ə and Ə, declared
                                  under the website's family names with a unicode-range

Run from the repository root after `npm ci` in web/:
  pip install fonttools brotli && python3 scripts/fonts/build_fonts.py
"""
from pathlib import Path

from fontTools.merge import Merger
from fontTools.pens.boundsPen import BoundsPen
from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._g_l_y_f import Glyph, GlyphComponent
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "web/node_modules/@fontsource-variable"
APP = ROOT / "app/assets/fonts"
WEB = ROOT / "web/src/assets/fonts"
TMP = ROOT / "scripts/fonts/.build"

SCHWA, CAP_SCHWA = 0x0259, 0x018F


def bounds(font: TTFont, name: str):
    pen = BoundsPen(font.getGlyphSet())
    font.getGlyphSet()[name].draw(pen)
    return pen.bounds  # xmin, ymin, xmax, ymax


def add_schwas(font: TTFont) -> None:
    cmap = font.getBestCmap()
    e = cmap[ord("e")]
    xmin, ymin, xmax, ymax = bounds(font, e)
    lsb = font["hmtx"][e][1]
    adv_e = font["hmtx"][e][0]
    cap = font["OS/2"].sCapHeight or bounds(font, cmap[ord("H")])[3]
    glyf, hmtx = font["glyf"], font["hmtx"]

    def turned(scale_x: float, scale_y: float, base_shift: float):
        comp = GlyphComponent()
        comp.glyphName = e
        comp.transform = [[-scale_x, 0.0], [0.0, -scale_y]]
        # Offsets are applied after the transform (unscaled component offset).
        comp.x = round(scale_x * xmax + lsb)
        comp.y = round(scale_y * ymax + base_shift)
        comp.flags = 0x0004  # ROUND_XY_TO_GRID
        g = Glyph()
        g.numberOfContours = -1
        g.components = [comp]
        return g

    # ə: the e turned in place, same width.
    small = turned(1.0, 1.0, ymin)
    # Ə: turned and scaled so its height matches the capitals; a touch narrower
    # than uniform so the strokes do not look heavier than the caps beside it.
    s = (cap - ymin * 2) / (ymax - ymin)
    sx = s * 0.94
    big = turned(sx, s, ymin)
    big_adv = round(sx * (xmax - xmin) + 2 * lsb)

    order = font.getGlyphOrder()
    for name, glyph, adv in (("uni0259", small, adv_e), ("uni018F", big, big_adv)):
        if name not in order:
            order.append(name)
        glyf.glyphs[name] = glyph
        hmtx.metrics[name] = (adv, lsb)
    font.setGlyphOrder(order)
    glyf.glyphOrder = order
    for name in ("uni0259", "uni018F"):
        glyf[name].recalcBounds(glyf)
    for table in font["cmap"].tables:
        if table.isUnicode():
            table.cmap[SCHWA] = "uni0259"
            table.cmap[CAP_SCHWA] = "uni018F"
    font["maxp"].numGlyphs = len(order)


def static(family: str, subsets: list[str], axis: str, location: dict) -> TTFont:
    parts = []
    TMP.mkdir(parents=True, exist_ok=True)
    for sub in subsets:
        f = TTFont(SRC / family / "files" / f"{family}-{sub}-{axis}-normal.woff2")
        f.flavor = None
        inst = instancer.instantiateVariableFont(f, location)
        path = TMP / f"{family}-{sub}-{'-'.join(map(str, location.values()))}.ttf"
        inst.save(path)
        parts.append(str(path))
    return Merger().merge(parts) if len(parts) > 1 else TTFont(parts[0])


def rename(font: TTFont, ps_name: str) -> None:
    name = font["name"]
    for rec in list(name.names):
        if rec.nameID in (1, 2, 4, 6, 16, 17):
            name.removeNames(nameID=rec.nameID)
    for nid, value in ((1, ps_name), (2, "Regular"), (4, ps_name), (6, ps_name)):
        name.setName(value, nid, 3, 1, 0x409)


APP_FONTS = [
    ("bodoni-moda", ["latin", "latin-ext"], "opsz", {"wght": 500, "opsz": 28}, "BodoniModa-Medium"),
    ("bodoni-moda", ["latin", "latin-ext"], "opsz", {"wght": 600, "opsz": 28}, "BodoniModa-SemiBold"),
    ("jost", ["latin", "latin-ext", "cyrillic"], "wght", {"wght": 400}, "Jost-Regular"),
    ("jost", ["latin", "latin-ext", "cyrillic"], "wght", {"wght": 500}, "Jost-Medium"),
    ("jost", ["latin", "latin-ext", "cyrillic"], "wght", {"wght": 600}, "Jost-SemiBold"),
    ("jost", ["latin", "latin-ext", "cyrillic"], "wght", {"wght": 700}, "Jost-Bold"),
]

# Supplements for the website: one weight per range is close enough for two letters.
WEB_FONTS = [
    ("bodoni-moda", "opsz", {"wght": 460, "opsz": 40}, "bodoni-moda-schwa-460"),
    ("bodoni-moda", "opsz", {"wght": 600, "opsz": 40}, "bodoni-moda-schwa-600"),
    ("jost", "wght", {"wght": 400}, "jost-schwa-400"),
    ("jost", "wght", {"wght": 600}, "jost-schwa-600"),
]


def main() -> None:
    APP.mkdir(parents=True, exist_ok=True)
    WEB.mkdir(parents=True, exist_ok=True)
    for family, subsets, axis, loc, name in APP_FONTS:
        font = static(family, subsets, axis, loc)
        add_schwas(font)
        rename(font, name)
        font.save(APP / f"{name}.ttf")
        print(f"app  {name}.ttf  ({len(font.getBestCmap())} characters, ə Ə included)")
    for family, axis, loc, name in WEB_FONTS:
        font = static(family, ["latin"], axis, loc)
        add_schwas(font)
        opts = Options()
        opts.flavor = "woff2"
        opts.layout_features = []
        opts.notdef_outline = True
        sub = Subsetter(opts)
        sub.populate(unicodes=[SCHWA, CAP_SCHWA])
        sub.subset(font)
        font.flavor = "woff2"
        font.save(WEB / f"{name}.woff2")
        print(f"web  {name}.woff2 ({(WEB / f'{name}.woff2').stat().st_size} bytes)")


if __name__ == "__main__":
    main()
