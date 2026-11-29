import { getPages } from '../page'
import { getJSONLDsForPage } from '../seo/jsonLd'
import { getDescription, toPlainText } from '../seo/seo'
import { isSheetSlug } from './baseline'

const MIN_LENGTH = 80
const MAX_LENGTH = 155
const BARE_FRAGMENT =
  /^(?:-{1,2}[a-z][\w-]*|[=!<>~&|+*%]+|\[\[?\s*\]?\]|\d+(?:;\d+)+|[\w.-]+=)$/i
const CHEATSHEET = /\bcheatsheets?\b/i
const CLOSES_SCRIPT = /<\/script/i
const GENERIC_OPENER =
  /^(?:how\s+to\b|learn\b|this\b|a\s+guide\b|find\s+out\b|discover\b|everything\b|all\s+about\b|the\b|an?\b)/i

/**
 * Checks a snippet's meta description. The description should answer the
 * title's question immediately, not restate it or promise a guide.
 */

export function findDescriptionIssues(description?: string) {
  if (!description) return ['missing description']

  const issues: string[] = []
  if (description.length < MIN_LENGTH)
    issues.push(`${description.length} characters (min ${MIN_LENGTH})`)
  if (description.length > MAX_LENGTH)
    issues.push(`${description.length} characters (max ${MAX_LENGTH})`)
  const tokens = [...description.matchAll(/`([^`]+)`/g)].map(
    (match) => match[1]
  )
  if (tokens.some((token) => BARE_FRAGMENT.test(token)))
    issues.push('bare fragment instead of a complete expression')
  if (CHEATSHEET.test(description)) issues.push('mentions cheatsheet')
  if (CLOSES_SCRIPT.test(description))
    issues.push('contains a closing script tag')
  if (GENERIC_OPENER.test(description)) issues.push('generic opener')
  if (!description.endsWith('.')) issues.push('does not end with a period')
  return issues
}

const GOOD = [
  'Run `psql --version` to print the client version, or `SELECT version();` on the server.',
  'Use `display: grid` with `grid-template-columns` to lay items out in columns; `gap` spaces them.',
  '`git reset --soft HEAD~1` moves the last commit back to the index; add `git reset --hard` to discard the changes.',
  'English has no zero plural category; branch on the count instead of calling `select(0)`.'
]

const BAD = [
  ['How to check the PostgreSQL version', 'generic opener'],
  ['Learn how to loop over an array.', 'generic opener'],
  ['A guide to clearing the terminal.', 'generic opener'],
  [
    'Run `clear` to clear the terminal and reset it. A cheatsheet for shells.',
    'mentions cheatsheet'
  ],
  [
    'Run `clear` to clear the terminal without text',
    'does not end with a period'
  ],
  [
    `Run \`${'x'.repeat(MAX_LENGTH)}\` to print the value.`,
    '181 characters (max 155)'
  ],
  [
    'Use `-eq` to compare two integers.',
    'bare fragment instead of a complete expression'
  ],
  [
    'Run `echo "</script>"` to break the page.',
    'contains a closing script tag'
  ],
  ['Run `clear`.', '12 characters (min 80)']
]

it.each(GOOD)('accepts an answer-first description: %s', (description) => {
  expect(findDescriptionIssues(description)).toEqual([])
})

it.each(BAD)('reports %s', (description, issue) => {
  expect(findDescriptionIssues(description)).toContain(issue)
})

test('a missing description is reported', () => {
  expect(findDescriptionIssues(undefined)).toEqual(['missing description'])
})

async function snippetPages() {
  const pages = await getPages()
  return Object.values(pages).filter(
    (page) => isSheetSlug(page.slug) && page.frontmatter.layout === 'snippet'
  )
}

test('every snippet has an answer-first description', async () => {
  const findings: string[] = []

  for (const page of await snippetPages()) {
    for (const issue of findDescriptionIssues(page.frontmatter.description)) {
      findings.push(`${page.slug}: ${issue}`)
    }
  }

  expect(findings).toEqual([])
})

test('snippet descriptions reach the meta description and article schema', async () => {
  const findings: string[] = []

  for (const page of await snippetPages()) {
    const description = page.frontmatter.description ?? ''
    const plain = toPlainText(description)
    const [article] = getJSONLDsForPage(page)

    if (getDescription(page) !== plain)
      findings.push(`${page.slug}: meta description differs`)
    if (!('description' in article) || article.description !== plain)
      findings.push(`${page.slug}: article description differs`)
  }

  expect(findings).toEqual([])
})
