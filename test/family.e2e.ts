import { expect, test, type Page } from '@playwright/test'
import type { JsonLdBreadcrumbList } from '~/types/JsonLdDocument'
import { getLdJsonPayloads } from './e2eUtils'

test('/js-string shows the trail, family footer, and three crumbs', async ({
  page
}) => {
  await page.goto('/js-string')

  const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' })
  await expect(breadcrumb).toBeVisible()
  await expect(breadcrumb.getByRole('link', { name: 'Home' })).toHaveAttribute(
    'href',
    '/'
  )
  await expect(
    breadcrumb.getByRole('link', { name: 'JavaScript', exact: true })
  ).toHaveAttribute('href', '/javascript')

  await expect(
    page.locator('#related').getByRole('heading', { name: 'In this family' })
  ).toBeVisible()

  const crumbs = await getBreadcrumb(page)
  expect(crumbs.itemListElement.map((item) => item.item)).toEqual([
    { '@id': 'https://devhints.io', name: 'Home' },
    { '@id': 'https://devhints.io/javascript', name: 'JavaScript' },
    {
      '@id': 'https://devhints.io/js-string',
      name: 'JavaScript Strings cheatsheet'
    }
  ])
})

test('/javascript lists its family and emits two crumbs', async ({ page }) => {
  await page.goto('/javascript')

  const related = page.locator('#related')
  await expect(
    related.getByRole('heading', { name: 'In this family' })
  ).toBeVisible()
  await expect(
    related.getByRole('link', { name: 'JavaScript Strings' })
  ).toHaveAttribute('href', '/js-string')
  await expect(
    page.getByRole('navigation', { name: 'Breadcrumb' })
  ).toHaveCount(0)

  const crumbs = await getBreadcrumb(page)
  expect(crumbs.itemListElement.map((item) => item.item)).toEqual([
    { '@id': 'https://devhints.io', name: 'Home' },
    { '@id': 'https://devhints.io/javascript', name: 'JavaScript cheatsheet' }
  ])
})

test('/react keeps the category footer and has no trail', async ({ page }) => {
  await page.goto('/react')

  await expect(
    page
      .locator('#related')
      .getByRole('heading', { name: 'Other JavaScript frameworks cheatsheets' })
  ).toBeVisible()
  await expect(
    page.getByRole('navigation', { name: 'Breadcrumb' })
  ).toHaveCount(0)

  const crumbs = await getBreadcrumb(page)
  expect(crumbs.itemListElement.map((item) => item.item)).toEqual([
    { '@id': 'https://devhints.io', name: 'Home' },
    { '@id': 'https://devhints.io/react', name: 'React.js cheatsheet' }
  ])
})

test('/ansi-256-colors points at its snippet parent', async ({ page }) => {
  await page.goto('/ansi-256-colors')

  const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' })
  await expect(
    breadcrumb.getByRole('link', { name: 'Ansi codes' })
  ).toHaveAttribute('href', '/ansi')
  await expect(
    page.locator('#related').getByRole('heading', { name: 'In this family' })
  ).toBeVisible()
})

async function getBreadcrumb(page: Page) {
  const payloads = await getLdJsonPayloads(page)
  return payloads[1] as JsonLdBreadcrumbList
}
