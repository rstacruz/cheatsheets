import type { SheetList } from './sheetList'

/**
 * Manually curated "Trending" shelf.
 *
 * Append a new week's entries with that week's date; never edit or delete an
 * old entry. The latest date is the current week. Older dates power the month
 * shelf and the "trending over time" view.
 *
 * The list is data-driven: the Fullres top 24 after dropping Featured sheets.
 * Editorial picks belong in src/data/featured.ts, not here.
 */

export const trendingHistory: SheetList = [
  { slug: 'orca-bots', date: '2026-12-06' },
  { slug: 'go', date: '2026-12-06' },
  { slug: 'herdr-tui', date: '2026-12-06' },
  { slug: 'orca', date: '2026-12-06' },
  { slug: 'mysql', date: '2026-12-06' },
  { slug: 'lua', date: '2026-12-06' },
  { slug: 'docker-compose', date: '2026-12-06' },
  { slug: 'datetime', date: '2026-12-06' },
  { slug: 'post-quantum-ssh', date: '2026-12-06' },
  { slug: 'kotlin', date: '2026-12-06' },
  { slug: 'mattpocock-skills', date: '2026-12-06' },
  { slug: 'vim-diff', date: '2026-12-06' },
  { slug: 'homebrew', date: '2026-12-06' },
  { slug: 'codex', date: '2026-12-06' },
  { slug: 'makefile', date: '2026-12-06' },
  { slug: 'pacman', date: '2026-12-06' },
  { slug: 'css', date: '2026-12-06' },
  { slug: 'cron', date: '2026-12-06' },
  { slug: 'moment', date: '2026-12-06' },
  { slug: 'orca-cli', date: '2026-12-06' },
  { slug: 'ollama', date: '2026-12-06' },
  { slug: 'rtorrent', date: '2026-12-06' },
  { slug: 'rsync', date: '2026-12-06' },
  { slug: 'semver', date: '2026-12-06' }
]
