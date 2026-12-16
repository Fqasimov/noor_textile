/**
 * Regenerate every file derived from shared/.
 *
 *   npm run sync        at the repository root
 *
 * Runs before the website builds and before the app starts, so a fresh clone
 * is never one forgotten command away from a stale copy.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { FILES, ROOT, validate } from './shared-build.mjs'
import { syncPhotos } from './shared-photos.mjs'

validate()
let changed = 0
for (const file of FILES) {
  if (!existsSync(join(ROOT, file.path.split('/')[0]))) continue
  const full = join(ROOT, file.path)
  const next = file.build()
  let prev = null
  try { prev = readFileSync(full, 'utf8') } catch { /* new file */ }
  if (prev === next) continue
  mkdirSync(dirname(full), { recursive: true })
  writeFileSync(full, next)
  console.log(`  ${prev === null ? 'new    ' : 'updated'}  ${file.path}`)
  changed++
}
changed += syncPhotos({ write: true, log: true })
console.log(changed ? `\n${changed} file(s) written from shared/.` : 'Everything already matches shared/.')
