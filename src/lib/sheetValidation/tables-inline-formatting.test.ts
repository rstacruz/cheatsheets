import type { PhrasingContent, RootContent, Table } from 'mdast'
import remarkGfm from 'remark-gfm'
import remarkParse from 'remark-parse'
import { unified } from 'unified'
import {
  isSheetSlug,
  loadBaseline,
  saveBaseline,
  updatingBaseline
} from './baseline'
import { scanHeadings } from './outline'
import { sheetSources } from './sheets'

/** Inline markup that makes a table scan by its key column */
const FORMATTING = new Set([
  'inlineCode',
  'strong',
  'emphasis',
  'link',
  'delete',
  'image'
])

const processor = unified().use(remarkParse).use(remarkGfm)

type Finding = { line: number; heading: string; label: string }

function nodeText(node: PhrasingContent): string {
  if ('value' in node) return node.value
  return 'children' in node
    ? node.children.map((child) => nodeText(child as PhrasingContent)).join('')
    : ''
}

function hasFormatting(nodes: PhrasingContent[]): boolean {
  return nodes.some((node) => {
    if (FORMATTING.has(node.type)) return true
    return 'children' in node
      ? hasFormatting(node.children as PhrasingContent[])
      : false
  })
}

/** Flags a table whose body cells carry no inline formatting */
export function findPlainTables(source: string) {
  const headings = scanHeadings(source)
  const found: Finding[] = []

  const walk = (nodes: RootContent[]) => {
    for (const node of nodes) {
      if (node.type === 'table') {
        const table = node as Table
        const body = table.children.slice(1)
        const formatted = body.some((row) =>
          row.children.some((cell) =>
            cell.children.some((child) => hasFormatting([child]))
          )
        )
        if (formatted) continue

        const line = table.position?.start.line ?? 0
        const heading =
          [...headings].reverse().find((entry) => entry.line < line)?.title ??
          '(untitled)'
        const label = (table.children[0]?.children ?? [])
          .map((cell) => cell.children.map(nodeText).join(''))
          .join(' / ')
        found.push({ line, heading, label })
      }
      if ('children' in node) walk(node.children as RootContent[])
    }
  }

  walk(processor.parse(source).children as RootContent[])
  return found
}

describe('findPlainTables()', () => {
  const table = (body: string[]) =>
    ['| A | B |', '| --- | --- |', ...body].join('\n')

  test('flags a table with plain cells', () => {
    expect(findPlainTables(table(['| one | two |']))).toEqual([
      { line: 1, heading: '(untitled)', label: 'A / B' }
    ])
  })

  test.each([
    ['bold', '| **one** | two |'],
    ['code', '| `one` | two |'],
    ['emphasis', '| _one_ | two |'],
    ['link', '| [one](https://example.com) | two |'],
    ['strikethrough', '| ~~one~~ | two |']
  ])('allows formatting in a body cell: %s', (_label, row) => {
    expect(findPlainTables(table([row]))).toEqual([])
  })

  test('ignores formatting in the header row', () => {
    const input = ['| **A** | B |', '| --- | --- |', '| one | two |'].join('\n')
    expect(findPlainTables(input)).toEqual([
      { line: 1, heading: '(untitled)', label: 'A / B' }
    ])
  })

  test('allows one formatted row in a longer table', () => {
    const input = table(['| one | two |', '| `three` | four |'])
    expect(findPlainTables(input)).toEqual([])
  })

  test('checks each table separately', () => {
    const input = [
      '### A',
      '',
      table(['| one | two |']),
      '',
      '### B',
      '',
      table(['| three | four |'])
    ].join('\n')
    expect(findPlainTables(input)).toEqual([
      { line: 3, heading: 'A', label: 'A / B' },
      { line: 9, heading: 'B', label: 'A / B' }
    ])
  })

  test('ignores tables inside fenced code', () => {
    expect(
      findPlainTables('```md\n| A | B |\n| --- | --- |\n| 1 | 2 |\n```')
    ).toEqual([])
  })
})

test('every table uses inline formatting in a body cell', async () => {
  const findings: Array<Finding & { slug: string }> = []

  for (const { slug, source } of await sheetSources()) {
    if (!isSheetSlug(slug)) continue
    for (const finding of findPlainTables(source)) {
      findings.push({ slug, ...finding })
    }
  }

  const keys = [
    ...new Set(
      findings.map(({ slug, heading, label }) => `${slug}#${heading}: ${label}`)
    )
  ].sort()
  if (updatingBaseline)
    return saveBaseline('tables-inline-formatting.json', keys)

  const allowed = new Set(
    loadBaseline<string[]>('tables-inline-formatting.json', [])
  )
  expect(
    findings.flatMap(({ slug, line, heading, label }) =>
      allowed.has(`${slug}#${heading}: ${label}`)
        ? []
        : [`${slug}:${line}: "${heading}" table has no inline formatting`]
    )
  ).toEqual([])
})
