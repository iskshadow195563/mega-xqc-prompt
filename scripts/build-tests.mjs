import { mkdir, readdir, rm } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const testDir = resolve(root, 'test')
const outdir = resolve(root, '.test-dist')
await rm(outdir, { recursive: true, force: true })
await mkdir(outdir, { recursive: true })

const entries = (await readdir(testDir))
  .filter((name) => name.endsWith('.test.ts'))
  .map((name) => resolve(testDir, name))
if (entries.length === 0) {
  console.error('No test files found.')
  process.exit(1)
}

await build({
  entryPoints: entries,
  outdir,
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: 'node20',
  sourcemap: 'inline',
  legalComments: 'none',
  logLevel: 'warning',
  outExtension: { '.js': '.mjs' },
  entryNames: '[name]',
})
console.log(`Bundled ${entries.length} test file(s).`)
