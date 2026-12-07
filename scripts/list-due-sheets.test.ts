import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { getPages } from '../src/lib/page'
import { listSheetFiles } from '../src/lib/sheetFiles'
import { DEFAULT_LABEL, openPrSheetPaths } from './lib/openPrFiles'
import {
  findDueSheets,
  formatReport,
  loadSheets,
  parseOptions,
  run,
  type DueSheet,
  type Tier
} from './list-due-sheets'

const DATE = '2026-11-28'
const SHEETS = {
  oldest: fixture('t1', '2026-11-01'),
  twin: fixture('t1', '2026-11-01'),
  alpha: fixture('t1', '2026-11-14'),
  'recent-t1': fixture('t1', '2026-11-15'),
  hidden: fixture('t1', '2026-11-01', 'Hidden'),
  'older-t2': fixture('t2', '2026-10-31'),
  'recent-t2': fixture('t2', '2026-11-01'),
  'older-t3': fixture('t3', '2026-10-03'),
  'recent-t3': fixture('t3', '2026-10-04')
}

let root: string

beforeAll(() => {
  root = mkdtempSync(join(tmpdir(), 'due-sheets-'))
  for (const [slug, source] of Object.entries(SHEETS)) {
    writeFileSync(join(root, `${slug}.md`), source)
  }
})

afterAll(() => rmSync(root, { recursive: true, force: true }))

it.each([[], ['--json'], ['--date', DATE]])(
  'requires --tier: %j',
  (...args) => {
    expect(() => parseOptions(args)).toThrow(/--tier is required/)
  }
)

test('rejects tiers without a cadence', () => {
  expect(() => parseOptions(['--tier', 't4'])).toThrow(
    /--tier must be t1, t2, or t3/
  )
})
it.each(['2026-02-30', '2026-13-01', '26-11-28'])(
  'rejects invalid --date: %s',
  (date) => {
    expect(() => parseOptions(['--tier', 't1', '--date', date])).toThrow(
      /--date must be YYYY-MM-DD/
    )
  }
)

test('parses --upcoming', () => {
  const options = parseOptions(['--tier', 't2', '--date', DATE, '--upcoming'])
  expect(options.upcoming).toBe(true)
})

it.each([
  ['t1', '2026-11-14'],
  ['t2', '2026-10-31'],
  ['t3', '2026-10-03']
] as const)('treats the %s cadence as inclusive', (tier, stamp) => {
  const rows = findDueSheets(loadSheets(root), { tier, date: DATE })
  expect(rows.map((row) => row.verifiedAt)).toContain(stamp)
})

test('t1 excludes sheets younger than 14 days', () => {
  const rows = dueRows(['--tier', 't1'])
  expect(rows.map((row) => row.slug)).toEqual(['oldest', 'twin', 'alpha'])
})

test('t2 uses a 28-day cadence', () => {
  expect(dueRows(['--tier', 't2']).map((row) => row.slug)).toEqual(['older-t2'])
})

test('--upcoming includes sheets due next', () => {
  const rows = findDueSheets(loadSheets(root), {
    tier: 't2',
    date: DATE,
    upcoming: true
  })
  expect(rows.map((row) => row.slug)).toEqual(['older-t2', 'recent-t2'])
})

test('t3 uses a 56-day cadence', () => {
  expect(dueRows(['--tier', 't3']).map((row) => row.slug)).toEqual(['older-t3'])
})

test('limits the oldest-first result', () => {
  const slugs = dueRows(['--tier', 't1', '--limit', '1']).map((row) => row.slug)
  expect(slugs).toEqual(['oldest'])
})

test('sorts equal stamps by slug', () => {
  const slugs = dueRows(['--tier', 't1']).map((row) => row.slug)
  expect(slugs).toEqual(['oldest', 'twin', 'alpha'])
})

it.each([
  [
    't2',
    '2026-10-31',
    'No t2 sheets are due for verification; sheets in open sheet-refresh PRs are excluded.'
  ],
  [
    't2',
    DATE,
    '1 t2 sheet is due for verification, oldest first; sheets in open sheet-refresh PRs are excluded.'
  ],
  [
    't1',
    DATE,
    '3 t1 sheets are due for verification, oldest first; sheets in open sheet-refresh PRs are excluded.'
  ],
  [
    't3',
    DATE,
    '1 t3 sheet is due for verification, oldest first; sheets in open sheet-refresh PRs are excluded.'
  ]
])('prints the %s summary on %s', (tier, date, expected) => {
  const rows = findDueSheets(loadSheets(root), { tier: tier as Tier, date })
  const line = formatReport(rows, tier as Tier, DEFAULT_LABEL).split('\n')[0]
  expect(line).toBe(expected)
})

test('prints a TSV table with dated rows', () => {
  const output = run(['--tier', 't1', '--date', DATE], {
    root,
    excludedPaths: new Set(),
    print: vi.fn()
  })
  const lines = output.split('\n')

  expect(lines[1]).toBe('')
  expect(lines[2]).toBe('slug\tlast_verified_at\tage')
  expect(lines[3]).toBe('oldest\t2026-11-01\t27d')
})

test('prints upcoming due dates with --upcoming', () => {
  const output = run(['--tier', 't2', '--date', DATE, '--upcoming'], {
    root,
    excludedPaths: new Set(),
    print: vi.fn()
  })
  const lines = output.split('\n')

  expect(lines[0]).toBe(
    '1 t2 sheet is due for verification; 1 is upcoming, oldest first. Sheets in open sheet-refresh PRs are excluded.'
  )
  expect(lines[2]).toBe('slug\tlast_verified_at\tage\tdue')
  expect(lines[3]).toBe('older-t2\t2026-10-31\t28d\t2026-11-28')
  expect(lines[4]).toBe('recent-t2\t2026-11-01\t27d\t2026-11-29')
})

