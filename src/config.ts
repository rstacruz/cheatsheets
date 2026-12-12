const isProd = Boolean(import.meta.env.PROD)

export const site = {
  url: 'https://devhints.io',
  title: 'Devhints.io cheatsheets',
  name: 'Devhints',
  author: {
    name: 'Rico Sta. Cruz',
    url: 'https://ricostacruz.com'
  }
} as const

export const disqus = {
  enabled: true,
  host: 'devhints.disqus.com'
} as const

export const googleAnalytics = {
  enabled: isProd,
  measurementId: 'G-N7TC6B227L'
} as const

export const fullres = {
  enabled: isProd,
  siteKey: 'devhints'
} as const

export const github = {
  repositoryUrl: 'https://github.com/rstacruz/cheatsheets',
  branch: 'master'
} as const

export const urls = {
  newCheatsheetUrl:
    'https://github.com/rstacruz/cheatsheets/issues/new?template=request-cheatsheet.yml'
} as const

export const carbon = {
  enabled: isProd,
  // src: 'https://cdn.carbonads.com/carbon.js?serve=CE7IK5QM&placement=devhintsio'
  src: 'https://pubsrv.devhints.io/carbon.js?serve=CE7IK5QM&placement=devhintsio',
  // Cover format used on the homepage
  coverSrc:
    'https://pubsrv.devhints.io/carbon.js?serve=CWYIL2JI&placement=devhintsio&format=cover'
} as const

// Nav order, grouped for browsing. Every category except Others holds 3-16
// non-snippet sheets; Others holds at most 12. Enforced by
// src/lib/categories.test.ts. Sheets keep their flat `category:` frontmatter;
// this grouping is presentation only.
export type CategoryGroup = {
  title: string
  categories: string[]
}

export const categoryGroups: CategoryGroup[] = [
  {
    title: 'AI',
    categories: ['Agents', 'Agent skills', 'Agent IDEs', 'Local LLMs']
  },
  {
    title: 'JavaScript ecosystem',
    categories: [
      'JavaScript',
      'JavaScript libraries',
      'JavaScript testing',
      'Node.js',
      'Node.js libraries',
      'Date libraries',
      'Internationalization'
    ]
  },
  {
    title: 'Web frontend',
    categories: ['JavaScript frameworks', 'HTML', 'CSS', 'Browser APIs']
  },
  {
    title: 'Languages',
    categories: ['Python', 'Elixir', 'C-like', 'Shell']
  },
  {
    title: 'Ruby ecosystem',
    categories: ['Ruby', 'Ruby libraries', 'Rails']
  },
  {
    title: 'Infrastructure',
    categories: [
      'Databases',
      'API',
      'Networking',
      'Devops',
      'Containers',
      'Ansible',
      'Linux'
    ]
  },
  {
    title: 'Developer workflow',
    categories: [
      'Git',
      'CLI',
      'Terminal',
      'Vim',
      'Build tools',
      'Package managers'
    ]
  },
  {
    title: 'Productivity',
    categories: ['Markup', 'Media tools', 'Apps', 'Plain-text accounting']
  },
  { title: 'Others', categories: ['Others'] }
]

export const categories: string[] = categoryGroups.flatMap(
  (group) => group.categories
)

export const announcement = {
  id: '2026-10-03',
  title: `From the blog`,
  body: `I've started a new blog with some insights on web development. Have a look! [**ricostacruz.com/posts**](https://ricostacruz.com/posts?utm_source=devhints)`,
  // Display probability; bump `id` when retuning (existing visitors keep their roll).
  chance: 0.05
}
