import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outputs = ['lib/index.js', 'lib/client.js']

function snapshot() {
  return Object.fromEntries(outputs.map((file) => [file, readFileSync(resolve(root, file), 'utf8')]))
}

const before = snapshot()
const result = spawnSync(process.execPath, [resolve(root, 'scripts/build.mjs')], {
  cwd: root,
  encoding: 'utf8',
})
if (result.status !== 0) {
  process.stderr.write(result.stdout ?? '')
  process.stderr.write(result.stderr ?? '')
  process.exit(result.status ?? 1)
}
const after = snapshot()
const changed = outputs.filter((file) => before[file] !== after[file])
if (changed.length > 0) {
  console.error(`Committed build output is stale: ${changed.join(', ')}`)
  process.exit(1)
}
console.log('Committed lib/ matches a fresh deterministic build.')
