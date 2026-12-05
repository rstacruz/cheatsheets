import { getPages } from '../page'
import { isListed, isSnippet } from '../page/accessors'
import { isSheetSlug } from './baseline'

/** A slash command or a `superpowers:<name>` skill call at the start of a line. */
const INVOCATION =
  /^\s*(?:\/superpowers:([a-z][a-z0-9-]+)|\/([a-z][a-z0-9-]+)|superpowers:([a-z][a-z0-9-]+))(?:\s|$)/

type Finding = { name: string; lines: number[] }

/** Invocation names that appear in more than one fenced block. */
export function findDuplicateInvocations(source: string) {
  const lines = source.split('\n')
  const blocks: Array<Array<{ line: number; text: string }>> = []
  let block: Array<{ line: number; text: string }> = []
  let inFence = false
  let language = ''

  for (const [index, text] of lines.entries()) {
    if (text.startsWith('```')) {
      if (inFence) {
        blocks.push(block)
        block = []
      } else {
        language = text.slice(3).trim()
      }
      inFence = !inFence
      continue
    }
    if (inFence && language !== 'mermaid') {
      block.push({ line: index + 1, text })
    }
  }

  const seen = new Map<string, number[]>()
  for (const current of blocks) {
    for (const { line, text } of current) {
      const match = INVOCATION.exec(text)
      if (!match) continue
      const name = match[1] ?? match[2] ?? match[3]
      seen.set(name, [...(seen.get(name) ?? []), line])
    }
  }

  const found: Finding[] = []
  for (const [name, lines] of seen) {
    if (lines.length > 1) found.push({ name, lines })
  }
  return found
}

describe('findDuplicateInvocations()', () => {
  test('flags the same skill in two code blocks', () => {
    const input = [
      '```text',
      '/superpowers:brainstorming add an RSS feed',
      '```',
      '',
      '```text',
      'superpowers:brainstorming add a sitemap',
      '```'
    ].join('\n')

    expect(findDuplicateInvocations(input)).toEqual([
      { name: 'brainstorming', lines: [2, 6] }
    ])
  })

  test('allows different skills', () => {
    const input = [
      '```text',
      '/to-spec add an RSS feed',
      '/to-tickets #42',
      '```'
    ].join('\n')

    expect(findDuplicateInvocations(input)).toEqual([])
  })

  test('ignores plain text and mermaid labels', () => {
    const input = [
      '```text',
      'review the RSS feed branch',
      '```',
      '',
      '```mermaid',
      'flowchart LR',
      '  /superpowers:brainstorming',
      '```'
    ].join('\n')

    expect(findDuplicateInvocations(input)).toEqual([])
  })
})

test('every skill-pack sheet shows one invocation form per skill', async () => {
  const findings: string[] = []
  for (const page of Object.values(await getPages())) {
    if (
      !isSheetSlug(page.slug) ||
      !isListed(page) ||
      isSnippet(page) ||
      page.frontmatter.category !== 'Agent skills'
    ) {
      continue
    }

    for (const { name, lines } of findDuplicateInvocations(page.markdown)) {
      findings.push(`${page.slug}: ${name} at lines ${lines.join(', ')}`)
    }
  }

  expect(findings).toEqual([])
})
