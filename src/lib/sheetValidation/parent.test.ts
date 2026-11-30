import { SheetFrontmatterSchema } from '~/types/SheetFrontmatter'
import { getPages, type SheetPage } from '../page'
import { isListed, isSnippet, isTestFixture } from '../page/accessors'
import { isSheetSlug } from './baseline'

const REQUIRED = {
  created_at: new Date('2020-01-01'),
  intro: 'Hello',
  links: [{ title: 'Docs', url: 'https://example.com' }]
}

it.each([
  ['/javascript', '/javascript'],
  ['/phoenix-ecto@1.2', '/phoenix-ecto@1.2'],
  ['/nested/page', '/nested/page'],
  [' /javascript ', '/javascript']
])('accepts the parent path %s', (input, expected) => {
  expect(
    SheetFrontmatterSchema.parse({ ...REQUIRED, parent: input }).parent
  ).toBe(expected)
})

it.each([
  'javascript',
  '/',
  '//javascript',
  '/javascript/',
  '/javascript.md',
  '/javascript?x=1',
  '/javascript#x',
  '/javascript/../bash',
  '/JavaScript',
  '/java script',
  'https://devhints.io/javascript'
])('rejects the parent path %s', (input) => {
  expect(() =>
    SheetFrontmatterSchema.parse({ ...REQUIRED, parent: input })
  ).toThrow()
})

function findParentProblems(
  pages: Record<string, SheetPage>,
  page: SheetPage
): string[] {
  const { slug } = page
  const parent = page.frontmatter.parent
  const problems: string[] = []

  if (isSnippet(page) && isSheetSlug(slug) && !parent) {
    problems.push(`${slug}: snippet has no parent`)
  }

  if (!parent) return problems

  const targetSlug = parent?.replace(/^\//, '')
  if (!targetSlug) return problems

  if (targetSlug === slug) {
    problems.push(`${slug}: parent is the page itself`)
  }

  const target = pages[targetSlug]
  if (!target) {
    problems.push(`${slug}: parent ${parent} does not resolve`)
    return problems
  }
  if (!isListed(target)) {
    problems.push(`${slug}: parent ${parent} is unlisted`)
  }
  if (isTestFixture(target)) {
    problems.push(`${slug}: parent ${parent} is a test fixture`)
  }
  if (isSnippet(target)) {
    problems.push(`${slug}: parent ${parent} is a snippet`)
  }

  const seen = new Set([slug])
  let current: SheetPage | undefined = page
  while (current) {
    const nextSlug = current.frontmatter.parent?.replace(/^\//, '')
    if (!nextSlug) break
    if (seen.has(nextSlug)) {
      problems.push(`${slug}: parent chain cycles at ${nextSlug}`)
      break
    }
    seen.add(nextSlug)
    current = pages[nextSlug]
  }

  return problems
}

test('every parent resolves to a listed non-snippet index sheet without cycles', async () => {
  const pages = await getPages()
  const findings = Object.keys(pages)
    .sort()
    .map((slug) => pages[slug])
    .flatMap((page) => findParentProblems(pages, page))
    .sort()

  expect(findings).toEqual([])
})
