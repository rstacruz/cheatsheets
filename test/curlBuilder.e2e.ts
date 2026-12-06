import { expect, test } from '@playwright/test'
import { expectMeta } from './e2eUtils'

test.use({ permissions: ['clipboard-read', 'clipboard-write'] })

test('/curl shows the builder above the reference', async ({ page }) => {
  await page.goto('/curl')
  const builder = page.locator('[data-command-builder]').first()
  await expect(
    builder.getByRole('heading', { name: 'Build or explain a command' })
  ).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Options' })).toBeVisible()
  const cardBox = await builder.boundingBox()
  const optionBox = await page
    .getByRole('heading', { name: 'Options' })
    .boundingBox()
  expect(cardBox?.y ?? 0).toBeLessThan(optionBox?.y ?? 0)
})
test('explains a pasted command and populates the form', async ({ page }) => {
  await page.goto('/curl')
  const builder = page.locator('[data-command-builder]').first()
  await builder
    .locator('[data-paste-command]')
    .fill('curl -sS https://example.com')
  await builder.locator('[data-explain]').click()

  await expect(builder.locator('[data-explain-status]')).toContainText(
    '1 flag, 1 URL recognised'
  )
  await expect(builder.locator('[data-tokens]')).toContainText('-sS')
  await expect(builder.locator('[data-tokens]')).toContainText('URL')
  await expect(builder.locator('[data-field-path="url"]')).toHaveValue(
    'https://example.com'
  )
})

test('presets, fields, copy and hash all update the command', async ({
  page
}) => {
  await page.goto('/curl')
  const builder = page.locator('[data-command-builder]').first()
  await builder.locator('[data-preset="0"]').click()
  await expect(builder.locator('[data-command-code]')).toContainText('--json')

  await builder.getByText('More options').click()
  await builder.locator('[data-field-path="flags.followRedirects"]').check()
  await expect(builder.locator('[data-command-code]')).toContainText('-L')

  await builder.locator('[data-copy]').click()
  await expect(builder.locator('[data-copy-status]')).toHaveText('Copied')

  await expect.poll(() => page.evaluate(() => location.hash)).toContain('#cmd=')
})

test('/curl/<task> is indexable and prefilled', async ({ page }) => {
  const response = await page.goto('/curl/post-json')
  expect(response?.status()).toBe(200)
  await expect(page.locator('h1')).toContainText('curl POST JSON')
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://devhints.io/curl/post-json'
  )
  const builder = page.locator('[data-command-builder]')
  await expect(builder.locator('[data-command-code]')).toContainText('--json')
  await expect(builder.locator('[data-command-code]')).toContainText(
    'https://api.example.com/users'
  )
  await expect(builder.locator('[data-warnings]')).not.toContainText(
    'Unexpected argument'
  )
})

test('/curl/bearer-auth keeps the token expandable', async ({ page }) => {
  await page.goto('/curl/bearer-auth')
  const builder = page.locator('[data-command-builder]')
  await expect(builder.locator('[data-command-code]')).toContainText(
    '"Authorization: Bearer $TOKEN"'
  )
  await expect(builder.locator('[data-command-code]')).toContainText(
    'https://api.example.com/me'
  )
})

test('/curl/explain is noindex, canonical and never cached', async ({
  page
}) => {
  const secret = 'tok123secret'
  const response = await page.goto(
    `/curl/explain?cmd=${encodeURIComponent(`curl -H 'Authorization: Bearer ${secret}' https://example.com`)}`
  )
  expect(response?.status()).toBe(200)
  expect(response?.headers()['cache-control']).toBe('private, no-store')
  await expectMeta(page, { name: 'robots', content: 'noindex, follow' })
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://devhints.io/curl'
  )
  const canonical = await page
    .locator('link[rel="canonical"]')
    .getAttribute('href')
  expect(canonical).not.toContain(secret)
})

test('without JavaScript the reference and default command remain', async ({
  browser
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()
  await page.goto('/curl')
  await expect(page.getByRole('heading', { name: 'Options' })).toBeVisible()
  await expect(
    page.locator('[data-command-builder] [data-command-code]')
  ).toContainText('curl')
  await context.close()
})

test('task and explain pages keep their own URLs', async ({ page }) => {
  await page.goto('/curl/post-json')
  await page.waitForTimeout(500)
  expect(page.url()).toContain('/curl/post-json')
  expect(page.url()).not.toContain('#cmd=')

  await page.goto('/curl/explain?cmd=curl%20https%3A%2F%2Fexample.com')
  await page.waitForTimeout(500)
  expect(page.url()).toContain('/curl/explain?cmd=')
  expect(page.url()).not.toContain('#cmd=')
})

test('editing after Explain keeps unmodelled flags', async ({ page }) => {
  await page.goto('/curl')
  const builder = page.locator('[data-command-builder]').first()
  await builder
    .locator('[data-paste-command]')
    .fill('curl --retry 3 https://example.com')
  await builder.locator('[data-explain]').click()
  await expect(builder.locator('[data-command-code]')).toContainText(
    '--retry 3'
  )

  await builder.locator('[data-field-path="method"]').selectOption('POST')
  await expect(builder.locator('[data-command-code]')).toContainText(
    '--retry 3'
  )
})
