import { site } from '~/config'
import {
  NEW_RECIPES_META,
  NEW_SHEETS_META,
  UPDATED_SHEETS_META
} from '~/lib/feeds'
import { GET as getAlias } from '../rss/new-sheets.xml'
import { GET as getRecipes } from '../rss/new-recipes.xml'
import { GET as getUpdated } from '../rss/updated-sheets.xml'
import { GET as getPrimary } from '../rss.xml'

const EXCLUDED = ['absinthe', 'react@16', 'firefox', 'tests/basic']

const routes = [
  {
    name: '/rss.xml',
    get: getPrimary,
    title: NEW_SHEETS_META.title,
    includes: ['supabase', 'pnpm'],
    excludes: ['adb-connect-wireless', ...EXCLUDED]
  },
  {
    name: '/rss/new-sheets.xml',
    get: getAlias,
    title: NEW_SHEETS_META.title,
    includes: ['supabase', 'pnpm'],
    excludes: ['adb-connect-wireless', ...EXCLUDED]
  },
  {
    name: '/rss/updated-sheets.xml',
    get: getUpdated,
    title: UPDATED_SHEETS_META.title,
    includes: ['supabase', 'pnpm'],
    excludes: ['adb-connect-wireless', ...EXCLUDED]
  },
  {
    name: '/rss/new-recipes.xml',
    get: getRecipes,
    title: NEW_RECIPES_META.title,
    includes: ['react-router-loader', 'swift-unwrap-optional'],
    excludes: ['supabase', 'pnpm', ...EXCLUDED]
  }
] as const

type Result = { status: number; contentType: string | null; body: string }
const results = new Map<string, Result>()

beforeAll(async () => {
  await Promise.all(
    routes.map(async (route) => {
      const response = await route.get()
      results.set(route.name, {
        status: response.status,
        contentType: response.headers.get('content-type'),
        body: await response.text()
      })
    })
  )
})

it.each(routes)(
  '$name serves XML with the expected items',
  ({ name, title, includes, excludes }) => {
    const result = results.get(name)!
    expect(result.status).toBe(200)
    expect(result.contentType).toContain('xml')
    expect(result.body).toContain(`<title>${title}</title>`)
    for (const slug of includes) {
      expect(result.body).toContain(`<link>${site.url}/${slug}</link>`)
    }
    for (const slug of excludes) {
      expect(result.body).not.toContain(`<link>${site.url}/${slug}</link>`)
    }
  }
)

test('/rss.xml and /rss/new-sheets.xml have the same item links', () => {
  const itemLinks = (name: string) =>
    [...results.get(name)!.body.matchAll(/<item>[\s\S]*?<\/item>/g)].map(
      (match) => match[0].match(/<link>([^<]+)<\/link>/)?.[1]
    )

  const primary = itemLinks('/rss.xml')
  expect(primary.length).toBeGreaterThan(0)
  expect(itemLinks('/rss/new-sheets.xml')).toEqual(primary)
})
