import { trendingHistory, trendingMonthSeed } from '../data/trending'
import { mapGlobToPages } from './page'
import {
  getCurrentTrendingSnapshot,
  getTrendingAppearances,
  getTrendingMonthPages,
  getTrendingSnapshotAt,
  resolveTrendingPages
} from './trending'

const REQUIRED = [
  'category: Test',
  'created_at: 2020-01-01',
  'intro: Hello',
  'links:',
  '  - title: Docs',
  '    url: https://example.com/docs'
]

const page = (extra: string[] = []) =>
  ['---', ...REQUIRED, ...extra, '---', 'body'].join('\n')

const pages = mapGlobToPages({
  alpha: page(),
  beta: page(),
  gamma: page(),
  featured: page(),
  hidden: [
    '---',
    'category: Hidden',
    'created_at: 2020-01-01',
    'intro: Hello',
    'links:',
    '  - title: Docs',
    '    url: https://example.com/docs',
    '---',
    'body'
  ].join('\n'),
  archived: page(['archived: Old and unmaintained.']),
  deprecated: page(['deprecated: true']),
  snippet: [
    '---',
    'title: Snippet',
    'category: Test',
    'created_at: 2020-01-01',
    'links:',
    '  - title: Docs',
    '    url: https://example.com/docs',
    'layout: snippet',
    '---',
    'snippet'
  ].join('\n'),
  'tests/fixture': page()
})

const monthPages = mapGlobToPages({
  one: page(),
  two: page(),
  three: page(),
  four: page(),
  five: page(),
  six: page()
})

const entries = (date: string, slugs: string[]) =>
  slugs.map((slug) => ({ slug, date }))

const snapshot = (date: string, slugs: string[]) => ({
  since: date,
  entries: entries(date, slugs)
})

const history = [
  ...entries('2026-11-01', ['alpha', 'beta']),
  ...entries('2026-11-08', ['gamma', 'alpha']),
  ...entries('2026-11-15', ['beta', 'gamma'])
]

test('current snapshot is the latest one', () => {
  expect(getCurrentTrendingSnapshot(history).since).toBe('2026-11-15')
  expect(() => getCurrentTrendingSnapshot([])).toThrow('empty')
})

test('snapshot lookup returns the list in effect on a date', () => {
  expect(getTrendingSnapshotAt(history, '2026-10-31')).toBeNull()
  expect(getTrendingSnapshotAt(history, '2026-11-01')?.since).toBe('2026-11-01')
  expect(getTrendingSnapshotAt(history, '2026-11-09')?.since).toBe('2026-11-08')
  expect(getTrendingSnapshotAt(history, '2027-01-01')?.since).toBe('2026-11-15')
})

test('appearances record each week a slug ranked', () => {
  expect(getTrendingAppearances(history, 'alpha')).toEqual([
    { since: '2026-11-01', rank: 1 },
    { since: '2026-11-08', rank: 2 }
  ])
  expect(getTrendingAppearances(history, 'gamma')).toHaveLength(2)
  expect(getTrendingAppearances(history, 'missing')).toEqual([])
})

test('month list keeps stayers and drops the current week', () => {
  const monthHistory = [
    ...entries('2026-11-15', ['one', 'two', 'three']),
    ...entries('2026-11-22', ['two', 'three', 'four']),
    ...entries('2026-11-29', ['three', 'four', 'five']),
    ...entries('2026-12-06', ['six', 'one'])
  ]

  expect(
    getTrendingMonthPages(monthPages, {
      history: monthHistory,
      featured: [],
      seed: []
    }).map((page) => page.slug)
  ).toEqual(['three', 'two', 'four'])
})

test('month list is empty until a page appears in two snapshots', () => {
  expect(
    getTrendingMonthPages(monthPages, {
      history: entries('2026-12-06', ['one', 'six']),
      featured: [],
      seed: []
    })
  ).toEqual([])
})

test('month list falls back to the seed while history is empty', () => {
  expect(
    getTrendingMonthPages(monthPages, {
      history: entries('2026-12-06', ['one', 'six']),
      featured: [],
      seed: entries('2026-12-06', ['one', 'two', 'three'])
    }).map((page) => page.slug)
  ).toEqual(['two', 'three'])
})

test('month seed is a valid dated list', () => {
  expect(trendingMonthSeed.length).toBeGreaterThan(0)
  expect(trendingMonthSeed.length).toBeLessThanOrEqual(24)

  for (const entry of trendingMonthSeed) {
    expect(entry.date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  }

  const slugs = trendingMonthSeed.map((entry) => entry.slug)

  expect(new Set(slugs).size).toBe(slugs.length)
})

test('resolved pages skip snippets, featured, unlisted, and fixtures', () => {
  const resolved = resolveTrendingPages(
    pages,
    snapshot('2026-12-06', [
      'alpha',
      'featured',
      'snippet',
      'hidden',
      'archived',
      'deprecated',
      'tests/fixture',
      'beta'
    ]),
    { featured: ['featured'] }
  )

  expect(resolved.map((page) => page.slug)).toEqual(['alpha', 'beta'])
  expect(resolved.map((page) => page.trendingRank)).toEqual([1, 2])
})

test('featured pages can be included explicitly', () => {
  const resolved = resolveTrendingPages(
    pages,
    snapshot('2026-12-06', ['featured', 'alpha']),
    { excludeFeatured: false, featured: ['featured'] }
  )

  expect(resolved.map((page) => page.slug)).toEqual(['featured', 'alpha'])
})

test('unknown slugs fail instead of dropping out', () => {
  expect(() =>
    resolveTrendingPages(pages, snapshot('2026-12-06', ['missing']))
  ).toThrow('Unknown trending slug: missing')
})

test('trending history is grouped by date without duplicates', () => {
  expect(trendingHistory.length).toBeGreaterThan(0)

  const dates = trendingHistory.map((entry) => entry.date)

  expect(dates).toEqual([...dates].sort())
  expect(new Set(dates).size).toBeGreaterThan(0)

  for (const date of dates) {
    expect(date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  }

  for (const date of new Set(dates)) {
    const entries = trendingHistory.filter((entry) => entry.date === date)

    expect(entries.length).toBeGreaterThan(0)
    expect(entries.length).toBeLessThanOrEqual(24)

    const slugs = entries.map((entry) => entry.slug)

    expect(new Set(slugs).size).toBe(slugs.length)
  }
})
