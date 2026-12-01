import {
  isSheetSlug,
  loadBaseline,
  saveBaseline,
  updatingBaseline
} from './baseline'
import { scanHeadings } from './outline'
import { sheetSources } from './sheets'

type Finding = { line: number; title: string }

const FULL_WIDTH = '<!-- {: .-full-width} -->'

/** A wide card after the first card strands a one-column block mid-section */
function findMisplacedFullWidthCards(source: string) {
  const found: Finding[] = []
  let card = 0

  for (const heading of scanHeadings(source)) {
    if (heading.level === 2) {
      card = 0
    } else if (heading.level === 3) {
      if (heading.classes.includes('-full-width') && card > 0) {
        found.push({ line: heading.line, title: heading.title })
      }
      card++
    }
  }

  return found
}

describe('findMisplacedFullWidthCards()', () => {
  test('allows a full-width card first in its section', () => {
    const source = `## A\n\n### Wide\n${FULL_WIDTH}`
    expect(findMisplacedFullWidthCards(source)).toEqual([])
  })

  test('flags a full-width card after another card', () => {
    const source = `## A\n\n### B\n\n### Wide\n${FULL_WIDTH}`
    expect(findMisplacedFullWidthCards(source)).toEqual([
      { line: 5, title: 'Wide' }
    ])
  })

  test('resets the card index at each H2', () => {
    const source = `## A\n\n### B\n\n## C\n\n### Wide\n${FULL_WIDTH}`
    expect(findMisplacedFullWidthCards(source)).toEqual([])
  })

  test('ignores other attribute classes', () => {
    const source = '## A\n\n### B\n\n### Wide\n<!-- {: .-prime} -->'
    expect(findMisplacedFullWidthCards(source)).toEqual([])
  })

  test('ignores headings inside fenced code', () => {
    const source = '```md\n## A\n### Wide\n' + FULL_WIDTH + '\n```'
    expect(findMisplacedFullWidthCards(source)).toEqual([])
  })

  test('flags each misplaced card', () => {
    const source = `## A\n\n### B\n\n### Wide\n${FULL_WIDTH}\n\n### Other\n${FULL_WIDTH}`
    expect(findMisplacedFullWidthCards(source)).toEqual([
      { line: 5, title: 'Wide' },
      { line: 8, title: 'Other' }
    ])
  })
})

test('cards/full-width-first: full-width cards open their H2', async () => {
  const findings: Array<Finding & { slug: string }> = []
  for (const { slug, source } of await sheetSources()) {
    if (!isSheetSlug(slug)) continue
    for (const finding of findMisplacedFullWidthCards(source)) {
      findings.push({ slug, ...finding })
    }
  }

  const keys = findings.map(({ slug, title }) => `${slug}#${title}`)
  if (updatingBaseline)
    return saveBaseline(
      'cards-full-width-first.json',
      [...new Set(keys)].sort()
    )

  const allowed = new Set(
    loadBaseline<string[]>('cards-full-width-first.json', [])
  )
  expect(
    findings.flatMap(({ slug, line, title }) =>
      allowed.has(`${slug}#${title}`)
        ? []
        : [`${slug}:${line}: "${title}" is not the first card in its H2`]
    )
  ).toEqual([])
})
