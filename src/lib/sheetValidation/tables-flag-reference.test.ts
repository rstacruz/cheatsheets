import { loadBaseline, saveBaseline, updatingBaseline } from './baseline'
import { collectSheetFindings } from './sheets'
import { findFences } from './utils'

type Finding = { line: number; text: string }

const FLAG = String.raw`(?:-[A-Za-z0-9]|--[A-Za-z0-9][\w-]*)`

/** A line that is one flag, optionally paired with a short form and a comment */
const FLAG_LINE = new RegExp(
  String.raw`^\s*${FLAG}(?:,\s*${FLAG})?(?:=\S+)?(?:\s+#.*)?\s*$`
)

const MIN_FLAGS = 2
const MIN_SHARE = 0.75

/** Flags fenced blocks that list flags one per line instead of using a table */
export function findFlagReferenceBlocks(source: string) {
  const found: Finding[] = []

  for (const fence of findFences(source.split('\n'))) {
    const nonEmpty = fence.code.filter((line) => line.trim())
    const flags = nonEmpty.filter((line) => FLAG_LINE.test(line))
    if (flags.length < MIN_FLAGS || flags.length / nonEmpty.length < MIN_SHARE)
      continue

    found.push({
      line: fence.closeLine - fence.code.length,
      text: 'flags listed one per line; use a table'
    })
  }

  return found
}

describe('tables/flag-reference: findFlagReferenceBlocks()', () => {
  const body = (lines: string[]) =>
    ['### A', '', '```bash', ...lines, '```'].join('\n')

  test('flags short and long flags with comments', () => {
    const input = body([
      '-z, --compress     # compress file data',
      '-n, --dry-run',
      '    --partial   # allows resuming of aborted syncs'
    ])
    expect(findFlagReferenceBlocks(input)).toEqual([
      { line: 4, text: 'flags listed one per line; use a table' }
    ])
  })

  test('flags long-only options', () => {
    const input = body(['--exclude=PATTERN', '--include=PATTERN'])
    expect(findFlagReferenceBlocks(input)).toEqual([
      { line: 4, text: 'flags listed one per line; use a table' }
    ])
  })

  test('allows command examples', () => {
    const input = body(['rsync -a src/ dest/', 'rsync -a --delete src/ dest/'])
    expect(findFlagReferenceBlocks(input)).toEqual([])
  })

  test('allows a single flag example', () => {
    expect(findFlagReferenceBlocks(body(['--delete']))).toEqual([])
  })

  test('allows flags mixed with commands', () => {
    const input = body([
      'rsync -a src/ dest/',
      'rsync -a --delete src/ dest/',
      '--partial'
    ])
    expect(findFlagReferenceBlocks(input)).toEqual([])
  })

  test('allows flags with pattern values', () => {
    const input = body(["--exclude '.Trashes'", "--exclude '.Spotlight-V100'"])
    expect(findFlagReferenceBlocks(input)).toEqual([])
  })
})

test('tables/flag-reference: flag lists use tables', async () => {
  const findings = await collectSheetFindings(findFlagReferenceBlocks)
  if (updatingBaseline)
    return saveBaseline('tables-flag-reference.json', findings)

  const allowed = new Set(
    loadBaseline<string[]>('tables-flag-reference.json', [])
  )
  expect(findings.filter((finding) => !allowed.has(finding))).toEqual([])
})
