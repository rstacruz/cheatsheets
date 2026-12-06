import type {
  JsonLdBreadcrumbList,
  JsonLdDocument,
  JsonLdOrganization,
  JsonLdTechArticle
} from '~/types/JsonLdDocument'
import { github, site } from '../../config'
import type { SheetPage } from '../page'
import { getDescription, getPageImage, getPageTitle, getPageURL } from './seo'

const websiteId = `${site.url}/#website`
const organizationId = `${site.url}/#organization`

function getOrganization(): JsonLdOrganization {
  return {
    '@type': 'Organization',
    '@id': organizationId,
    name: site.name,
    url: site.url,
    logo: {
      '@type': 'ImageObject',
      url: `${site.url}/assets/favicon.png`,
      width: 256,
      height: 256
    },
    sameAs: [github.repositoryUrl]
  }
}

export function getJSONLDsForPage(
  page: Pick<SheetPage, 'slug' | 'frontmatter'>,
  options: {
    parentPage?: Pick<SheetPage, 'slug' | 'frontmatter'> | null
  } = {}
): [JsonLdTechArticle, JsonLdBreadcrumbList] {
  const description = getDescription(page)
  const image = getPageImage(page)
  const url = getPageURL(page)
  const headline = getPageTitle(page)
  const { parentPage } = options
  const { created_at, updated, last_verified_at, category } = page.frontmatter

  const article: JsonLdTechArticle = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    headline,
    description,
    image: [image],
    url,
    datePublished: created_at.toISOString().slice(0, 10),
    dateModified: (updated ?? last_verified_at ?? created_at)
      .toISOString()
      .slice(0, 10),
    author: {
      '@type': 'Person',
      name: site.author.name,
      url: site.author.url
    },
    publisher: getOrganization(),
    inLanguage: 'en',
    ...(category ? { articleSection: category } : {}),
    isPartOf: {
      '@type': 'WebSite',
      '@id': websiteId,
      name: site.name,
      url: site.url
    }
  }

  const crumbs = [
    { '@id': site.url, name: 'Home' },
    ...(parentPage
      ? [
          {
            '@id': getPageURL(parentPage),
            name: parentPage.frontmatter.title ?? parentPage.slug
          }
        ]
      : []),
    { '@id': url, name: headline }
  ]

  const breadcrumb: JsonLdBreadcrumbList = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item
    }))
  }

  return [article, breadcrumb]
}

export function serializeJsonLd(value: JsonLdDocument) {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}
