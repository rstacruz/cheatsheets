import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import grayMatter from 'gray-matter'
import { isListed } from '../src/lib/page/accessors'
import { listSheetFiles } from '../src/lib/sheetFiles'
import {
  SheetFrontmatterSchema,
  type SheetFrontmatter
} from '../src/types/SheetFrontmatter'

const TIERS = ['t1', 't2', 't3'] as const
const FIELDS = ['seo_title', 'description'] as const
const USAGE =
  'Usage: sheets:seo [--tier t1,t2[,t3]] [--field seo_title,description] [--gsc <path>] [--limit N] [--json]'

type Tier = (typeof TIERS)[number]
type Field = (typeof FIELDS)[number]
type Sheet = { slug: string; frontmatter: SheetFrontmatter }
type Options = {
  tiers: Tier[]
  fields: Field[]
  gscPath?: string
  limit?: number
  json: boolean
}
type PageStats = {
  impressions: number
  clicks: number
  weightedPosition: number
  queries: Array<{ query: string; impressions: number }>
}
export type GscPageStats = {
  impressions: number
  clicks: number
  position: number | null
  queries: string[]
}
export type GapRow = {
  slug: string
  tier: Tier | null
  missing: string
  impressions: number | null
  clicks: number | null
  position: number | null
  queries: string[]
}
type Dependencies = { root?: string; print?: (text: string) => void }

function parseList<T extends string>(
  value: string,
  allowed: readonly T[],
  flag: string
): T[] {
  const items = value.split(',').map((item) => item.trim())
  if (items.some((item) => !allowed.includes(item as T))) {
    throw new Error(`${flag} must use ${allowed.join(', ')}`)
  }
  return [...new Set(items)] as T[]
}

export function parseOptions(args: string[]): Options {
  let tiers: Tier[] = [...TIERS]
  let fields: Field[] = [...FIELDS]
  let gscPath: string | undefined
  let limit: number | undefined
  let json = false

  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index]

    if (arg === '--json') {
      json = true
      continue
    }
    if (arg === '--tier') {
      const value = args[++index]
      if (!value) throw new Error('--tier needs a comma-separated list')
      tiers = parseList(value, TIERS, '--tier')
      continue
    }
    if (arg === '--field') {
      const value = args[++index]
      if (!value) throw new Error('--field needs a comma-separated list')
      fields = parseList(value, FIELDS, '--field')
      continue
    }
    if (arg === '--gsc') {
      gscPath = args[++index]
      if (!gscPath) throw new Error('--gsc needs a path')
      continue
    }
    if (arg === '--limit') {
      limit = Number(args[++index])
      if (!Number.isInteger(limit) || limit < 1) {
        throw new Error('--limit must be a positive integer')
      }
      continue
    }
    throw new Error(`unknown option: ${arg}`)
  }

  return { tiers, fields, gscPath, limit, json }
}

/** Frontmatter straight from disk; Node cannot use `getPages()`' Vite glob */
export function loadSheets(root = process.cwd()): Sheet[] {
  return listSheetFiles(root).map((path) => {
    const source = readFileSync(join(root, path), 'utf8')
    return {
      slug: path.replace(/\.md$/, ''),
      frontmatter: SheetFrontmatterSchema.parse(grayMatter(source).data)
    }
  })
}

function pageSlug(url: string): string | null {
  try {
    const parsed = new URL(url)
    if (parsed.hostname !== 'devhints.io') return null
    const path = parsed.pathname.replace(/\/+$/, '')
    if (!path || path === '/') return null
    return decodeURIComponent(path.slice(1))
  } catch {
    return null
  }
}

const HEAD_TERM = /\bcheat\s?sheets?\b|\breference\b/i

function isHeadQuery(query: string, slug: string): boolean {
  const text = query.toLowerCase().trim()
  const name = slug.split('/').pop() ?? slug
  return text === name || text === 'devhints' || HEAD_TERM.test(text)
}

