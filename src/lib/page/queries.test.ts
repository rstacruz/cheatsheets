import { mapGlobToPages } from '../page'
import {
  getArchivedPages,
  getFamilyMembers,
  getFamilyPages,
  getFeaturedPages,
  getCheatsheetCount,
  getListedSheetCount,
  getNewRecipes,
  getNewPages,
  getPagesByCategory,
  getParentPage,
  getRecentPages,
  getRelatedPages,
  getSnippetPages,
  getSnippetsByCategory,
  getTopPages,
  getUpdatedPages
} from './queries'

const LINKS = ['links:', '  - title: Docs', '    url: https://example.com/docs']
const REQUIRED = ['intro: Hello', ...LINKS]

const pages = mapGlobToPages({
  alpha: [
    '---',
    'category: Test',
    'created_at: 2020-01-01',
    ...REQUIRED,
    'weight: -1',
    '---',
    'a'
  ].join('\n'),
  beta: [
    '---',
    'category: Test',
    'created_at: 2020-01-01',
    ...REQUIRED,
    'weight: -2',
    'deprecated: true',
    '---',
    'b'
  ].join('\n'),
  gamma: [
    '---',
    'category: Test',
    'created_at: 2020-01-01',
    ...REQUIRED,
    'weight: 0',
    'deprecated_by: /alpha',
    '---',
    'c'
  ].join('\n'),
  delta: [
    '---',
    'category: Test',
    'created_at: 2020-01-01',
    ...REQUIRED,
    'weight: 1',
    '---',
    'd'
  ].join('\n'),
  epsilon: [
    '---',
    'category: Test',
    'created_at: 2020-01-01',
    ...REQUIRED,
    'weight: 2',
    'archived: Old and unmaintained.',
    '---',
    'e'
  ].join('\n'),
  snippet: [
    '---',
    'title: Snippet',
    'category: Test',
    'created_at: 2020-01-01',
    ...LINKS,
    'layout: snippet',
    'updated: 2024-01-01',
    '---',
    's'
  ].join('\n'),
  tiered: [
    '---',
    'category: Test',
    'created_at: 2020-01-01',
    ...REQUIRED,
    'tier: t2',
    'last_verified_with: "Tool 1.0."',
    'fragments: [a, b, c, d, e, f, g, h, i, j, k, l]',
    'updated: 2024-06-01',
    'last_verified_at: 2024-06-01',
    '---',
    't'
  ].join('\n'),
  untiered: [
    '---',
    'category: Test',
    'created_at: 2020-01-01',
    ...REQUIRED,
    'updated: 2024-06-02',
    '---',
    'u'
  ].join('\n'),
  tieredT3: [
    '---',
    'category: Test',
    'created_at: 2020-01-01',
    ...REQUIRED,
    'tier: t3',
    'last_verified_with: "Tool 1.0."',
    'updated: 2024-06-03',
    'last_verified_at: 2024-06-03',
    '---',
    't3'
  ].join('\n'),
  tieredT4: [
    '---',
    'category: Test',
    'created_at: 2020-01-01',
    ...REQUIRED,
    'tier: t4',
    'last_verified_with: "Tool 1.0."',
    'updated: 2024-06-04',
    '---',
    't4'
  ].join('\n')
})

test('related pages skip deprecated sheets', () => {
  const slugs = getRelatedPages(pages, pages.alpha).map((page) => page.slug)

  expect(slugs).toContain('delta')
  expect(slugs).not.toContain('beta')
  expect(slugs).not.toContain('gamma')
})

test('top pages skip deprecated sheets', () => {
  const slugs = getTopPages(pages, pages.alpha).map((page) => page.slug)

  expect(slugs).toContain('delta')
  expect(slugs).not.toContain('beta')
  expect(slugs).not.toContain('gamma')
})

test('category listings skip deprecated sheets', () => {
  const slugs = getPagesByCategory(pages)['Others'].pages.map(
    (page) => page.slug
  )

  expect(slugs).toContain('alpha')
  expect(slugs).not.toContain('beta')
  expect(slugs).not.toContain('gamma')
})

test('homepage listings exclude snippets when asked', () => {
  const categorySlugs = getPagesByCategory(pages, {
    excludeSnippets: true
  })['Others'].pages.map((page) => page.slug)

  expect(categorySlugs).not.toContain('snippet')
  expect(
    getRecentPages(pages, { excludeSnippets: true }).map((page) => page.slug)
  ).not.toContain('snippet')
})

