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
  page: Pick<SheetPage, 'slug' | 'frontmatter'>
): [JsonLdTechArticle, JsonLdBreadcrumbList] {
  const description = getDescription(page)
  const image = getPageImage(page)
  const url = getPageURL(page)
  const headline = getPageTitle(page)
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

  const breadcrumb: JsonLdBreadcrumbList = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        item: { '@id': site.url, name: 'Home' }
      },
      {
        '@type': 'ListItem',
        position: 2,
        item: { '@id': url, name: headline }
      }
    ]
  }

  return [article, breadcrumb]
}

export function serializeJsonLd(value: JsonLdDocument) {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}
