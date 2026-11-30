import { expect, test } from '@playwright/test'
import type { JsonLdBreadcrumbList } from '~/types/JsonLdDocument'
import { expectMeta, getLdJsonPayloads } from './e2eUtils'

test('homepage', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle('Devhints — TL;DR for developer documentation')
  const linksToAssert = [
    { name: /^XPath\b/, href: '/xpath' },
    { name: /^React\.js\b/, href: '/react' },
    { name: /^Bash\b/, href: '/bash' }
  ]

  for (const { name, href } of linksToAssert) {
    await expect(page.getByRole('link', { name }).first()).toHaveAttribute(
      'href',
      href
    )
  }

  // Share buttons
  const shareOnFacebook = page.getByLabel('Share on Facebook')
  const facebookHref = await shareOnFacebook.getAttribute('href')
  expect(facebookHref).toEqual(
    'https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fdevhints.io%2F'
  )

  const shareOnX = page.getByLabel('Share on X')
  const xHref = await shareOnX.getAttribute('href')
  expect(xHref).toEqual(
    'https://x.com/intent/post?text=Ridiculous%20collection%20of%20web%20development%20cheatsheets%20https%3A%2F%2Fdevhints.io%2F'
  )
})

test('search', async ({ page }) => {
  test.setTimeout(120_000)

  const input = page.getByPlaceholder('Search...')

  // The search widget attaches asynchronously (after an IntersectionObserver
  // and a dynamic import), and marks the input as a combobox when ready.
  // If the dev server is slow to serve the module, navigate afresh and retry.
  await expect(async () => {
    await page.goto('/')
    await expect(input).toHaveAttribute('role', 'combobox', { timeout: 10_000 })
  }).toPass({ timeout: 90_000 })

  await input.fill('es6')

  // Pick the first
  await page.getByRole('option', { name: 'ES2015+' }).click()

  // Navigate to next page
  await expect(page).toHaveTitle('ES2015+ cheatsheet')
  await expect(
    page.getByRole('heading', { name: 'ES2015+ cheatsheet' })
  ).toBeVisible()
})

test('date pages', async ({ page }) => {
  await page.goto('/strftime')
  await page
    .getByRole('heading', { name: 'strftime format cheatsheet' })
    .focus()
  await page.getByRole('heading', { name: 'Presets' }).focus()

  // This should make the `{% include %}` directive work
  await page.goto('/moment')
  await page.getByRole('heading', { name: 'Moment.js cheatsheet' }).focus()
  await page.getByRole('heading', { name: 'Parsing' }).focus()
  await page
    .getByRole('heading', { name: 'Internationalization', exact: true })
    .focus()
  await page.getByRole('heading', { name: 'Manipulating' }).focus()

  await page.goto('/datetime')
  await page.getByRole('heading', { name: 'strftime format' }).focus()
  await page.getByRole('heading', { name: 'Moment.js format' }).focus()
})

test('/knex', async ({ page }) => {
  await page.goto('/knex')

  // Assert Markdown text
  await expectMeta(page, {
    name: 'description',
    content:
      'Knex builds SQL queries for Node.js with connections, table creation, select, insert, and update. Migrations, seeds, and URL-based connections are covered.'
  })

  // Share buttons
  const shareOnFacebook = page.getByLabel('Share on Facebook')
  const facebookHref = await shareOnFacebook.getAttribute('href')
  expect(facebookHref).toEqual(
    'https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fdevhints.io%2Fknex'
  )

  const shareOnX = page.getByLabel('Share on X')
  const xHref = await shareOnX.getAttribute('href')
  expect(xHref).toEqual(
    'https://x.com/intent/post?text=The%20ultimate%20cheatsheet%20for%20Knex%20https%3A%2F%2Fdevhints.io%2Fknex'
  )
})

test('/sinon', async ({ page }) => {
  await page.goto('/sinon')

  const ldJsonPayloads = await getLdJsonPayloads(page)

  const payload2 = ldJsonPayloads[1] as JsonLdBreadcrumbList
  expect(payload2.itemListElement[0].item).toEqual({
    '@id': 'https://devhints.io',
    name: 'Home'
  })
})

test('/tests/keywords_test', async ({ page }) => {
  await page.goto('/tests/keywords_test')

  await expectMeta(page, {
    name: 'description',
    content:
      'Intro test cheatsheet. Test keyword metadata for variables, functions, interpolation, and shell loops.'
  })
})

test('logo tiles expose sheet titles as accessible names', async ({ page }) => {
  await page.goto('/')
  const featured = page.locator('.FeaturedPages__root')
  await expect(
    featured
      .locator('[data-slug="bash"]')
      .getByRole('img', { name: 'Bash scripting' })
  ).toHaveAccessibleName('Bash scripting')
  await expect(
    featured
      .locator('[data-slug="intl-datetime"]')
      .getByRole('img', { name: 'Intl.DateTimeFormat' })
  ).toHaveAccessibleName('Intl.DateTimeFormat')

  await page.goto('/bash')
  await expect(
    page
      .locator('header[role="banner"]')
      .getByRole('img', { name: 'Bash scripting' })
  ).toHaveAccessibleName('Bash scripting')
})
