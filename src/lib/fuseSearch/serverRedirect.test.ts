import { expect, it } from 'vitest'
import { buildFuseIndex, parseFuse } from './fuseSearch'
import { getServerRedirectSlug, MAX_QUERY_LENGTH } from './serverRedirect'

const PAGES = {
  es6: { slug: 'es6', markdown: '', frontmatter: { title: 'ES6' } },
  react: { slug: 'react', markdown: '', frontmatter: { title: 'React' } },
  'react-router': {
    slug: 'react-router',
    markdown: '',
    frontmatter: { title: 'React Router' }
  }
}
const fuse = parseFuse(buildFuseIndex(PAGES))

it.each([
  ['es6', 'es6'],
  ['  es6  ', 'es6'],
  ['react', null],
  ['skinamarink', null],
  ['', null],
  ['   ', null],
  ['x'.repeat(MAX_QUERY_LENGTH + 1), null]
])('resolves %j to %j', (query, expected) => {
  expect(getServerRedirectSlug(query, fuse)).toBe(expected)
})
