import {
  isSheetSlug,
  loadBaseline,
  saveBaseline,
  updatingBaseline
} from './baseline'
import { scanHeadings } from './outline'
import { sheetSources } from './sheets'

const MAX_LENGTH = 33

type Finding = { line: number; title: string }

/** H2/H3 headings over the limit wrap badly in card headers */
export function findLongHeadings(source: string) {
  const found: Finding[] = []

  for (const heading of scanHeadings(source)) {
    if (heading.level !== 2 && heading.level !== 3) continue
    if (heading.title.trim().length > MAX_LENGTH) {
      found.push({ line: heading.line, title: heading.title })
    }
  }

  return found
}

describe('findLongHeadings()', () => {
  test('allows H2 and H3 headings at the limit', () => {
    const input = ['## ' + 'a'.repeat(33), '', '### ' + 'b'.repeat(33)].join(
      '\n'
    )
    expect(findLongHeadings(input)).toEqual([])
  })

  test('flags an H3 over the limit', () => {
    const title = 'a'.repeat(34)
    const input = ['## Short', '', '### ' + title].join('\n')
    expect(findLongHeadings(input)).toEqual([{ line: 3, title }])
  })

  test('flags an H2 over the limit', () => {
    const input = ['## ' + 'a'.repeat(40)].join('\n')
    expect(findLongHeadings(input)).toHaveLength(1)
  })

  test('ignores H4 labels over the limit', () => {
    const input = ['### Short', '', '#### ' + 'a'.repeat(40)].join('\n')
    expect(findLongHeadings(input)).toEqual([])
  })

  test('ignores the H1 title over the limit', () => {
    const input = ['# ' + 'a'.repeat(40), '', '## Short'].join('\n')
    expect(findLongHeadings(input)).toEqual([])
  })
})

test('every H2 and H3 title fits the length limit', async () => {
  const findings: Array<{ slug: string } & Finding> = []

  for (const { slug, source } of await sheetSources()) {
    if (!isSheetSlug(slug)) continue
    for (const finding of findLongHeadings(source)) {
      findings.push({ slug, ...finding })
    }
  }

  const keys = [
    ...new Set(
      findings.map(({ slug, title }) => `${slug}#${title.toLowerCase()}`)
    )
  ].sort()
  if (updatingBaseline) return saveBaseline('headings-max-length.json', keys)

  const allowed = new Set(
    loadBaseline<string[]>('headings-max-length.json', [])
  )
  const unexpected: string[] = []
  for (const { slug, line, title } of findings) {
    if (allowed.has(`${slug}#${title.toLowerCase()}`)) continue
    unexpected.push(
      `${slug}:${line}: heading "${title}" is ${title.trim().length} characters (max ${MAX_LENGTH})`
    )
  }
  expect(unexpected).toEqual([])
})
