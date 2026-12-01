import { execFileSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'

const USAGE = 'Usage: sheets:growth [--since YYYY-MM-DD] [--json]'
const KINDS: FileKind[] = ['snippet', 'sheet', 'other']

export type Git = (args: string[], input?: string) => Buffer
export type FileKind = 'snippet' | 'sheet' | 'other'
export type Change = {
  hash: string
  date: string
  path: string
  added: boolean
}
export type Counts = Record<FileKind, number>
export type GrowthDay = {
  date: string
  added: Counts
  removed: Counts
  net: number
}
type Dependencies = { root?: string; git?: Git; print?: (text: string) => void }

function emptyCounts() {
  return { snippet: 0, sheet: 0, other: 0 }
}
function countText(count: number, label: string) {
  return `${count} ${label}${count === 1 ? '' : 's'}`
}

function isIsoDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const parsed = new Date(`${value}T00:00:00Z`)
  return (
    !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === value
  )
}

export function parseOptions(args: string[]) {
  let since: string | undefined
  let json = false

  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index]

    if (arg === '--json') {
      json = true
      continue
    }
    if (arg === '--since') {
      since = args[++index]
      if (!isIsoDate(since)) throw new Error('--since must be YYYY-MM-DD')
      continue
    }
    throw new Error(`unknown option: ${arg}`)
  }

  return { since, json }
}

/** Parses `git log --name-status --diff-filter=AD --no-renames` output */
export function parseLog(output: string) {
  const changes: Change[] = []
  let hash = ''
  let date = ''

  for (const line of output.split('\n')) {
    if (line.startsWith('@@@')) {
      const [commitHash, commitDate] = line.slice(3).split(' ')
      hash = commitHash
      date = commitDate
      continue
    }
    const tab = line.indexOf('\t')
    if (tab === -1 || !hash) continue

    const status = line.slice(0, tab)
    const path = line.slice(tab + 1)
    if (status !== 'A' && status !== 'D') continue
    changes.push({ hash, date, path, added: status === 'A' })
  }

  return changes
}

/** Snippets are root-level pages with `layout: snippet` in their frontmatter */
export function classifyFile(path: string, source: string) {
  if (path.includes('/')) return 'other'
  if (!source.startsWith('---\n')) return 'sheet'
  const end = source.indexOf('\n---', 4)
  if (end === -1) return 'sheet'

  const frontmatter = source.slice(4, end)
  return /(^|\n)\s*layout\s*:\s*['"]?snippet['"]?\s*(\n|$)/.test(frontmatter)
    ? 'snippet'
    : 'sheet'
}

/** Reads `git cat-file --batch` output in the order of the requested specs */
export function readObjects(output: Buffer, specs: string[]) {
  const sources: string[] = []
  let offset = 0

  for (let index = 0; index < specs.length; index += 1) {
    const newline = output.indexOf(0x0a, offset)
    const header = output.subarray(offset, newline).toString('utf8')
    offset = newline + 1

    if (header.endsWith(' missing')) {
      sources.push('')
      continue
    }
    const size = Number(header.split(' ')[2])
    sources.push(output.subarray(offset, offset + size).toString('utf8'))
    offset += size + 1
  }

  return sources
}

export function buildDays(changes: (Change & { kind: FileKind })[]) {
  const days = new Map<string, GrowthDay>()

  for (const change of changes) {
    let day = days.get(change.date)
    if (!day) {
      day = {
        date: change.date,
        added: emptyCounts(),
        removed: emptyCounts(),
        net: 0
      }
      days.set(change.date, day)
    }
    day[change.added ? 'added' : 'removed'][change.kind] += 1
    day.net += change.added ? 1 : -1
  }

  return [...days.values()].sort((a, b) => a.date.localeCompare(b.date))
}

export function formatReport(days: GrowthDay[]) {
  const added = emptyCounts()
  const byYear = new Map<string, { added: Counts; net: number }>()

  for (const day of days) {
    for (const kind of KINDS) added[kind] += day.added[kind]

    const year = day.date.slice(0, 4)
    let row = byYear.get(year)
    if (!row) {
      row = { added: emptyCounts(), net: 0 }
      byYear.set(year, row)
    }
    for (const kind of KINDS) row.added[kind] += day.added[kind]
    row.net += day.net
  }
  const totalAdded = KINDS.reduce((sum, kind) => sum + added[kind], 0)

  const lines = [
    `${totalAdded} markdown files added on ${days.length} days: ` +
      `${countText(added.snippet, 'snippet')}, ` +
      `${countText(added.sheet, 'sheet')}, ` +
      `${countText(added.other, 'other')}; ` +
      `${days.reduce((sum, day) => sum + day.net, 0)} net.`,
    '',
    '## By year',
    '',
    '| Year | +Snippet | +Sheet | +Other | Net |',
    '| --- | ---: | ---: | ---: | ---: |',
    ...[...byYear.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(
        ([year, row]) =>
          `| ${year} | ${row.added.snippet} | ${row.added.sheet} | ` +
          `${row.added.other} | ${row.net} |`
      ),
    '',
    '## By day',
    '',
    '| Date | +Snippet | +Sheet | +Other | -Snippet | -Sheet | -Other | Net |',
    '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
    ...days.map(
      (day) =>
        `| ${day.date} | ${day.added.snippet} | ${day.added.sheet} | ` +
        `${day.added.other} | ${day.removed.snippet} | ${day.removed.sheet} | ` +
        `${day.removed.other} | ${day.net} |`
    )
  ]
  return lines.join('\n')
}

export function run(args: string[], deps: Dependencies = {}) {
  const options = parseOptions(args)
  const root = deps.root ?? process.cwd()
  const git =
    deps.git ??
    ((call: string[], input?: string) =>
      execFileSync('git', call, {
        cwd: root,
        input,
        maxBuffer: 64 * 1024 * 1024
      }))
  const log = git([
    'log',
    '--no-renames',
    '--diff-filter=AD',
    '--format=@@@%H %ad',
    '--date=short',
    '--name-status',
    '--',
    '*.md'
  ]).toString('utf8')
  const changes = parseLog(log)
  const specs = changes.map(
    (change) => `${change.hash}${change.added ? '' : '^'}:${change.path}`
  )
  const sources = specs.length
    ? readObjects(git(['cat-file', '--batch'], `${specs.join('\n')}\n`), specs)
    : []
  const days = buildDays(
    changes.map((change, index) => ({
      ...change,
      kind: classifyFile(change.path, sources[index] ?? '')
    }))
  )
  const since = options.since
  const selected = since ? days.filter((day) => day.date >= since) : days
  const output = options.json
    ? JSON.stringify(selected, null, 2)
    : formatReport(selected)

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
