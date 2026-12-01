import {
  createFeed,
  createNewSheetsFeed,
  FEED_LIMIT,
  getFeedItems,
  type FeedKind,
  NEW_SHEETS_META
} from './feeds'
import { mapGlobToPages } from './page'

const LINKS = ['links:', '  - title: Docs', '    url: https://example.com/docs']

const pages = mapGlobToPages({
  alpha: [
    '---',
    'title: Alpha',
    'category: Test',
    'created_at: 2026-11-30',
    'updated: 2026-12-01',
    'intro: Alpha intro',
    ...LINKS,
    '---',
    'a'
  ].join('\n'),
  beta: [
    '---',
    'title: Beta',
    'category: Test',
    'created_at: 2026-11-28',
    'updated: 2026-11-29',
    'intro: Beta intro',
    ...LINKS,
    '---',
    'b'
  ].join('\n'),
  gamma: [
    '---',
    'title: Gamma',
    'category: Test',
    'created_at: 2026-11-25',
    'intro: Gamma intro',
    ...LINKS,
    '---',
    'g'
  ].join('\n'),
  'snippet-x': [
    '---',
    'title: Snippet X',
    'category: Test',
    'created_at: 2026-12-01',
    ...LINKS,
    'layout: snippet',
    '---',
    's'
  ].join('\n'),
  'snippet-y': [
    '---',
    'title: Snippet Y',
    'category: Test',
    'created_at: 2026-11-20',
    ...LINKS,
    'layout: snippet',
    '---',
    's'
  ].join('\n'),
  hidden: [
    '---',
    'title: Hidden',
    'category: Hidden',
    'created_at: 2026-12-02',
    'intro: Hidden intro',
    ...LINKS,
    '---',
    'h'
  ].join('\n'),
  deprecated: [
    '---',
    'title: Deprecated',
    'category: Test',
    'created_at: 2026-12-02',
    'intro: Deprecated intro',
    'deprecated: true',
    ...LINKS,
    '---',
    'd'
  ].join('\n'),
  archived: [
    '---',
    'title: Archived',
    'category: Test',
    'created_at: 2026-12-02',
    'intro: Archived intro',
    'archived: Old and unmaintained.',
    ...LINKS,
    '---',
    'a'
  ].join('\n'),
  'tests/fixture': [
    '---',
    'title: Fixture',
    'category: Test',
    'created_at: 2026-12-02',
    'intro: Fixture intro',
    ...LINKS,
    '---',
    'f'
  ].join('\n')
})

const link = (slug: string) => `https://devhints.io/${slug}`
const links = (kind: FeedKind) =>
  getFeedItems(pages, kind).map((item) => item.link)
const EXCLUDED = ['hidden', 'deprecated', 'archived', 'tests/fixture']

it.each(['new-sheets', 'updated-sheets'] as const)(
  '%s excludes snippets',
  (kind) => {
    expect(links(kind)).toContain(link('alpha'))
    expect(links(kind)).not.toContain(link('snippet-x'))
  }
)

test('new-recipes excludes sheets', () => {
  expect(links('new-recipes')).toEqual([link('snippet-x'), link('snippet-y')])
})

it.each(['new-sheets', 'updated-sheets', 'new-recipes'] as const)(
  '%s excludes hidden, deprecated, archived, and test fixtures',
  (kind) => {
    for (const slug of EXCLUDED) expect(links(kind)).not.toContain(link(slug))
  }
)

test('sorts new sheets by created_at descending', () => {
  const items = getFeedItems(pages, 'new-sheets')
  expect(items.map((item) => item.link)).toEqual([
    link('alpha'),
    link('beta'),
    link('gamma')
  ])
  expect(items[0].pubDate).toEqual(new Date('2026-11-30'))
})

test('sorts updated sheets by updated descending', () => {
  const items = getFeedItems(pages, 'updated-sheets')
  expect(items.map((item) => item.link)).toEqual([link('alpha'), link('beta')])
  expect(items[0].pubDate).toEqual(new Date('2026-12-01'))
})

test('sorts new recipes by created_at descending', () => {
  const items = getFeedItems(pages, 'new-recipes')
  expect(items[0].pubDate).toEqual(new Date('2026-12-01'))
})

test('honors maxCount', () => {
  expect(getFeedItems(pages, 'new-sheets', 2).map((item) => item.link)).toEqual(
    [link('alpha'), link('beta')]
  )
  expect(getFeedItems(pages, 'new-sheets', FEED_LIMIT)).toHaveLength(3)
})

test('createFeed escapes ampersands and omits content', async () => {
  const response = await createFeed(
    [
      {
        title: 'A & B',
        description: 'C & D',
        link: link('alpha'),
        pubDate: new Date('2026-11-30')
      }
    ],
    { title: 'Feed & title', description: 'Feed & description' }
  )
  const body = await response.text()

  expect(body).toContain('<title>Feed &amp; title</title>')
  expect(body).toContain('<title>A &amp; B</title>')
  expect(body).toContain('<description>C &amp; D</description>')
  expect(body).toContain('<language>en</language>')
  expect(body).not.toContain('content:encoded')
})

test('createNewSheetsFeed matches getFeedItems output', async () => {
  const expectedResponse = await createFeed(
    getFeedItems(pages, 'new-sheets'),
    NEW_SHEETS_META
  )
  const actualResponse = await createNewSheetsFeed(pages)
  const [expected, actual] = await Promise.all([
    expectedResponse.text(),
    actualResponse.text()
  ])
  expect(actual).toBe(expected)
})