test('featured pages follow the curated order and skip snippets', () => {
  expect(
    getFeaturedPages(pages, { slugs: ['delta', 'snippet', 'alpha'] }).map(
      (page) => page.slug
    )
  ).toEqual(['delta', 'alpha'])
})

test('unknown featured slugs fail', () => {
  expect(() => getFeaturedPages(pages, { slugs: ['missing'] })).toThrow(
    'Unknown featured slug: missing'
  )
})

test('snippet pages are collected separately', () => {
  expect(getSnippetPages(pages).map((page) => page.slug)).toEqual(['snippet'])
})

test('snippets are grouped by category in nav order', () => {
  const snippetPages = mapGlobToPages({
    zeta: [
      '---',
      'title: Zeta',
      'category: Git',
      'created_at: 2020-01-01',
      ...LINKS,
      'layout: snippet',
      '---',
      'z'
    ].join('\n'),
    alpha: [
      '---',
      'title: Alpha',
      'category: CLI',
      'created_at: 2020-01-01',
      ...LINKS,
      'layout: snippet',
      '---',
      'a'
    ].join('\n'),
    beta: [
      '---',
      'title: Beta',
      'category: Git',
      'created_at: 2020-01-01',
      ...LINKS,
      'layout: snippet',
      '---',
      'b'
    ].join('\n'),
    article: [
      '---',
      'title: Article',
      'category: CLI',
      'created_at: 2020-01-01',
      ...REQUIRED,
      '---',
      'x'
    ].join('\n')
  })

  const grouped = getSnippetsByCategory(snippetPages)

  expect(grouped.map((category) => category.title)).toEqual(['CLI', 'Git'])
  expect(grouped[0].pages.map((page) => page.slug)).toEqual(['alpha'])
  expect(grouped[1].pages.map((page) => page.slug)).toEqual(['beta', 'zeta'])
})

test('recent pages only include t1, t2, and t3 sheets', () => {
  const slugs = getRecentPages(pages, { excludeSnippets: true }).map(
    (page) => page.slug
  )

  expect(slugs).toEqual(['tieredT3', 'tiered'])
  expect(slugs).not.toContain('tieredT4')
})

test('archived sheets are unlisted', () => {
  expect(
    getRelatedPages(pages, pages.alpha).map((page) => page.slug)
  ).not.toContain('epsilon')
  expect(
    getTopPages(pages, pages.alpha).map((page) => page.slug)
  ).not.toContain('epsilon')
  expect(
    getPagesByCategory(pages)['Others'].pages.map((page) => page.slug)
  ).not.toContain('epsilon')
})

const archivePages = mapGlobToPages({
  absinthe: [
    '---',
    'title: absinthe',
    'category: Hidden',
    'created_at: 2020-01-01',
    ...REQUIRED,
    '---',
    'a'
  ].join('\n'),
  Zeta: [
    '---',
    'title: Zeta',
    'category: Hidden',
    'created_at: 2020-01-01',
    ...REQUIRED,
    '---',
    'z'
  ].join('\n'),
  'tests/basic': [
    '---',
    'title: Basic',
    'category: Hidden',
    'created_at: 2020-01-01',
    ...REQUIRED,
    '---',
    'b'
  ].join('\n'),
  legacy: [
    '---',
    'title: Legacy',
    'category: JavaScript',
    'created_at: 2020-01-01',
    ...REQUIRED,
    'deprecated: true',
    '---',
    'l'
  ].join('\n'),
  old: [
    '---',
    'title: Old',
    'category: JavaScript',
    'created_at: 2020-01-01',
    ...REQUIRED,
    'archived: No longer maintained.',
    '---',
    'o'
  ].join('\n'),
  react: [
    '---',
    'title: React',
    'category: JavaScript',
    'created_at: 2020-01-01',
    ...REQUIRED,
    '---',
    'r'
  ].join('\n')
})

test('archive pages are hidden, deprecated, or archived sheets sorted by title, case-insensitively', () => {
  const slugs = getArchivedPages(archivePages).map((page) => page.slug)

  // Case-sensitive sort puts uppercase first; then lowercase.
  expect(slugs).toEqual(['absinthe', 'legacy', 'old', 'Zeta'])
})

test('archive pages skip listed sheets and test fixtures', () => {
  const slugs = getArchivedPages(archivePages).map((page) => page.slug)

  expect(slugs).not.toContain('react')
  expect(slugs).not.toContain('tests/basic')
})

