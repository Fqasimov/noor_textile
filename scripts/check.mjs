/**
 * Fails when a file generated from shared/ is stale or was edited by hand.
 * Run by the website's and the app's builds: `npm run check` at the root.
 */
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { FILES, ROOT, validate } from './shared-build.mjs'
import { syncPhotos } from './shared-photos.mjs'

validate()
const stale = FILES.filter((f) => existsSync(join(ROOT, f.path.split('/')[0])))
  .filter((f) => { try { return readFileSync(join(ROOT, f.path), 'utf8') !== f.build() } catch { return true } })
  .map((f) => f.path)
const photos = syncPhotos({ write: false, log: false })
if (stale.length || photos) {
  console.error('Out of step with shared/:\n' + stale.map((p) => '  ' + p).join('\n') + (photos ? `\n  ${photos} photograph(s)` : '') + '\nRun `npm run sync` at the repository root.')
  process.exit(1)
}
console.log('Generated files match shared/.')
