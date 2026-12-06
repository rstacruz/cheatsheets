import { featured as featuredList } from '../data/featured'
import type { SheetList, SheetListEntry } from '../data/sheetList'
import { trendingHistory, trendingMonthSeed } from '../data/trending'
import type { SheetPage } from './page'
import { isListed, isSnippet, isTestFixture } from './page/accessors'

const defaultFeaturedSlugs = featuredList.map((entry) => entry.slug)

export type TrendingPage = SheetPage & {
  /** Contiguous rank after filtering, starting at 1. */
  trendingRank: number
  trendingNote?: string
}

/** A derived view of one week's entries. */
export type TrendingSnapshot = {
  since: string
  entries: SheetListEntry[]
}

export type TrendingOptions = {
  history?: SheetList
  maxCount?: number
  excludeFeatured?: boolean
  featured?: string[]
}

const groupSnapshots = (history: SheetList) => {
  const byDate = new Map<string, SheetListEntry[]>()

  for (const entry of history) {
    const entries = byDate.get(entry.date) ?? []
    entries.push(entry)
    byDate.set(entry.date, entries)
  }

  return [...byDate.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([since, entries]) => ({ since, entries }))
}

/** Latest snapshot. Throws when the history is empty. */
export function getCurrentTrendingSnapshot(
  history: SheetList = trendingHistory
) {
  const snapshot = groupSnapshots(history).at(-1)

  if (!snapshot) throw new Error('trendingHistory is empty')

  return snapshot
}

/** Latest snapshot that took effect on or before `date` (`YYYY-MM-DD`). */
export function getTrendingSnapshotAt(history: SheetList, date: string) {
  let match: TrendingSnapshot | null = null

  for (const snapshot of groupSnapshots(history)) {
    if (snapshot.since > date) break
    match = snapshot
  }

  return match
}

/** Every snapshot a slug appeared in, with its rank that week. */
export function getTrendingAppearances(history: SheetList, slug: string) {
  return groupSnapshots(history).flatMap((snapshot) => {
    const index = snapshot.entries.findIndex((entry) => entry.slug === slug)

    return index === -1 ? [] : [{ since: snapshot.since, rank: index + 1 }]
  })
}

/**
 * Resolve a snapshot to pages in ranked order. Unknown slugs throw, so a bad
 * data edit fails the build instead of silently dropping a row.
 */
export function resolveTrendingPages(
  pages: Record<string, SheetPage>,
  snapshot: TrendingSnapshot,
  options: { excludeFeatured?: boolean; featured?: string[] } = {}
) {
  const { excludeFeatured = true, featured = defaultFeaturedSlugs } = options
  const featuredSet = new Set(featured)
  const seen = new Set<string>()
  const resolved: TrendingPage[] = []

  for (const entry of snapshot.entries) {
    if (seen.has(entry.slug)) continue

    seen.add(entry.slug)

    const page = pages[entry.slug]

    if (!page) throw new Error(`Unknown trending slug: ${entry.slug}`)
    if (!isListed(page) || isSnippet(page) || isTestFixture(page)) continue
    if (excludeFeatured && featuredSet.has(entry.slug)) continue

    resolved.push({
      ...page,
      trendingRank: resolved.length + 1,
      trendingNote: entry.note
    })
  }

  return resolved
}

/** Current Trending pages. Snippets and Featured sheets are always excluded. */
export function getTrendingPages(
  pages: Record<string, SheetPage>,
  options: TrendingOptions = {}
) {
  const {
    history = trendingHistory,
    maxCount = 24,
    excludeFeatured = true,
    featured = defaultFeaturedSlugs
  } = options

  return resolveTrendingPages(pages, getCurrentTrendingSnapshot(history), {
    excludeFeatured,
    featured
  }).slice(0, maxCount)
}

const MONTH_WINDOW = 4
const MONTH_MIN_WEEKS = 2

type MonthCandidate = {
  slug: string
  weeks: number
  bestRank: number
  lastRank: number
  lastSince: string
  note?: string
}

/**
 * Pages that stayed in at least two of the last four weekly snapshots,
 * excluding the current week's list. This is the month shelf: it answers
 * "what kept trending" rather than "what is trending right now".
 */
export function getTrendingMonthPages(
  pages: Record<string, SheetPage>,
  options: {
    history?: SheetList
    featured?: string[]
    maxCount?: number
    seed?: SheetList
  } = {}
) {
  const {
    history = trendingHistory,
    featured = defaultFeaturedSlugs,
    maxCount = 24,
    seed = trendingMonthSeed
  } = options
  const currentSlugs = new Set(
    getTrendingPages(pages, { history, featured }).map((page) => page.slug)
  )
  const featuredSet = new Set(featured)
  const candidates = new Map<string, MonthCandidate>()

  for (const snapshot of groupSnapshots(history).slice(-MONTH_WINDOW)) {
    snapshot.entries.forEach((entry, index) => {
      if (featuredSet.has(entry.slug)) return

      const rank = index + 1
      const candidate = candidates.get(entry.slug) ?? {
        slug: entry.slug,
        weeks: 0,
        bestRank: Infinity,
        lastRank: Infinity,
        lastSince: ''
      }

      candidate.weeks += 1
      candidate.bestRank = Math.min(candidate.bestRank, rank)

      if (snapshot.since >= candidate.lastSince) {
        candidate.lastSince = snapshot.since
        candidate.lastRank = rank
        candidate.note = entry.note
      }

      candidates.set(entry.slug, candidate)
    })
  }

  const ranked = [...candidates.values()]
    .filter(
      (candidate) =>
        candidate.weeks >= MONTH_MIN_WEEKS && !currentSlugs.has(candidate.slug)
    )
    .sort(
      (a, b) =>
        b.weeks - a.weeks ||
        a.bestRank - b.bestRank ||
        a.lastRank - b.lastRank ||
        a.slug.localeCompare(b.slug)
    )
  const resolved: TrendingPage[] = []

  for (const candidate of ranked) {
    const page = pages[candidate.slug]

    if (!page) throw new Error(`Unknown trending slug: ${candidate.slug}`)
    if (!isListed(page) || isSnippet(page) || isTestFixture(page)) continue

    resolved.push({
      ...page,
      trendingRank: resolved.length + 1,
      trendingNote: candidate.note
    })

    if (resolved.length >= maxCount) break
  }

  if (resolved.length > 0) return resolved

  const seeded = resolveTrendingPages(
    pages,
    { since: seed[0]?.date ?? '', entries: seed },
    { featured }
  )
    .filter((page) => !currentSlugs.has(page.slug))
    .slice(0, maxCount)

  return seeded.map((page, index) => ({
    ...page,
    trendingRank: index + 1
  }))
}
