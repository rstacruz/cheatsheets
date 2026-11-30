import { getJSONLDsForPage } from './jsonLd'

it('works', () => {
  const page = {
    slug: 'react',
    frontmatter: {
      title: 'React',
      description: 'A React cheatsheet',
      category: 'JavaScript'
    }
  }

  const output = getJSONLDsForPage(page)
  expect(output).toMatchInlineSnapshot(`
    [
      {
        "@context": "http://schema.org",
        "@type": "NewsArticle",
        "description": "A React cheatsheet",
        "headline": "React cheatsheet",
        "image": [
          "https://devhints.io/og/react.8b429832868f1b76.png",
        ],
        "mainEntityOfPage": {
          "@id": "https://google.com/article",
          "@type": "WebPage",
        },
      },
      {
        "@context": "http://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "item": {
              "@id": "https://devhints.io/#javascript",
              "name": "JavaScript",
            },
            "position": 1,
          },
          {
            "@type": "ListItem",
            "item": {
              "@id": "https://devhints.io/react",
              "name": "React cheatsheet",
            },
            "position": 2,
          },
        ],
      },
    ]
  `)
})

it('uses seo_title for the headline', () => {
  const page = {
    slug: 'react',
    frontmatter: {
      title: 'React',
      seo_title: 'React cheatsheet — hooks',
      category: 'JavaScript'
    }
  }

  const output = getJSONLDsForPage(page)
  expect(output[0]).toMatchObject({ headline: 'React cheatsheet — hooks' })
})