test('listed count excludes hidden, deprecated, and archived sheets', () => {
  expect(getListedSheetCount(pages)).toBe(7)
  expect(getListedSheetCount(archivePages)).toBe(1)
})

test('cheatsheet count also excludes snippets', () => {
  expect(getCheatsheetCount(pages)).toBe(6)
  expect(getCheatsheetCount(archivePages)).toBe(1)
})

const latestPages = mapGlobToPages({
  aardvark: [
    '---',
    'category: Test',
    'created_at: 2026-11-28',
    ...REQUIRED,
    '---',
    'a'
  ].join('\n'),
  ant: [
    '---',
    'category: Test',
    'created_at: 2026-11-28',
    ...REQUIRED,
    '---',
    'a'
  ].join('\n'),
  alpha: [
    '---',
    'category: Test',
    'created_at: 2026-11-20',
    'updated: 2026-11-28',
    ...REQUIRED,
    '---',
    'a'
  ].join('\n'),
  'snippet-x': [
    '---',
    'title: Snippet X',
    'category: Test',
    'created_at: 2026-11-27',
    'updated: 2026-11-28',
    ...LINKS,
    'layout: snippet',
    '---',
    's'
  ].join('\n'),
  zeta: [
    '---',
    'category: Test',
    'created_at: 2020-01-01',
    ...REQUIRED,
    'updated: 2026-11-28',
    '---',
    'z'
  ].join('\n'),
  beta: [
    '---',
    'category: Test',
    'created_at: 2026-11-29',
    ...REQUIRED,
    'deprecated: true',
    '---',
    'b'
  ].join('\n'),
  superseded: [
    '---',
    'category: Test',
    'created_at: 2026-11-29',
    'deprecated_by: /alpha',
    ...REQUIRED,
    '---',
    's'
  ].join('\n'),
  oldie: [
    '---',
    'category: Test',
    'created_at: 2026-11-29',
    'archived: Old and unmaintained.',
    '---',
    'o'
  ].join('\n'),
  'hidden-x': [
    '---',
    'category: Hidden',
    'created_at: 2026-11-30',
    ...REQUIRED,
    '---',
    'h'
  ].join('\n'),
  'tests/fixture': [
    '---',
    'category: Test',
    'created_at: 2026-12-01',
    ...REQUIRED,
    '---',
    'f'
  ].join('\n')
})

test('new pages sort by creation date with a slug tie-break', () => {
  expect(getNewPages(latestPages).map((page) => page.slug)).toEqual([
    'aardvark',
    'ant',
    'alpha',
    'zeta'
  ])
  expect(
    getNewPages(latestPages, { maxCount: 2 }).map((page) => page.slug)
  ).toEqual(['aardvark', 'ant'])
})

test('new pages skip unlisted sheets and test fixtures', () => {
  const slugs = getNewPages(latestPages).map((page) => page.slug)

  expect(slugs).not.toContain('beta')
  expect(slugs).not.toContain('superseded')
  expect(slugs).not.toContain('oldie')
  expect(slugs).not.toContain('hidden-x')
  expect(slugs).not.toContain('tests/fixture')
  expect(slugs).not.toContain('snippet-x')
})

test('updated pages require an update date', () => {
  expect(getUpdatedPages(latestPages).map((page) => page.slug)).toEqual([
    'alpha',
    'zeta'
  ])
})

test('new recipes are collected separately', () => {
  expect(getNewRecipes(latestPages).map((page) => page.slug)).toEqual([
    'snippet-x'
  ])
})

