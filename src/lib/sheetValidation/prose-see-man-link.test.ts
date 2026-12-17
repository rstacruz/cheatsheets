import { isSheetSlug } from './baseline'
import { scanFences } from './utils'
import { sheetSources } from './sheets'

type Finding = { line: number; text: string }

/** `See:` lines that name a man page as a bare `man <page>` command */
function findBareManRefs(source: string) {
  const lines = source.split('\n')
  const { fenced } = scanFences(lines)
  const found: Finding[] = []

  lines.forEach((text, index) => {
    if (fenced[index] || !text.startsWith('See:')) return
    for (const match of text.matchAll(/`man\s+([\w.-]+)`/g)) {
      found.push({
        line: index + 1,
        text: `bare man reference in See line: man ${match[1]} (link the man page)`
      })
    }
  })

  return found
}

describe('prose/see-man-link: findBareManRefs()', () => {
  it('flags a bare man reference in a See line', () => {
    expect(findBareManRefs('See: `man lsof`')).toEqual([
      {
        line: 1,
        text: 'bare man reference in See line: man lsof (link the man page)'
      }
    ])
  })

  it('flags each reference on a shared line', () => {
    expect(findBareManRefs('See: `man lsof`, `man nc`')).toHaveLength(2)
  })

  it('allows a linked man page', () => {
    expect(
      findBareManRefs(
        'See: [lsof(8)](https://man7.org/linux/man-pages/man8/lsof.8.html)'
      )
    ).toEqual([])
  })

  it('ignores man references outside See lines', () => {
    expect(findBareManRefs('Run `man lsof` first.')).toEqual([])
  })

  it('ignores other code in See lines', () => {
    expect(findBareManRefs('See: `:help motion.txt`')).toEqual([])
  })

  it('ignores examples inside fenced blocks', () => {
    const input = ['```md', 'See: `man lsof`', '```'].join('\n')
    expect(findBareManRefs(input)).toEqual([])
  })
})

test('prose/see-man-link: See lines link man pages', async () => {
  const findings: string[] = []

  for (const { slug, source } of await sheetSources()) {
    if (!isSheetSlug(slug)) continue
    for (const { line, text } of findBareManRefs(source)) {
      findings.push(`${slug}:${line}: ${text}`)
    }
  }

  expect(findings).toEqual([])
})
