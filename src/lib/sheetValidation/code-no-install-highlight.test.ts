import { parseAttributes } from '~/lib/markdown/comments'
import { commentsAfter } from './attributes'
import {
  isSheetSlug,
  loadBaseline,
  saveBaseline,
  updatingBaseline
} from './baseline'
import { scanHeadings } from './outline'
import { sheetSources } from './sheets'
import { findFences } from './utils'

type Finding = { line: number; text: string }

/** `data-highlight` comments inside an H3 card titled `Install` */
export function findInstallHighlights(source: string) {
  const lines = source.split('\n')
  const headings = scanHeadings(source).filter((h) => h.level <= 3)
  const found: Finding[] = []

  for (const fence of findFences(lines)) {
    const card = headings.filter((h) => h.line < fence.closeLine).at(-1)
    if (card?.level !== 3 || card.title.toLowerCase() !== 'install') continue

    for (const comment of commentsAfter(lines, fence.closeLine)) {
      const spec = parseAttributes(comment.attributes)?.['data-highlight']
      if (spec !== undefined) {
        found.push({ line: comment.line, text: `data-highlight="${spec}"` })
      }
    }
  }

  return found
}

describe('code/no-install-highlight: findInstallHighlights()', () => {
  const cases: Array<[string, string | undefined, Finding[]]> = [
    [
      'Install',
      'curl -fsSL',
      [{ line: 9, text: 'data-highlight="curl -fsSL"' }]
    ],
    ['Install dependencies', 'bun install', []],
    ['Setup', 'curl -fsSL', []]
  ]

  it.each(cases)('handles the %s card', (title, spec, expected) => {
    const source = [
      '## Get started',
      '',
      `### ${title}`,
      '',
      '```bash',
      'curl -fsSL https://bun.com/install | bash',
      '```',
      ...(spec === undefined
        ? []
        : ['', `<!-- {: data-highlight="${spec}"} -->`])
    ].join('\n')

    expect(findInstallHighlights(source)).toEqual(expected)
  })

  it('ignores an H2 named Install', () => {
    const source = [
      '## Install',
      '',
      '```bash',
      'curl -fsSL https://bun.com/install | bash',
      '```',
      '',
      '<!-- {: data-highlight="curl -fsSL"} -->'
    ].join('\n')

    expect(findInstallHighlights(source)).toEqual([])
  })
})

test('code/no-install-highlight: Install cards carry no highlights', async () => {
  const findings: Array<{ slug: string } & Finding> = []

  for (const { slug, source } of await sheetSources()) {
    if (!isSheetSlug(slug)) continue
    for (const finding of findInstallHighlights(source)) {
      findings.push({ slug, ...finding })
    }
  }

  const keys = new Set<string>()
  for (const { slug, text } of findings) {
    keys.add(`${slug}#Install#${text}`)
  }
  if (updatingBaseline)
    return saveBaseline('code-no-install-highlight.json', [...keys].sort())

  const allowed = new Set(
    loadBaseline<string[]>('code-no-install-highlight.json', [])
  )
  const unexpected: string[] = []
  for (const { slug, line, text } of findings) {
    if (!allowed.has(`${slug}#Install#${text}`)) {
      unexpected.push(
        `${slug}:${line}: ${text} in an Install card; drop the highlight`
      )
    }
  }
  expect(unexpected).toEqual([])
})
