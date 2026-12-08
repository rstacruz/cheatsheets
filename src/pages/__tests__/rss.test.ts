import {
  getFeedItems,
  NEW_RECIPES_META,
  NEW_SHEETS_META,
  UPDATED_SHEETS_META
} from '~/lib/feeds'
import { getPages } from '~/lib/page'
import { GET as getAlias } from '../rss/new-sheets.xml'
import { GET as getRecipes } from '../rss/new-recipes.xml'
import { GET as getUpdated } from '../rss/updated-sheets.xml'
import { GET as getPrimary } from '../rss.xml'

const routes = [
  {
    name: '/rss.xml',
    get: getPrimary,
    kind: 'new-sheets',
    title: NEW_SHEETS_META.title
  },
  {
    name: '/rss/new-sheets.xml',
    get: getAlias,
    kind: 'new-sheets',
    title: NEW_SHEETS_META.title
  },
  {
    name: '/rss/updated-sheets.xml',
    get: getUpdated,
    kind: 'updated-sheets',
    title: UPDATED_SHEETS_META.title
  },
  {
    name: '/rss/new-recipes.xml',
    get: getRecipes,
    kind: 'new-recipes',
    title: NEW_RECIPES_META.title
  }
] as const

type Result = {
  status: number
  contentType: string | null
  body: string
  links: string[]
  expected: string[]
}
const results = new Map<string, Result>()

beforeAll(async () => {
  const pages = await getPages()
  await Promise.all(
    routes.map(async (route) => {
      const response = await route.get()
      const body = await response.text()
      results.set(route.name, {
        status: response.status,
        contentType: response.headers.get('content-type'),
        body,
        links: itemLinks(body),
        expected: getFeedItems(pages, route.kind).map((item) => item.link)
      })
    })
  )
})

it.each(routes)('$name serves the $kind feed', ({ name, title }) => {
  const result = results.get(name)!
  expect(result.status).toBe(200)
  expect(result.contentType).toContain('xml')
  expect(result.body).toContain(`<title>${title}</title>`)
  expect(result.links).toEqual(result.expected)
})

function itemLinks(body: string): string[] {
  return [...body.matchAll(/<item>[\s\S]*?<\/item>/g)].map(
    (match) => match[0].match(/<link>([^<]+)<\/link>/)?.[1] ?? ''
  )
}
