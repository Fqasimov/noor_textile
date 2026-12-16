/**
 * Copies shared/products/ into the two places that bundle photographs:
 *   web/public/images/products/   served by the website as static files
 *   app/assets/products/          bundled into the app, with a require() map
 * Both copies are gitignored: shared/products is the only one in the repository.
 */
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { ROOT } from './shared-build.mjs'

const SRC = join(ROOT, 'shared/products')
const TARGETS = ['web/public/images/products', 'app/assets/products']

function same (a, b) {
  return existsSync(b) && readFileSync(a).equals(readFileSync(b))
}

export function syncPhotos ({ write, log }) {
  const files = readdirSync(SRC).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort()
  let changed = 0
  for (const target of TARGETS) {
    const dir = join(ROOT, target)
    if (!existsSync(join(ROOT, target.split('/')[0]))) continue // that surface is not in this checkout
    if (write) mkdirSync(dir, { recursive: true })
    for (const f of files) {
      if (same(join(SRC, f), join(dir, f))) continue
      changed++
      if (write) copyFileSync(join(SRC, f), join(dir, f))
      if (log) console.log(`  photo    ${target}/${f}`)
    }
    if (existsSync(dir)) {
      for (const f of readdirSync(dir)) {
        if (/\.(jpe?g|png|webp)$/i.test(f) && !files.includes(f)) {
          changed++
          if (write) rmSync(join(dir, f))
          if (log) console.log(`  removed  ${target}/${f}`)
        }
      }
    }
  }
  // Metro cannot require() a computed path, so the app gets an explicit map.
  if (existsSync(join(ROOT, 'app'))) {
    const map = `// GENERATED from shared/products by \`npm run sync\`. Do not edit.\n/* eslint-disable */\nexport const productPhotos: Record<string, number> = {\n${files.map((f) => `  ${JSON.stringify(f)}: require(${JSON.stringify('./' + f)}),`).join('\n')}\n};\n`
    const path = join(ROOT, 'app/assets/products/index.ts')
    const prev = existsSync(path) ? readFileSync(path, 'utf8') : null
    if (prev !== map) {
      changed++
      if (write) { mkdirSync(join(ROOT, 'app/assets/products'), { recursive: true }); writeFileSync(path, map) }
      if (log) console.log('  map      app/assets/products/index.ts')
    }
  }
  return changed
}
