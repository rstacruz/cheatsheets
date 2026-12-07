import { expect, test, type Locator } from '@playwright/test'

test('/latest shows new sheets, updated sheets, and recipes', async ({
  page
}) => {
  await page.goto('/latest')

  await expect(
    page.getByRole('heading', { level: 1, name: 'Latest' })
  ).toBeVisible()
  await expect(
    page.getByRole('heading', { name: 'Recently added' })
  ).toBeVisible()
  await expect(
    page.getByRole('heading', { name: 'Recently updated' })
  ).toBeVisible()
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://devhints.io/latest'
  )

  const featured = page.locator('.FeaturedPages__root')
  await expect(featured.locator('.PageListItem__link')).toHaveCount(2)
  await expect(featured.locator('.HomePage__carbonCover')).toHaveCount(1)
  const featuredOrder = await featured
    .locator(':scope > *')
    .evaluateAll((els) => els.map((el) => el.className))
  expect(featuredOrder.at(-1)).toContain('HomePage__carbonCover')

  const newList = page.locator('#new-pages')
  const updatedList = page.locator('#updated-pages')
  const recipes = page.locator('#new-recipes')
  await expect(page.locator('#new-pages > h2')).toHaveClass(
    /SectionHeading__root/
  )
  await expect(page.getByRole('heading', { name: 'New recipes' })).toBeVisible()
  await expect(recipes.getByRole('link', { name: 'See all' })).toHaveAttribute(
    'href',
    '/snippets'
  )

  const hrefs = (locator: Locator) =>
    locator.evaluateAll((els) => els.map((el) => el.getAttribute('href')))
  const featuredHrefs = await hrefs(featured.locator('.PageListItem__link'))
  const newHrefs = await hrefs(newList.locator('.PageListItem__link'))
  const recipeHrefs = await hrefs(recipes.locator('.SnippetLink__link'))

  expect(recipeHrefs.length).toBeGreaterThan(0)
  expect(featuredHrefs).toEqual(newHrefs.slice(0, 2))
  for (const href of recipeHrefs) expect(newHrefs).not.toContain(href)
  await expect(newList.locator('.PageListItem__meta').first()).toHaveText(
    /ago|today/
  )
  await expect(newList.locator('.PageListItem__meta').first()).toHaveClass(
    /font-mono/
  )
  await expect(updatedList.locator('.PageListItem__meta').first()).toHaveText(
    /ago|today/
  )
  await expect(newList.locator('.PageListItem__link')).toHaveCount(30)
})

test('homepage links to /latest', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('link', { name: 'See latest' })).toHaveAttribute(
    'href',
    '/latest'
  )
  const recipes = page.locator('h2').filter({ hasText: 'Recipes' })

  await expect(recipes.getByRole('link', { name: 'See all' })).toHaveAttribute(
    'href',
    '/snippets'
  )

  const homeFeatured = page.locator('.FeaturedPages__root').first()
  const homeOrder = await homeFeatured
    .locator(':scope > *')
    .evaluateAll((els) => els.map((el) => el.className))
  expect(homeOrder[2]).toContain('HomePage__carbonCover')
})
