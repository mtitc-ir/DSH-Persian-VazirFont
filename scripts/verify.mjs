// Offline integrity check for the bundle payload.
//
// Asserts the shape the loader and the installer rely on:
//   - every payload file exists;
//   - package.json declares this bundle and its patch, and cordis.patch.yml
//     inserts a row for the same package name;
//   - the Arabic locale parses as JSON;
//   - the nine role woff2 files hold exactly three distinct contents (one per
//     weight, shared across roles) — the fingerprint of the Vazirmatn
//     substitution documented in fonts/VAZIRMATN.md.
//
// Usage: node scripts/verify.mjs     (exit 0 = pass, 1 = failure)

import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const failures = []

const check = (label, ok, detail = '') => {
  console.log(`${ok ? 'ok' : 'FAIL'}  ${label}${detail ? ` — ${detail}` : ''}`)
  if (!ok) failures.push(label)
}

const required = [
  'package.json',
  'cordis.patch.yml',
  'index.js',
  'lib/client.js',
  'locales/ar.json',
  'fonts/VAZIRMATN.md',
  'fonts/OFL-Vazirmatn.txt',
  'fonts/LICENSE.pdf',
  'fonts/LICENSE-ar.pdf',
  'scripts/register.mjs',
  'install.ps1',
]
for (const rel of required) {
  check(`exists: ${rel}`, existsSync(join(root, rel)))
}

let manifest = null
try {
  manifest = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
} catch (error) {
  check('package.json parses', false, String(error?.message ?? error))
}
if (manifest) {
  check('package name is dsh-persian-vazirfont', manifest.name === 'dsh-persian-vazirfont', String(manifest.name))
  check(
    'bundle patch declared',
    manifest.dsh?.bundle?.patch === './cordis.patch.yml',
    String(manifest.dsh?.bundle?.patch),
  )
  const patch = readFileSync(join(root, 'cordis.patch.yml'), 'utf8')
  check('patch inserts the dsh-persian-vazirfont row', /name:\s*dsh-persian-vazirfont/.test(patch))
  const indexSource = readFileSync(join(root, 'index.js'), 'utf8')
  check("font route is '/dsh-persian-vazirfont/fonts'", indexSource.includes("'/dsh-persian-vazirfont/fonts'"))
  check('no legacy dsh-arabic font route remains', !indexSource.includes('/dsh-arabic/fonts'))
  check('text color scale variables are defined', indexSource.includes('--dsh-persian-vazirfont-accent:') && indexSource.includes('--dsh-persian-vazirfont-gold:'))
  check('color scale is theme-aware', indexSource.includes('data-dsh-persian-vazirfont-theme') && indexSource.includes("'light'") && indexSource.includes("'dark'"))
}

try {
  JSON.parse(readFileSync(join(root, 'locales/ar.json'), 'utf8'))
  check('locales/ar.json parses', true)
} catch (error) {
  check('locales/ar.json parses', false, String(error?.message ?? error))
}

const roles = ['thmanyahsans', 'thmanyahseriftext', 'thmanyahserifdisplay']
const weights = ['Regular', 'Medium', 'Bold']
const hashByWeight = new Map()
for (const weight of weights) {
  const hashes = new Set()
  for (const role of roles) {
    const rel = `fonts/${role}/${role}-${weight}.woff2`
    const path = join(root, rel)
    if (!existsSync(path)) {
      check(`font exists: ${rel}`, false)
      continue
    }
    const hash = createHash('sha256').update(readFileSync(path)).digest('hex')
    hashes.add(hash)
  }
  hashByWeight.set(weight, [...hashes][0])
  check(`weight ${weight}: identical file in all three roles`, hashes.size === 1, `${hashes.size} distinct`)
}
const distinctWeights = new Set(hashByWeight.values()).size
check('exactly three distinct font contents (one per weight)', distinctWeights === 3, `${distinctWeights} distinct`)

for (const rel of ['index.js', 'lib/client.js']) {
  const size = existsSync(join(root, rel)) ? readFileSync(join(root, rel)).length : 0
  check(`non-empty: ${rel}`, size > 0, `${size} bytes`)
}

if (failures.length > 0) {
  console.error(`\nverify: ${failures.length} check(s) failed`)
  process.exit(1)
}
console.log('\nverify: all checks passed')
