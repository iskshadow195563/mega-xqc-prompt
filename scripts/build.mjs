import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const lib = resolve(root, 'lib')
await mkdir(lib, { recursive: true })

await build({
  entryPoints: [resolve(root, 'src/host.ts')],
  outfile: resolve(lib, 'index.js'),
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: 'node20',
  legalComments: 'none',
  logLevel: 'warning',
})

const clientResult = await build({
  entryPoints: [resolve(root, 'src/client.tsx')],
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'browser',
  target: ['es2021'],
  jsx: 'automatic',
  jsxImportSource: 'react',
  external: ['react', 'react/jsx-runtime'],
  minify: true,
  legalComments: 'none',
  logLevel: 'warning',
})

const clientBody = clientResult.outputFiles[0].text
const wrapped = [
  'window.__ModuleLoader__.load({',
  '  id: "dsh-mega-xqc-prompt",',
  '  factory: function (require) {',
  '    var module = { exports: {} };',
  '    var exports = module.exports;',
  clientBody,
  '    return module.exports;',
  '  },',
  '});',
  '',
].join('\n')
await writeFile(resolve(lib, 'client.js'), wrapped, 'utf8')
console.log('Built lib/index.js and lib/client.js with local esbuild.')
