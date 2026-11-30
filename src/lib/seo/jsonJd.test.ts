import { getPages, type SheetPage } from '../page'
import { getJSONLDsForPage, serializeJsonLd } from './jsonLd'
import { getPageURL } from './seo'

const BASE_PAGE = {
  slug: 'react',
  frontmatter: {
    title: 'React',
    description: 'A React cheatsheet',
    category: 'JavaScript frameworks',
    created_at: new Date('2014-03-22T00:00:00.000Z')
  }
} satisfies Pick<SheetPage, 'slug' | 'frontmatter'>

const HOME_CRUMB = {
  '@type': 'ListItem',
  position: 1,
  item: { '@id': 'https://devhints.io', name: 'Home' }
}

const PARENT_PAGE = {
  slug: 'javascript',
  frontmatter: {
    title: 'JavaScript',
    seo_title: 'JavaScript cheatsheet — core language',
    created_at: new Date('2012-10-11T00:00:00.000Z')
  }
} satisfies Pick<SheetPage, 'slug' | 'frontmatter'>

it('emits a complete TechArticle', () => {
  const [article] = getJSONLDsForPage(BASE_PAGE)

  expect(article).toEqual({
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': 'https://devhints.io/react'
    },
    headline: 'React cheatsheet',
    description: 'A React cheatsheet',
    image: ['https://assets.devhints.io/previews/react.jpg'],
    url: 'https://devhints.io/react',
    datePublished: '2014-03-22',
    dateModified: '2014-03-22',
    author: {
      '@type': 'Person',
      name: 'Rico Sta. Cruz',
      url: 'https://ricostacruz.com'
    },
    publisher: {
      '@type': 'Organization',
      '@id': 'https://devhints.io/#organization',
      name: 'Devhints',
      url: 'https://devhints.io',
      logo: {
        '@type': 'ImageObject',
        url: 'https://devhints.io/assets/favicon.png',
        width: 256,
        height: 256
      },
      sameAs: ['https://github.com/rstacruz/cheatsheets']
    },
    inLanguage: 'en',
    articleSection: 'JavaScript frameworks',
    isPartOf: {
      '@type': 'WebSite',
      '@id': 'https://devhints.io/#website',
      name: 'Devhints',
      url: 'https://devhints.io'
    }
  })
  expect(JSON.stringify(getJSONLDsForPage(BASE_PAGE))).not.toContain(
    'google.com'
  )
})

it('breadcrumbs go from Home to the sheet', () => {
  const [, breadcrumb] = getJSONLDsForPage(BASE_PAGE)

  expect(breadcrumb).toEqual({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      HOME_CRUMB,
      {
        '@type': 'ListItem',
        position: 2,
        item: { '@id': 'https://devhints.io/react', name: 'React cheatsheet' }
      }
    ]
  })
})

it('breadcrumbs go from Home to the parent to the sheet', () => {
  const [, breadcrumb] = getJSONLDsForPage(
    {
      ...BASE_PAGE,
      frontmatter: { ...BASE_PAGE.frontmatter, parent: '/javascript' }
    },
    { parentPage: PARENT_PAGE }
  )

  expect(breadcrumb.itemListElement).toEqual([
    HOME_CRUMB,
    {
      '@type': 'ListItem',
      position: 2,
      item: { '@id': 'https://devhints.io/javascript', name: 'JavaScript' }
    },
    {
      '@type': 'ListItem',
      position: 3,
      item: { '@id': 'https://devhints.io/react', name: 'React cheatsheet' }
    }
  ])
})

it('falls back to the parent slug when it has no title', () => {
  const [, breadcrumb] = getJSONLDsForPage(BASE_PAGE, {
    parentPage: {
      ...PARENT_PAGE,
      frontmatter: {
        ...PARENT_PAGE.frontmatter,
        title: undefined,
        seo_title: undefined
      }
    }
  })

  expect(breadcrumb.itemListElement[1].item).toEqual({
    '@id': 'https://devhints.io/javascript',
    name: 'javascript'
  })
})

it.each<[string, Partial<SheetPage['frontmatter']>, string]>([
  [
    'updated',
    {
      updated: new Date('2026-11-24T00:00:00.000Z'),
      last_verified_at: new Date('2026-11-28T00:00:00.000Z')
    },
    '2026-11-24'
  ],
  [
    'last_verified_at',
    { last_verified_at: new Date('2026-11-28T00:00:00.000Z') },
    '2026-11-28'
  ],
  ['created_at', {}, '2014-03-22']
])('dateModified falls back to %s', (_source, dates, expected) => {
  const [article] = getJSONLDsForPage({
    ...BASE_PAGE,
    frontmatter: { ...BASE_PAGE.frontmatter, ...dates }
  })

  expect(article.dateModified).toBe(expected)
})

it('escapes < so a value cannot close the script tag', () => {
  const [article] = getJSONLDsForPage({
    ...BASE_PAGE,
    frontmatter: {
      ...BASE_PAGE.frontmatter,
      seo_title: '</script><script>alert(1)</script>'
    }
  })
  const serialized = serializeJsonLd(article)

  expect(serialized).toContain(
    '"headline":"\\u003c/script>\\u003cscript>alert(1)\\u003c/script>"'
  )
  expect(serialized).not.toContain('</script>')
  expect(JSON.parse(serialized)).toEqual(article)
})

it('every published page has a valid article graph', async () => {
  const problems: string[] = []

  for (const page of Object.values(await getPages())) {
    const [article, breadcrumb] = getJSONLDsForPage(page)
    const { created_at, updated, last_verified_at } = page.frontmatter
    const url = getPageURL(page)
    const issue: string[] = []

    if (article['@type'] !== 'TechArticle') issue.push('type')
    if (article.mainEntityOfPage['@id'] !== url || article.url !== url) {
      issue.push('url')
    }
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(article.datePublished) ||
      article.datePublished !== created_at.toISOString().slice(0, 10)
    ) {
      issue.push('datePublished')
    }
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(article.dateModified) ||
      article.dateModified !==
        (updated ?? last_verified_at ?? created_at).toISOString().slice(0, 10)
    ) {
      issue.push('dateModified')
    }
    if (
      article.author.name !== 'Rico Sta. Cruz' ||
      article.author.url !== 'https://ricostacruz.com'
    ) {
      issue.push('author')
    }
    if (
      article.publisher.logo.url !== 'https://devhints.io/assets/favicon.png' ||
      article.publisher.logo.width !== 256 ||
      article.publisher.logo.height !== 256
    ) {
      issue.push('publisher logo')
    }
    if (
      JSON.stringify(breadcrumb.itemListElement[0]) !==
      JSON.stringify(HOME_CRUMB)
    ) {
      issue.push('Home crumb')
    }
    if (issue.length) problems.push(`${page.slug}: ${issue.join(', ')}`)
  }

  expect(problems).toEqual([])
})

it('uses seo_title for the headline', () => {
  const [article] = getJSONLDsForPage({
    ...BASE_PAGE,
    frontmatter: {
      ...BASE_PAGE.frontmatter,
      seo_title: 'React cheatsheet — hooks'
    }
  })

  expect(article.headline).toBe('React cheatsheet — hooks')
})
