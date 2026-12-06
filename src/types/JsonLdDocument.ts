export type JsonLdContactPoint = {
  '@type': 'ContactPoint'
  contactType: string
  email?: string
  url?: string
  availableLanguage?: string[]
}

export type JsonLdPostalAddress = {
  '@type': 'PostalAddress'
  addressLocality?: string
  addressCountry?: string
}

export type JsonLdOrganization = {
  '@context'?: 'https://schema.org'
  '@type': 'Organization'
  '@id': string
  name: string
  url: string
  description?: string
  email?: string
  logo: {
    '@type': 'ImageObject'
    url: string
    width: number
    height: number
  }
  sameAs: string[]
  contactPoint?: JsonLdContactPoint[]
  address?: JsonLdPostalAddress
  knowsAbout?: string[]
  keywords?: string[]
}

export type JsonLdPerson = {
  '@type': 'Person'
  name: string
  url: string
}

export type JsonLdTechArticle = {
  '@context': 'https://schema.org'
  '@type': 'TechArticle'
  mainEntityOfPage: { '@type': 'WebPage'; '@id': string }
  headline: string
  description: string
  image: string[]
  url: string
  datePublished: string
  dateModified: string
  author: JsonLdPerson
  publisher: JsonLdOrganization
  inLanguage: string
  articleSection?: string
  isPartOf: {
    '@type': 'WebSite'
    '@id': string
    name: string
    url: string
  }
}

export type JsonLdWebSite = {
  '@context': 'https://schema.org'
  '@type': 'WebSite'
  '@id': string
  url: string
  name: string
  description?: string
  keywords?: string[]
  inLanguage: string
  publisher: JsonLdOrganization
  potentialAction: {
    '@type': 'SearchAction'
    target: {
      '@type': 'EntryPoint'
      urlTemplate: string
    }
    'query-input': string
  }
}

export type JsonLdListItem = {
  '@type': 'ListItem'
  position: number
  item: {
    '@id': string
    name: string
  }
}

export type JsonLdBreadcrumbList = {
  '@context': 'https://schema.org'
  '@type': 'BreadcrumbList'
  itemListElement: JsonLdListItem[]
}

export type JsonLdDocument =
  | JsonLdTechArticle
  | JsonLdBreadcrumbList
  | JsonLdWebSite
  | JsonLdOrganization
