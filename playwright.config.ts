import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from '@playwright/test'

const PORT_BASE = 10000
const PORT_RANGE = 10000

// NixOS can't run Playwright's bundled Chromium: it expects FHS library paths
// the Nix store doesn't expose. Use the system Chromium there, unless the
// caller points at another build explicitly.
const NIXOS_CHROMIUM_PATHS = [
  '/run/current-system/sw/bin/chromium',
  '/run/current-system/sw/bin/chromium-browser'
]

function chromiumExecutable() {
  if (process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH) {
    return process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
  }
  if (existsSync('/run/current-system')) {
    return NIXOS_CHROMIUM_PATHS.find((path) => existsSync(path))
  }
}

function worktreePort(projectDir: string): number {
  const digest = createHash('sha256').update(projectDir).digest('hex')
  return PORT_BASE + (parseInt(digest.slice(0, 4), 16) % PORT_RANGE)
}

// Hash the checkout path so parallel worktrees don't compete for one port.
const projectDir = fileURLToPath(new URL('.', import.meta.url))
const port = process.env.PORT ?? worktreePort(projectDir)

const isCI = Boolean(process.env.CI)
const chromiumPath = chromiumExecutable()

export default defineConfig({
  testMatch: /.*\.e2e\.[^.]*/,
  webServer: {
    // Astro 7 backgrounds `astro dev` when it detects an agent; --ignore-lock
    // keeps it in the foreground so Playwright can own its lifetime.
    command: `npm run dev -- --port ${port} --ignore-lock`,
    url: `http://localhost:${port}/`,
    reuseExistingServer: !isCI /* Spawn dev server on CI */,
    // astro build clears node_modules/.vite, so keep the test server's cache
    // out of its way (it runs concurrently with the build in `pnpm run ci`).
    env: { ASTRO_VITE_CACHE_DIR: 'node_modules/.vite-e2e' }
  },
  expect: {
    timeout: isCI ? 5000 : 2500 /* default: 5000 */
  },
  use: {
    baseURL: `http://localhost:${port}/`,
    ...(chromiumPath ? { launchOptions: { executablePath: chromiumPath } } : {})
  }
})