test('prints dashes when a stamp is missing', () => {
  const rows = findDueSheets(
    [
      {
        slug: 'undated',
        frontmatter: { created_at: new Date(DATE), tier: 't1' },
        tier: 't1',
        verifiedAt: null
      }
    ],
    { tier: 't1', date: DATE }
  )
  expect(formatReport(rows, 't1', DEFAULT_LABEL)).toContain('undated\t-\t-')
})

describe('snippet tiers', () => {
  let snippetRoot: string

  beforeAll(() => {
    snippetRoot = mkdtempSync(join(tmpdir(), 'due-snippets-'))
    writeFileSync(join(snippetRoot, 'parent.md'), fixture('t2', '2026-10-31'))
    writeFileSync(
      join(snippetRoot, 'child.md'),
      snippetFixture('parent', '2026-10-31')
    )
    writeFileSync(
      join(snippetRoot, 'orphan.md'),
      snippetFixture('missing', '2026-10-31')
    )
    writeFileSync(
      join(snippetRoot, 'fresh-parent.md'),
      fixture('t2', '2026-11-20')
    )
    writeFileSync(
      join(snippetRoot, 'fresh-child.md'),
      snippetFixture('fresh-parent')
    )
    writeFileSync(
      join(snippetRoot, 'stale-own-child.md'),
      snippetFixture('fresh-parent', '2026-10-01')
    )
    writeFileSync(
      join(snippetRoot, 'fresh-own-child.md'),
      snippetFixture('parent', '2026-11-20')
    )
  })

  afterAll(() => rmSync(snippetRoot, { recursive: true, force: true }))

  test('lists snippets at their parent tier and cadence', () => {
    const output = run(['--tier', 't2', '--date', DATE, '--json'], {
      root: snippetRoot,
      excludedPaths: new Set(),
      print: vi.fn()
    })
    expect((JSON.parse(output) as DueSheet[]).map((row) => row.slug)).toEqual([
      'child',
      'fresh-own-child',
      'parent'
    ])
  })

  test('skips snippets with no tiered parent', () => {
    const rows = findDueSheets(loadSheets(snippetRoot), {
      tier: 't1',
      date: DATE
    })
    expect(rows).toEqual([])
  })
})

test('excludes sheets in open PRs', () => {
  const excluded = openPrSheetPaths(DEFAULT_LABEL, () =>
    JSON.stringify([
      { number: 1, files: [{ path: 'oldest.md' }, { path: '_docs/tiers.md' }] }
    ])
  )
  const slugs = dueRows(['--tier', 't1'], excluded).map((row) => row.slug)
  expect(slugs).toEqual(['twin', 'alpha'])
})
test('run uses open PR paths by default', () => {
  const openPrPaths = vi.fn(() => new Set(['oldest.md']))
  const output = run(['--tier', 't1', '--date', DATE, '--json'], {
    root,
    openPrPaths,
    print: vi.fn()
  })
  expect(JSON.parse(output).map((row: DueSheet) => row.slug)).toEqual([
    'twin',
    'alpha'
  ])
  expect(openPrPaths).toHaveBeenCalledWith(DEFAULT_LABEL)
})

test('warns and continues when gh fails', () => {
  const warn = vi.spyOn(console, 'error').mockImplementation(() => {})
  const excluded = openPrSheetPaths(DEFAULT_LABEL, () => {
    throw new Error('not logged in')
  })

  expect(excluded.size).toBe(0)
  expect(warn.mock.calls[0][0]).toMatch(/could not list open sheet-refresh PRs/)
  warn.mockRestore()
})

test('listing never edits sheets', () => {
  const before = Object.keys(SHEETS).map((slug) =>
    readFileSync(join(root, `${slug}.md`), 'utf8')
  )
  dueRows(['--tier', 't1'])

  const after = Object.keys(SHEETS).map((slug) =>
    readFileSync(join(root, `${slug}.md`), 'utf8')
  )
  expect(after).toEqual(before)
})

test('discovers the same sheets as getPages', async () => {
  const slugs = Object.keys(await getPages())
  expect(
    listSheetFiles()
      .map((path) => path.replace(/\.md$/, ''))
      .sort()
  ).toEqual(slugs.sort())
})

function dueRows(args: string[], excluded = new Set<string>()): DueSheet[] {
  const output = run([...args, '--date', DATE, '--json'], {
    root,
    excludedPaths: excluded,
    print: vi.fn()
  })
  return JSON.parse(output) as DueSheet[]
}

function snippetFixture(parent: string, stamp?: string) {
  return [
    '---',
    'category: Test',
    'created_at: 2010-01-01',
    'links:',
    '  - title: Docs',
    '    url: https://example.com/docs',
    'layout: snippet',
    `parent: /${parent}`,
    `updated: ${stamp ?? '2026-11-01'}`,
    ...(stamp ? [`last_verified_at: ${stamp}`] : []),
    '---',
    '',
    '# Body'
  ].join('\n')
}
function fixture(tier: string, stamp: string, category = 'Test') {
  return [
    '---',
    `category: ${category}`,
    'created_at: 2010-01-01',
    'intro: Hello',
    'links:',
    '  - title: Docs',
    '    url: https://example.com/docs',
    `tier: ${tier}`,
    'last_verified_with: "Tool 1.0."',
    'fragments: [a, b, c, d, e, f, g, h, i, j, k, l]',
    `updated: ${stamp}`,
    `last_verified_at: ${stamp}`,
    '---',
    '',
    '# Body'
  ].join('\n')
}