/** Page totals and top queries from a GSC PAGE,QUERY JSONL export */
export function loadGsc(path: string) {
  const pages = new Map<string, PageStats>()

  for (const line of readFileSync(path, 'utf8').split('\n')) {
    if (!line.trim()) continue
    const row = JSON.parse(line) as {
      keys?: unknown
      impressions?: number
      clicks?: number
      position?: number
    }
    if (!Array.isArray(row.keys) || row.keys.length < 2) continue
    const slug = pageSlug(String(row.keys[0]))
    if (!slug) continue

    const impressions = row.impressions ?? 0
    const page = pages.get(slug) ?? {
      impressions: 0,
      clicks: 0,
      weightedPosition: 0,
      queries: []
    }
    page.impressions += impressions
    page.clicks += row.clicks ?? 0
    page.weightedPosition += (row.position ?? 0) * impressions
    page.queries.push({ query: String(row.keys[1]), impressions })
    pages.set(slug, page)
  }

  const result = new Map<string, GscPageStats>()
  for (const [slug, page] of pages) {
    const queries: string[] = []
    const ranked = [...page.queries].sort(
      (a, b) => b.impressions - a.impressions || a.query.localeCompare(b.query)
    )
    for (const { query } of ranked) {
      if (isHeadQuery(query, slug)) continue
      queries.push(query)
      if (queries.length === 5) break
    }
    result.set(slug, {
      impressions: page.impressions,
      clicks: page.clicks,
      position: page.impressions
        ? Math.round((page.weightedPosition / page.impressions) * 10) / 10
        : null,
      queries
    })
  }
  return result
}

export function findSeoGaps(
  sheets: Sheet[],
  options: Pick<Options, 'tiers' | 'fields'>,
  gsc?: Map<string, GscPageStats>
): GapRow[] {
  const rows = sheets.flatMap(({ slug, frontmatter }) => {
    if (frontmatter.layout === 'snippet' || !isListed({ frontmatter }))
      return []
    if (!frontmatter.tier || !options.tiers.includes(frontmatter.tier))
      return []

    const missing = options.fields.flatMap((field) => {
      if (frontmatter[field]) return []
      return [field === 'seo_title' ? 'seo' : 'desc']
    })
    if (!missing.length) return []

    const stats = gsc?.get(slug)
    return [
      {
        slug,
        tier: frontmatter.tier,
        missing: missing.join(','),
        impressions: stats?.impressions ?? null,
        clicks: stats?.clicks ?? null,
        position: stats?.position ?? null,
        queries: stats?.queries ?? []
      }
    ]
  })

  return rows.sort(
    (a, b) =>
      (b.impressions ?? -1) - (a.impressions ?? -1) ||
      a.slug.localeCompare(b.slug)
  )
}

function cell(value: number | null): string {
  return value === null ? 'no data' : String(value)
}

export function formatReport(rows: GapRow[]): string {
  return [
    'slug\ttier\tmissing\timpressions\tclicks\tposition\tqueries',
    ...rows.map((row) =>
      [
        row.slug,
        row.tier ?? '-',
        row.missing,
        cell(row.impressions),
        cell(row.clicks),
        cell(row.position),
        row.queries.join('; ') || 'no data'
      ].join('\t')
    )
  ].join('\n')
}

export function run(args: string[], deps: Dependencies = {}): string {
  const options = parseOptions(args)
  const sheets = loadSheets(deps.root ?? process.cwd())
  const gsc = options.gscPath ? loadGsc(options.gscPath) : undefined
  const gaps = findSeoGaps(sheets, options, gsc)
  const rows = options.limit ? gaps.slice(0, options.limit) : gaps
  const output = options.json
    ? JSON.stringify(rows, null, 2)
    : formatReport(rows)

  const print = deps.print ?? ((text: string) => console.log(text))
  print(output)
  return output
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  try {
    run(process.argv.slice(2))
  } catch (error) {
    console.error(String(error))
    console.error(USAGE)
    process.exitCode = 1
  }
}