const familyPages = mapGlobToPages({
  javascript: [
    '---',
    'title: JavaScript',
    'category: JavaScript',
    'created_at: 2020-01-01',
    ...REQUIRED,
    '---',
    'j'
  ].join('\n'),
  'js-array': [
    '---',
    'title: JavaScript Arrays',
    'category: JavaScript',
    'created_at: 2020-01-01',
    ...REQUIRED,
    'parent: /javascript',
    'weight: 2',
    '---',
    'a'
  ].join('\n'),
  'js-string': [
    '---',
    'title: JavaScript Strings',
    'category: JavaScript',
    'created_at: 2020-01-01',
    ...REQUIRED,
    'parent: /javascript',
    'weight: 1',
    '---',
    's'
  ].join('\n'),
  'js-array-unique': [
    '---',
    'title: Array.unique',
    'category: JavaScript',
    'created_at: 2020-01-01',
    ...LINKS,
    'layout: snippet',
    'parent: /js-array',
    '---',
    'u'
  ].join('\n'),
  'hidden-member': [
    '---',
    'title: Hidden member',
    'category: Hidden',
    'created_at: 2020-01-01',
    ...REQUIRED,
    'parent: /javascript',
    '---',
    'h'
  ].join('\n'),
  'tests/member': [
    '---',
    'title: Test member',
    'category: JavaScript',
    'created_at: 2020-01-01',
    ...REQUIRED,
    'parent: /javascript',
    '---',
    't'
  ].join('\n'),
  other: [
    '---',
    'title: Other',
    'category: JavaScript',
    'created_at: 2020-01-01',
    ...REQUIRED,
    '---',
    'o'
  ].join('\n'),
  orphan: [
    '---',
    'title: Orphan',
    'category: JavaScript',
    'created_at: 2020-01-01',
    ...REQUIRED,
    'parent: /missing',
    '---',
    'o'
  ].join('\n'),
  self: [
    '---',
    'title: Self',
    'category: JavaScript',
    'created_at: 2020-01-01',
    ...REQUIRED,
    'parent: /self',
    '---',
    's'
  ].join('\n'),
  'hidden-parent': [
    '---',
    'title: Hidden parent',
    'category: Hidden',
    'created_at: 2020-01-01',
    ...REQUIRED,
    '---',
    'h'
  ].join('\n'),
  'hidden-child': [
    '---',
    'title: Hidden child',
    'category: JavaScript',
    'created_at: 2020-01-01',
    ...REQUIRED,
    'parent: /hidden-parent',
    '---',
    'h'
  ].join('\n'),
  'snippet-parent': [
    '---',
    'title: Snippet parent',
    'category: JavaScript',
    'created_at: 2020-01-01',
    ...LINKS,
    'layout: snippet',
    '---',
    's'
  ].join('\n'),
  'snippet-child': [
    '---',
    'title: Snippet child',
    'category: JavaScript',
    'created_at: 2020-01-01',
    ...REQUIRED,
    'parent: /snippet-parent',
    '---',
    's'
  ].join('\n'),
  'tests/parent': [
    '---',
    'title: Fixture parent',
    'category: JavaScript',
    'created_at: 2020-01-01',
    ...REQUIRED,
    '---',
    'f'
  ].join('\n'),
  'fixture-child': [
    '---',
    'title: Fixture child',
    'category: JavaScript',
    'created_at: 2020-01-01',
    ...REQUIRED,
    'parent: /tests/parent',
    '---',
    'f'
  ].join('\n')
})

test('parent resolution finds the index sheet', () => {
  expect(getParentPage(familyPages, familyPages['js-array'])?.slug).toBe(
    'javascript'
  )
  expect(getParentPage(familyPages, familyPages['js-array-unique'])?.slug).toBe(
    'js-array'
  )
})

test('parent resolution returns null for missing, self, hidden, snippet, and fixture targets', () => {
  expect(getParentPage(familyPages, familyPages.orphan)).toBeNull()
  expect(getParentPage(familyPages, familyPages.self)).toBeNull()
  expect(getParentPage(familyPages, familyPages['hidden-child'])).toBeNull()
  expect(getParentPage(familyPages, familyPages['snippet-child'])).toBeNull()
  expect(getParentPage(familyPages, familyPages['fixture-child'])).toBeNull()
  expect(getParentPage(familyPages, familyPages.other)).toBeNull()
})

test('family members sort by weight then slug and skip hidden, fixture, and self', () => {
  expect(
    getFamilyMembers(familyPages, familyPages.javascript).map(
      (page) => page.slug
    )
  ).toEqual(['js-string', 'js-array'])
  expect(
    getFamilyMembers(familyPages, familyPages['js-array']).map(
      (page) => page.slug
    )
  ).toEqual(['js-array-unique'])
})

test('family pages put the parent first and skip the page itself', () => {
  expect(
    getFamilyPages(familyPages, familyPages['js-array']).map(
      (page) => page.slug
    )
  ).toEqual(['javascript', 'js-string'])
})

test('family pages on an index sheet list its members', () => {
  expect(
    getFamilyPages(familyPages, familyPages.javascript).map((page) => page.slug)
  ).toEqual(['js-string', 'js-array'])
})

test('family pages cap the member list', () => {
  expect(
    getFamilyPages(familyPages, familyPages['js-string'], {
      maxCount: 1
    }).map((page) => page.slug)
  ).toEqual(['javascript'])
  expect(
    getFamilyPages(familyPages, familyPages.javascript, { maxCount: 1 }).map(
      (page) => page.slug
    )
  ).toEqual(['js-string'])
})
