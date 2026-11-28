import { cp, readdir, rm } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

/*
 * The Cloudflare adapter emits a Workers layout (dist/client + dist/server),
 * but this site deploys to Pages from dist. Pages advanced mode needs
 * dist/_worker.js and static assets at the output root; without this step,
 * Pages serves no index.html and every route returns 404.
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
// Keep the Pages output free of the Workers layout and stale redirects.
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
