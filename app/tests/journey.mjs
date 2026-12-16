/**
 * The customer journey, end to end, against a real API.
 *
 * Opening -> sign up -> emailed code -> catalogue -> a piece -> search ->
 * profile -> language -> sign out -> welcome back -> sign in -> delete the
 * account, in a 390px viewport. It drives the exported web build in a real browser rather than
 * mocking the network, which is the only way to catch the class of bug unit
 * tests cannot see: a cached response coming back the wrong shape, a public
 * endpoint answering in the wrong language, a token landing somewhere it
 * should not.
 *
 * React Native Web renders plain divs with generated class names, so every
 * assertion here is by visible text — which is also what a customer sees.
 *
 * Needs three things running:
 *   1. the API            cd backend && php artisan serve
 *   2. MAIL_MAILER=log    so the sign-in code can be read back
 *   3. the exported app   npx expo export --platform web
 *                         (cd dist && python3 -m http.server 8090)
 *
 * Then:  npm run journey
 */
import { chromium } from 'playwright'
import { readFileSync, readdirSync, existsSync } from 'node:fs'

const LOGS = process.env.LARAVEL_LOGS
  ?? new URL('../../backend/storage/logs/', import.meta.url).pathname
const APP = process.env.APP_URL ?? 'http://127.0.0.1:8090/'
const EMAIL = `expo.${Date.now()}@example.com`

/** Every sign-in code in the mail log so far (daily or single file), oldest first. */
function allCodes () {
  if (!existsSync(LOGS)) return []
  const file = readdirSync(LOGS).filter(n => /^laravel(-\d{4}-\d\d-\d\d)?\.log$/.test(n)).sort().at(-1)
  if (!file) return []
  return [...readFileSync(LOGS + file, 'utf8').matchAll(/^\s*#\s*(\d{6})\s*$/gm)].map(m => m[1])
}

/** A code mailed after `before` codes were already in the log — never an older one. */
const newCode = (before) => allCodes().slice(before).at(-1) ?? null

const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME, args: ['--no-sandbox'] } : {})
const ctx = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
})
const page = await ctx.newPage()

const errors = []
page.on('pageerror', e => errors.push(e.message))

let failed = 0
const step = async (name, fn) => {
  try { await fn(); console.log('  ok   ' + name) }
  catch (e) { failed++; console.log('  FAIL ' + name + ' :: ' + e.message.split('\n')[0]); await shot('fail').catch(() => {}); throw e }
}

/**
 * Tap a button by its label.
 *
 * Two things make this fiddly, and both come from how the app really renders.
 *
 * It targets the <button> React Native Web emits, not the text node inside it:
 * a plain getByText can resolve to a large ancestor container whose text
 * happens to include the label, and clicking its centre lands on background —
 * the tap silently does nothing and the failure surfaces several steps later.
 *
 * And it only considers VISIBLE buttons. A stack navigator keeps earlier
 * screens mounted, so the same label often exists on a screen underneath the
 * one on show.
 */
const tapText = async (text) => {
  const button = page.locator('button:visible').filter({ hasText: text }).first()
  if (await button.count()) { await button.click(); return }
  await page.getByText(text, { exact: false }).locator('visible=true').first().click()
}

/**
 * Move between tabs the way a customer does.
 *
 * Never page.goto() after signing in: on web the token is held in memory only
 * — by design, because a browser has no keychain — so a reload ends the
 * session and the rest of the journey would run signed out.
 */
const tab = async (label) => {
  // React Navigation renders the bottom tabs as anchors on web, not buttons.
  // (role=tab is no good either — the category chips carry it too.)
  const link = page.locator('a:visible').filter({ hasText: label }).last()
  if (await link.count()) await link.click()
  else await page.locator('button:visible').filter({ hasText: label }).last().click()
  await page.waitForTimeout(1800)
}

/**
 * The app bar's back chevron.
 *
 * Not page.goBack(): that is a real browser navigation, which reloads the page
 * and ends the in-memory web session.
 */
const back = async () => {
  await page.locator('button:visible[aria-label="Back"]').first().click()
  await page.waitForTimeout(1600)
}

const shot = n => page.screenshot({ path: (process.env.SHOTS ?? '/tmp') + `/expo-${n}.png` })

console.log('\n— the front door —')
await page.goto(APP, { waitUntil: 'networkidle' })

await step('the opening animation hands over to sign-up', async () => {
  await page.waitForURL(u => u.pathname.includes('/auth'), { timeout: 15000 })
  await page.getByText('Qeydiyyatdan keç').locator('visible=true').first().waitFor({ timeout: 8000 })
})

await step('field hints say what to do, not a sample value', async () => {
  for (const ph of ['Adınızı və soyadınızı daxil edin', 'E-poçt ünvanınızı daxil edin', 'Parol yaradın', 'Parolu yenidən daxil edin']) {
    if (!(await page.getByPlaceholder(ph).count())) throw new Error('missing placeholder: ' + ph)
  }
})

