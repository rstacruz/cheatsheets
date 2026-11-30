import type { Heading, RootContent } from 'mdast'
import remarkGfm from 'remark-gfm'
import remarkParse from 'remark-parse'
import { unified } from 'unified'
import {
  isSheetSlug,
  loadBaseline,
  saveBaseline,
  updatingBaseline
} from './baseline'
import { sheetSources } from './sheets'

const processor = unified().use(remarkParse).use(remarkGfm)

/** Blocks that make a card a reference, not a wall of prose */
const REFERENCE_BLOCKS = new Set(['list', 'table', 'code', 'blockquote'])

type Finding = { line: number; heading: string }

/** Flags an H3 card whose only blocks are paragraphs */
export function findProseOnlyCards(source: string) {
  const lines = source.split('\n')
  const found: Finding[] = []
  let card: { heading: Heading; hasReference: boolean } | undefined

  const flush = () => {
    const heading = card?.heading
    if (!heading?.position || card?.hasReference) return
    found.push({
      line: heading.position.start.line,
      heading: (lines[heading.position.start.line - 1] ?? '')
        .replace(/^###\s+/, '')
        .trim()
    })
  }

  for (const node of processor.parse(source).children as RootContent[]) {
    if (node.type === 'heading' && node.depth <= 3) {
      flush()
      card =
        node.depth === 3 ? { heading: node, hasReference: false } : undefined
    } else if (card && REFERENCE_BLOCKS.has(node.type)) {
      card.hasReference = true
    }
  }

  flush()
  return found
}

describe('findProseOnlyCards()', () => {
  test('flags a card with one paragraph', () => {
    expect(findProseOnlyCards('### A\n\nJust prose.')).toEqual([
      { line: 1, heading: 'A' }
    ])
  })

  test('flags a card with several paragraphs', () => {
    expect(findProseOnlyCards('### A\n\nOne.\n\nTwo.')).toEqual([
      { line: 1, heading: 'A' }
    ])
  })

  test('flags a card with only a See line', () => {
    expect(findProseOnlyCards('### A\n\nSee: https://example.com')).toEqual([
      { line: 1, heading: 'A' }
    ])
  })

  test.each([
    ['list', '- one\n- two'],
    ['ordered list', '1. one\n2. two'],
    ['table', '| A | B |\n| --- | --- |\n| 1 | 2 |'],
    ['code', '```bash\nls\n```'],
    ['blockquote', '> quoted']
  ])('allows a card with a %s', (_label, block) => {
    expect(findProseOnlyCards(`### A\n\n${block}`)).toEqual([])
  })

  test('allows prose after a list', () => {
    expect(findProseOnlyCards('### A\n\n- one\n\nA note.')).toEqual([])
  })

  test('ignores paragraphs outside cards', () => {
    expect(findProseOnlyCards('## A\n\nJust prose.')).toEqual([])
  })

  test('checks each card separately', () => {
    const input = ['### A', '', 'Text.', '', '### B', '', '- ok'].join('\n')
    expect(findProseOnlyCards(input)).toEqual([{ line: 1, heading: 'A' }])
  })

  test('ignores headings inside fenced code', () => {
    expect(
      findProseOnlyCards('### A\n\n- ok\n\n```md\n### B\n\nText.\n```')
    ).toEqual([])
  })
})

test('every card has a list, table, code block or quote', async () => {
  const findings: Array<Finding & { slug: string }> = []

  for (const { slug, source } of await sheetSources()) {
    if (!isSheetSlug(slug)) continue
    for (const finding of findProseOnlyCards(source)) {
      findings.push({ slug, ...finding })
    }
  }

  const keys = [
    ...new Set(findings.map(({ slug, heading }) => `${slug}#${heading}`))
  ].sort()
  if (updatingBaseline)
    return saveBaseline('cards-needs-non-paragraph.json', keys)

  const allowed = new Set(
    loadBaseline<string[]>('cards-needs-non-paragraph.json', [])
  )
  expect(
    findings.flatMap(({ slug, line, heading }) =>
      allowed.has(`${slug}#${heading}`)
        ? []
        : [`${slug}:${line}: "${heading}" has only paragraphs`]
    )
  ).toEqual([])
})
