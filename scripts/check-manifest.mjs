import { spawnSync } from 'node:child_process'
import { readFileSync, statSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'))
const fail = (message) => { throw new Error(message) }
const assert = (condition, message) => { if (!condition) fail(message) }
const exists = (relative) => {
  try { return statSync(resolve(root, relative)).size > 0 } catch { return false }
}

assert(pkg.name === 'dsh-mega-xqc-prompt', 'unexpected package name')
assert(pkg.license === 'SEE LICENSE IN LICENSE', 'package license must point at the LICENSE file')
assert(pkg.engines?.dsh === '^0.3.0-rc.4', 'engines.dsh must pin the supported 0.3 line with the running prerelease lower bound')
assert(pkg.engines?.node === '>=20', 'engines.node must require Node 20 or newer')
assert(pkg.dsh?.bundle?.patch === './cordis.patch.yml', 'missing dsh.bundle.patch')
assert(pkg.dsh?.client?.platform === 'web', 'dsh.client.platform must be web')
assert(!pkg.scripts?.prepare, 'prepare script would make GitHub installs require build authorization')
for (const [key, target] of Object.entries(pkg.exports)) {
  if (key.includes('*')) continue
  assert(exists(target), `export ${key} points to a missing file: ${target}`)
}
for (const locale of ['en', 'zh']) {
  const file = `locale/${locale}.json`
  assert(exists(file), `missing ${file}`)
  const data = JSON.parse(readFileSync(resolve(root, file), 'utf8'))
  assert(data.meta?.title === 'MEGA xQc Prompt', `${file} has the wrong title`)
  assert(typeof data.meta?.description === 'string' && data.meta.description.length > 40, `${file} needs a useful description`)
  assert(typeof data.meta?.detail === 'string' && exists(data.meta.detail), `${file} points to a missing detail document`)
  const detail = readFileSync(resolve(root, data.meta.detail), 'utf8').trim()
  assert(detail.split('\n').length === 1 && detail.startsWith('!['), `${data.meta.detail} must contain exactly one image line`)
}
const icon = readFileSync(resolve(root, 'icon.svg'), 'utf8')
assert(statSync(resolve(root, 'icon.svg')).size <= 256 * 1024, 'icon exceeds 256 KiB')
assert(/^<svg\b[^>]*\bwidth="36"[^>]*\bheight="36"[^>]*\bviewBox="0 0 36 36"/.test(icon), 'icon must be a 36x36 SVG')
const preview = readFileSync(resolve(root, 'docs/preview.svg'), 'utf8')
assert(preview.length <= 1024 * 1024, 'preview exceeds 1 MiB recommendation')
for (const [name, svg] of [['icon.svg', icon], ['docs/preview.svg', preview]]) {
  for (const forbidden of ['<script', '<style', '<foreignObject', '<image', '<text', ' onload=', ' onclick=']) {
    assert(!svg.toLowerCase().includes(forbidden.toLowerCase()), `${name} contains forbidden content: ${forbidden}`)
  }
}
const patch = readFileSync(resolve(root, 'cordis.patch.yml'), 'utf8')
assert(patch.includes('name: dsh-mega-xqc-prompt'), 'patch row does not name the package')
assert(!patch.includes('dsh-xqcify'), 'patch still references the old package name')
for (const required of ['LICENSE', 'THIRD_PARTY_NOTICES.md', 'README.md', 'CHANGELOG.md', 'lib/index.js', 'lib/client.js']) {
  assert(exists(required), `missing required release file: ${required}`)
}
assert(readFileSync(resolve(root, 'LICENSE'), 'utf8').includes('MIT + No Capture License (MITNC-1.1)'), 'LICENSE is not MITNC-1.1 text')
const notices = readFileSync(resolve(root, 'THIRD_PARTY_NOTICES.md'), 'utf8')
assert(notices.includes('43aquarius') && notices.includes('wishlessable'), 'third-party notices must cover both upstream projects')
const client = readFileSync(resolve(root, 'lib/client.js'), 'utf8')
assert(client.includes('window.__ModuleLoader__.load') && client.includes('"dsh-mega-xqc-prompt"'), 'client bundle has the wrong loader id')
assert(!client.includes('document.head.appendChild'), 'client bundle still injects global document head styles')

const packed = spawnSync('npm', ['pack', '--dry-run', '--json', '--ignore-scripts'], {
  cwd: root,
  encoding: 'utf8',
  shell: process.platform === 'win32',
})
assert(packed.status === 0, `npm pack --dry-run failed: ${packed.stderr}`)
const packOutput = JSON.parse(packed.stdout)
// npm <= 11 returns an array; npm 12 returns an object keyed by package name.
const packInfo = Array.isArray(packOutput) ? packOutput[0] : Object.values(packOutput)[0]
assert(packInfo && Array.isArray(packInfo.files), 'npm pack output did not include a file list')
const paths = new Set(packInfo.files.map((file) => file.path))
for (const required of [
  'package.json', 'LICENSE', 'THIRD_PARTY_NOTICES.md', 'README.md', 'CHANGELOG.md', 'icon.svg',
  'cordis.patch.yml', 'lib/index.js', 'lib/client.js', 'locale/en.json', 'locale/zh.json',
  'docs/DETAIL.md', 'docs/DETAIL.zh.md', 'docs/preview.svg',
]) {
  assert(paths.has(required), `packed tarball is missing ${required}`)
}
for (const path of paths) {
  assert(!path.startsWith('src/') && !path.startsWith('test/') && !path.startsWith('scripts/'), `packed tarball should not include ${path}`)
}
console.log(`Manifest, locale, artwork, exports and packed file list are valid (${paths.size} packaged files).`)
