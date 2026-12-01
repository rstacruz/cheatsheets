import { getSheetTier } from './tiers'

const PAGES = {
  bash: { frontmatter: { tier: 't2' as const } },
  claude: { frontmatter: { tier: 't1' as const } },
  plain: { frontmatter: {} }
}

test('snippets inherit their parent tier', () => {
  expect(
    getSheetTier({ frontmatter: { layout: 'snippet', parent: '/bash' } }, PAGES)
  ).toBe('t2')
  expect(
    getSheetTier(
      { frontmatter: { layout: 'snippet', parent: '/claude' } },
      PAGES
    )
  ).toBe('t1')
})

test('sheets keep their own tier', () => {
  expect(getSheetTier({ frontmatter: { tier: 't3' } }, PAGES)).toBe('t3')
})

test('snippets without a resolvable parent have no tier', () => {
  expect(
    getSheetTier({ frontmatter: { layout: 'snippet' } }, PAGES)
  ).toBeUndefined()
  expect(
    getSheetTier(
      { frontmatter: { layout: 'snippet', parent: '/missing' } },
      PAGES
    )
  ).toBeUndefined()
  expect(
    getSheetTier(
      { frontmatter: { layout: 'snippet', parent: '/plain' } },
      PAGES
    )
  ).toBeUndefined()
})
