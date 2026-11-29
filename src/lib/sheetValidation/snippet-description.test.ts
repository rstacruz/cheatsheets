import { getPages } from '../page'
import { getJSONLDsForPage } from '../seo/jsonLd'
import { getDescription, toPlainText } from '../seo/seo'
import { isSheetSlug } from './baseline'

const MAX_LENGTH = 155
const CODE_TOKEN = /`[^`]+`/
const CHEATSHEET = /\bcheatsheets?\b/i
const GENERIC_OPENER =
  /^(?:how\s+to\b|learn\b|this\b|a\s+guide\b|find\s+out\b|discover\b|everything\b|all\s+about\b|the\b|an?\b)/i

/**
 * Checks a snippet's meta description. The description should answer the
 * title's question immediately, not restate it or promise a guide.
 */

export function findDescriptionIssues(description?: string) {
  if (!description) return ['missing description']

  const issues: string[] = []
  if (description.length > MAX_LENGTH)
    issues.push(`${description.length} characters (max ${MAX_LENGTH})`)
  if (!CODE_TOKEN.test(description)) issues.push('no backticked token')
  if (CHEATSHEET.test(description)) issues.push('mentions cheatsheet')
  if (GENERIC_OPENER.test(description)) issues.push('generic opener')
  if (!description.endsWith('.')) issues.push('does not end with a period')
  return issues
}

const GOOD = [
  'Run `psql --version` to print the client version, or `SELECT version();` on the server.',
  'Use `display: grid` with `grid-template-columns` to lay items out in columns.',
  '`git reset --soft HEAD~1` moves the last commit back to the index.'
]

const BAD = [
  ['How to check the PostgreSQL version', 'generic opener'],
  ['Learn how to loop over an array.', 'generic opener'],
  ['A guide to clearing the terminal.', 'generic opener'],
  ['Clears the terminal screen.', 'no backticked token'],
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
  ]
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

test('snippet descriptions reach the meta description and TechArticle', async () => {
  const findings: string[] = []

  for (const page of await snippetPages()) {
    const description = page.frontmatter.description ?? ''
    const plain = toPlainText(description)
    const [article] = getJSONLDsForPage(page)

    if (getDescription(page) !== plain)
      findings.push(`${page.slug}: meta description differs`)
    if (article.description !== plain)
      findings.push(`${page.slug}: TechArticle description differs`)
  }

  expect(findings).toEqual([])
})