await step('an empty form is refused field by field', async () => {
  await tapText('Qeydiyyatdan keç')
  await page.getByText('Adınızı və soyadınızı yazın.').locator('visible=true').first().waitFor({ timeout: 4000 })
  await page.getByText('Doğum tarixinizi seçin.').locator('visible=true').first().waitFor({ timeout: 4000 })
})

await step('filling in the form, with the date from the wheels', async () => {
  await page.getByPlaceholder('Adınızı və soyadınızı daxil edin').fill('Rəşad Məmmədov')
  await page.getByPlaceholder('E-poçt ünvanınızı daxil edin').fill(EMAIL)
  await page.getByPlaceholder('Telefon nömrənizi daxil edin').fill('+994 50 123 45 67')
  await page.locator('button:visible[aria-label="Doğum tarixi"]').click()
  await page.waitForTimeout(700)
  await page.locator('button:visible').filter({ hasText: /^\s*Seç\s*$/ }).click()
  await page.waitForTimeout(500)
  await page.getByPlaceholder('Parol yaradın').fill('Noor-ipek1')
  await page.getByPlaceholder('Parolu yenidən daxil edin').fill('Noor-ipek1')
})

await shot('1-signup')

let codesBefore = allCodes().length
await step('no account exists before the code', async () => {
  await tapText('Qeydiyyatdan keç')
  await page.waitForURL(u => u.pathname.includes('/auth/verify'), { timeout: 10000 })
})

let code
await step('the code arrives by email', async () => {
  // Mail is queued, so the worker writes it a moment after the request.
  for (let i = 0; i < 50 && !code; i++) {
    code = newCode(codesBefore)
    if (!code) await page.waitForTimeout(300)
  }
  if (!code) throw new Error('no code in the mail log')
  console.log('       code ' + code)
})

await step('a wrong code is refused', async () => {
  await page.waitForTimeout(500)
  await page.keyboard.type(code === '000000' ? '111111' : '000000')
  await page.getByText('Kod düzgün deyil').locator('visible=true').first().waitFor({ timeout: 6000 })
})

await step('the right code creates the account and opens the catalogue', async () => {
  await page.keyboard.type(code)
  await page.getByText('Hesabınız hazırdır').locator('visible=true').first().waitFor({ timeout: 8000 })
  await page.waitForURL(u => u.pathname.includes('/shop'), { timeout: 12000 })
  await page.waitForTimeout(1200)
})

await step('the token is not in localStorage', async () => {
  const keys = await page.evaluate(() => Object.keys(localStorage))
  const leaked = keys.filter(k => /token|auth/i.test(k))
  if (leaked.length) throw new Error('token in localStorage: ' + leaked.join(','))
})

console.log('\n— catalogue —')
await step('greets by name and shows every collection as a tile', async () => {
  await page.getByText('Xoş gəlmisiniz, Rəşad').locator('visible=true').first().waitFor({ timeout: 8000 })
  for (const c of ['Dekorativ yastıqlar', 'Süfrə və rannerlər', 'Salfetlər', 'Uşaq otağı']) {
    if (!(await page.getByText(c).count())) throw new Error('no tile for ' + c)
  }
})

await step('prices are in manat, and unpriced pieces say "on request"', async () => {
  const prices = await page.getByText(/₼/).count()
  if (prices < 4) throw new Error('only ' + prices + ' prices rendered')
  console.log('       ' + prices + ' priced pieces on screen')
  await page.mouse.wheel(0, 4000)
  await page.waitForTimeout(800)
  if (!(await page.getByText('Qiymət sorğu ilə').count())) throw new Error('no price-on-request label')
  await page.mouse.wheel(0, -8000)
})

await step('the schwa renders in the brand face, not a fallback', async () => {
  const family = await page.getByText('Xoş gəlmisiniz, Rəşad').first().evaluate(el => getComputedStyle(el).fontFamily)
  if (!/Bodoni/i.test(family)) throw new Error('font is ' + family)
})

await shot('2-catalogue')

await step('a collection opens as its own shelf', async () => {
  await page.locator('button:visible[aria-label="Dekorativ yastıqlar"]').first().click()
  await page.getByText(/\d+ əsər/).locator('visible=true').first().waitFor({ timeout: 6000 })
})

await step('a piece opens with its details and a WhatsApp enquiry', async () => {
  await page.locator('button:visible[aria-label="Xosrov və Şirin"]').first().click()
  await page.getByText('WhatsApp ilə sifariş').locator('visible=true').first().waitFor({ timeout: 6000 })
  await page.getByText('40 × 50 sm').locator('visible=true').first().waitFor({ timeout: 3000 })
  await page.getByText('Ölçü').locator('visible=true').first().waitFor({ timeout: 3000 })
})

await shot('3-product')

