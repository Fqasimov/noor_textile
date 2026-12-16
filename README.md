# Noor Textile

Website, content management system (CMS) and mobile app for [Noor Textile](https://noortextile.az), an Azerbaijani house of hand-embroidered home textiles: cushions, tablecloths and runners, napkins, and kids' room textiles.

All three parts read from one catalogue, managed in the CMS:

| Part | Folder | What it is |
|---|---|---|
| Website | `web/` | Vue 3 + Vite + Tailwind 4. Logo intro, collections, catalogue, product pages and cart. Orders go to the server and to WhatsApp. |
| CMS | `web/admin.html` → `/cms` | Vue 3 admin panel, ported from Freshness To Your Home. Products, prices, stock, photos, categories, orders, customers, sets, blog, delivery zones, staff and audit log. Sign-in is an email code plus two-factor authentication (TOTP). |
| API | `backend/` | Laravel 12 (PHP 8.3) with Sanctum. Serves the catalogue, orders and accounts to all three, plus the CMS endpoints. |
| Mobile app | `app/` | Expo (React Native) for iOS and Android: **sign-in and catalogue only**. A piece is ordered through WhatsApp or a phone call from its page. |
| Shared data | `shared/` | `catalogue.json`, `delivery.json`, `brand.json`, `tokens.json` and the product photos. These seed the database and are the offline fallback for the website and the app. |

```
shared/      the one source: catalogue, contacts, colours, photos
scripts/     sync.mjs (shared/ → generated files), check.mjs, fonts/
web/         website + CMS
backend/     Laravel API
app/         Expo app
video/       Remotion composition of the logo intro (MP4 for social)
DESIGN.md    the visual system   ·   BRAND_BRIEF.md  brand analysis
```

## Running it locally

```bash
npm run sync                  # once, at the root: writes the generated files from shared/

# API
cd backend
composer install
cp .env.example .env          # set ADMIN_EMAILS, BLIND_INDEX_KEY; MAIL_MAILER=log for local
php artisan key:generate
php artisan migrate --seed    # seeds the catalogue from ../shared
php artisan serve --port=8077
php artisan queue:work        # in a second terminal; mail is queued, so sign-in codes need it

# Website + CMS
cd web
npm install
VITE_API_URL=http://127.0.0.1:8077 npm run dev   # site at /, CMS at /admin.html
npm run build                                     # dist/, with the CMS at dist/cms/

# App
cd app
npm install
cp .env.example .env          # EXPO_PUBLIC_API_URL (a LAN address for Expo Go on a phone)
npm start
```

If `VITE_API_URL` is not set, the website runs on its bundled catalogue and checkout goes to WhatsApp only.

## Where things are edited

| What | Where |
|---|---|
| Prices, stock, photos, names, descriptions | **The CMS.** Changes reach the website and the app without a deploy. |
| The starting catalogue (seed and offline fallback) | `shared/catalogue.json` + `shared/products/`, then `npm run sync` |
| Phone, WhatsApp, email, address, Instagram | `shared/brand.json`, then `npm run sync` |
| Colours | `shared/tokens.json`, then `npm run sync` |
| Partner logos | `web/src/data/partners.ts` + `web/public/partners/` |

A product with an empty price in the CMS (`price_minor: null`) is shown as **"Qiymət sorğu ilə"** (price on request) and cannot be put in the cart. `cutout: true` marks a photo shot on white, so it is framed without a background.

Never edit a generated file. `npm run check` fails if one is stale or has been edited by hand.

## Fonts and the letter ə

Bodoni Moda and Jost have no ə or Ə. `scripts/fonts/build_fonts.py` adds both to the fonts as composites of each font's own turned "e":

- **Website:** small woff2 supplements, loaded with `unicode-range`.
- **App:** complete TTFs in `app/assets/fonts/`.

Run the script again if a font is ever updated.

## Tests

```bash
cd backend && php artisan test      # 373 tests: API, CMS, orders, catalogue
cd web && npm run typecheck && npm run build
cd app && npm run typecheck
cd app && npm run journey           # the whole app flow in a real browser, against the API
```

## Before launch: to confirm with the client

- **Contacts.** The phone (+994 77 597 47 87), email and address come from the old site. Confirm them, and confirm the correct Instagram handle (`@noor_textile` or `@noortextile`).
- **Delivery zones and fees.** These are placeholders in `shared/delivery.json`, all at 0 ₼, and are editable in the CMS.
- **Product names.** Several marketplace listings had no name, so these are descriptive placeholders:
  - "Nar ağacı", "Heyvan naxışları", "Uzun yastıq, narıncı", "Tünd sarı ornament", "Terrakota medalyon", "Gül çələngi", "Firuzə süfrə-xalça", "Ağ süfrə xalçası"
  - "Qədim Gəncə" was spelled "Gədim Gəncə" in the listing.
- **Missing details:**
  - prices for Palm Summer, Palma and the kids' items
  - the full size of Qədim Gəncə
  - sizes for Muğan and Terrakota medalyon
  - the real size of the long orange cushion
- **Photos.** 16 product images were cropped from marketplace screenshots and are low resolution, and the two kids' images look like AI-rendered mockups. Replace both sets with the original photos.
- **App accounts:**
  - Create Noor's own Expo project (`eas init`) and App Store / Google Play entries. `app.config.ts` and `eas.json` deliberately carry no project id.
  - Bundle id is `az.noortextile.app`.
  - The production API URL in `eas.json` (`https://noortextile.az/server`) is a placeholder.
- **Mail.** Add a sending domain verified in Resend (`MAIL_FROM_ADDRESS`, `PANEL_MAIL_FROM_ADDRESS`).
- **Partner logos.** Get permission to display them.
- **Logo.** The wordmark is a vector rebuild from a 348×158 PNG. Ask for the original vector file (AI/SVG/PDF) and replace the paths in `web/src/logo/logo-paths.ts`.
- **Remotion licence** (only for `video/`). Companies with more than 3 employees need a [company licence](https://remotion.pro/license).
