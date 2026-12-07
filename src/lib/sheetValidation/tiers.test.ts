import { getPages } from '../page'
import { isListed, isSnippet } from '../page/accessors'

test('every tiered sheet is listed', async () => {
  const pages = Object.values(await getPages())
  // Tier annotations live on root sheets only, not `_docs/` or fixtures
  const tiered = pages.filter(
    (page) => !page.slug.includes('/') && page.frontmatter.tier
  )

  expect(tiered.length).toBeGreaterThan(0)

  for (const page of tiered) {
    expect(
      isListed(page),
      `${page.slug} is tiered but unlisted (hidden or deprecated)`
    ).toBe(true)
  }

  for (const tier of ['t1', 't2', 't3', 't4'] as const) {
    expect(
      tiered.some((page) => page.frontmatter.tier === tier),
      `no sheets in ${tier}`
    ).toBe(true)
  }
})

test('snippets have their parent tier', async () => {
  const pages = await getPages()
  const snippets = Object.values(pages).filter(isSnippet)
  expect(snippets.length).toBeGreaterThan(0)

  for (const page of snippets) {
    const parentSlug = page.frontmatter.parent?.replace(/^\//, '')
    expect(page.tier, page.slug).toBe(pages[parentSlug ?? '']?.frontmatter.tier)
  }
})
