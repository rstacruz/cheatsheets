import { cp, readdir, rm } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

/*
 * Pages advanced-mode output for ADR 003:
 * _docs/adrs/adr-003-server-side-rendering.md
 */

const dist = new URL('../dist/', import.meta.url)
const client = new URL('../dist/client/', import.meta.url)

for (const entry of await readdir(client)) {
  await cp(new URL(entry, client), new URL(entry, dist), { recursive: true })
}

await build({
  entryPoints: [
    fileURLToPath(new URL('../dist/server/entry.mjs', import.meta.url))
  ],
  outfile: fileURLToPath(new URL('../dist/_worker.js', import.meta.url)),
  bundle: true,
  format: 'esm',
  platform: 'neutral',
  target: 'esnext',
  external: ['cloudflare:workers', 'node:*'],
  logLevel: 'silent'
})
await Promise.all([
  rm(new URL('../dist/client/', import.meta.url), {
    recursive: true,
    force: true
  }),
  rm(new URL('../dist/server/', import.meta.url), {
    recursive: true,
    force: true
  }),
  rm(new URL('../.wrangler/deploy/', import.meta.url), {
    recursive: true,
    force: true
  })
])