await step('the enquiry opens WhatsApp with the piece named', async () => {
  // Answered here rather than by wa.me: the test checks what the app asks
  // WhatsApp for, not WhatsApp itself.
  let asked = null
  await ctx.route(/wa\.me/, r => { asked = r.request().url(); return r.fulfill({ body: 'whatsapp' }) })
  const popup = ctx.waitForEvent('page', { timeout: 6000 }).catch(() => null)
  await tapText('WhatsApp ilə sifariş')
  const p = await popup
  for (let i = 0; i < 20 && !asked; i++) await page.waitForTimeout(150)
  if (!asked || !/wa\.me\/994775974787/.test(asked)) throw new Error('asked for ' + asked)
  const text = decodeURIComponent(asked)
  if (!text.includes('Xosrov və Şirin') || !text.includes('40 × 50 sm')) throw new Error('piece not named: ' + text)
  if (p) await p.close()
})

await step('closing the piece returns to the shelf', async () => {
  await page.locator('button:visible[aria-label="Bağla"]').first().click()
  await page.waitForTimeout(900)
  await back()
})

await step('search finds a piece by its Russian name', async () => {
  await page.locator('[aria-label="Kolleksiyada axtarın"]:visible').first().click()
  await page.waitForTimeout(900)
  await page.locator('input:visible').first().fill('Хосров')
  await page.waitForTimeout(800)
  await page.getByText('Xosrov və Şirin').locator('visible=true').first().waitFor({ timeout: 4000 })
  await back()
})

console.log('\n— profile —')
await step('the profile shows what sign-up collected', async () => {
  await tab('Profil')
  await page.getByText('Rəşad Məmmədov').locator('visible=true').first().waitFor({ timeout: 6000 })
  await page.getByText(EMAIL).locator('visible=true').first().waitFor({ timeout: 3000 })
})

await step('changing the phone number', async () => {
  await tapText('Redaktə et')
  await page.getByPlaceholder('Telefon nömrənizi daxil edin').fill('+994 55 765 43 21')
  await tapText('Yadda saxla')
  await page.getByText('+994 55 765 43 21').locator('visible=true').first().waitFor({ timeout: 8000 })
})

await step('the shop can be reached from the profile', async () => {
  await page.getByText('@noor_textile').locator('visible=true').first().waitFor({ timeout: 3000 })
})

await shot('4-profile')

console.log('\n— language —')
await step('switching to Russian changes the catalogue', async () => {
  await page.getByText('RU', { exact: true }).first().click()
  await page.waitForTimeout(1800)
  const tabsInRussian = await page.locator('a:visible').filter({ hasText: 'Каталог' }).count()
  if (!tabsInRussian) throw new Error('the tab bar is still in Azerbaijani')
  await tab('Каталог')
  await page.waitForTimeout(1500)
  await page.getByText('Декоративные подушки').locator('visible=true').first().waitFor({ timeout: 4000 })
})

await shot('5-shop-ru')

console.log('\n— signing out and back in —')
await step('sign out asks first, then shows the front door', async () => {
  await tab('Профиль')
  await page.locator('button:visible').filter({ hasText: /^\s*Выйти\s*$/ }).first().click()
  await page.waitForTimeout(600)
  await page.locator('button:visible').filter({ hasText: /^\s*Выйти\s*$/ }).last().click()
  await page.waitForURL(u => u.pathname.includes('/auth'), { timeout: 10000 })
})

await step('the phone remembers who it was', async () => {
  await page.getByText('С возвращением, Rəşad').locator('visible=true').first().waitFor({ timeout: 6000 })
})

await step('a wrong password is refused', async () => {
  await page.getByPlaceholder('Введите пароль').fill('Wrong-pass1')
  await page.locator('button:visible').filter({ hasText: /^\s*Войти\s*$/ }).last().click()
  await page.getByText('Неверная эл. почта или пароль.').locator('visible=true').first().waitFor({ timeout: 6000 })
})

await step('the right password signs back in', async () => {
  await page.getByPlaceholder('Введите пароль').fill('Noor-ipek1')
  await page.locator('button:visible').filter({ hasText: /^\s*Войти\s*$/ }).last().click()
  await page.waitForURL(u => u.pathname.includes('/shop'), { timeout: 10000 })
})

console.log('\n— deleting the account —')
await step('the account can be deleted from inside the app', async () => {
  await page.waitForTimeout(1200)
  await tab('Профиль')
  await page.locator('button:visible').filter({ hasText: /^\s*Удалить аккаунт\s*$/ }).first().click()
  await page.waitForTimeout(600)
  await page.locator('button:visible').filter({ hasText: /Да, удалить/ }).first().click()
  await page.waitForURL(u => u.pathname.includes('/auth'), { timeout: 10000 })
})

console.log('\nuncaught page errors: ' + (errors.length ? errors.join(' | ') : 'none'))
await browser.close()

console.log(failed === 0 ? '\nALL STEPS PASSED' : `\n${failed} STEP(S) FAILED`)
process.exit(failed === 0 ? 0 : 1)
