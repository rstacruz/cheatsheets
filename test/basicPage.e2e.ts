import { expect, test } from '@playwright/test'
import type {
  JsonLdBreadcrumbList,
  JsonLdTechArticle
} from '~/types/JsonLdDocument'
import { expectMeta, getLdJsonPayloads } from './e2eUtils'

test('/tests/basic', async ({ page }) => {
  await page.goto('/tests/basic')

  await expectMeta(page, {
    name: 'description',
    content:
      'Basic test cheatsheet. Describe a basic test cheatsheet used as a reference for automated tests.'
  })

  const ldJsonPayloads = await getLdJsonPayloads(page)
  expect(ldJsonPayloads.length).toEqual(2)

  const jsonData = ldJsonPayloads[0] as JsonLdTechArticle
  expect(jsonData).toMatchObject({
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://devhints.io/tests/basic'
    },
    headline: 'Basic test cheatsheet',
    url: 'https://devhints.io/tests/basic',
    datePublished: '2024-03-28',
    dateModified: '2024-03-28',
    author: { name: 'Rico Sta. Cruz' },
    publisher: { '@id': 'https://devhints.io/#organization' },
    inLanguage: 'en',
    isPartOf: { '@id': 'https://devhints.io/#website' }
  })

  const jsonData2 = ldJsonPayloads[1] as JsonLdBreadcrumbList
  expect(jsonData2).toMatchObject({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        item: { '@id': 'https://devhints.io', name: 'Home' }
      },
      {
        '@type': 'ListItem',
        position: 2,
        item: {
          '@id': 'https://devhints.io/tests/basic',
          name: 'Basic test cheatsheet'
        }
      }
    ]
  })
})
