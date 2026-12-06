import { site } from '~/config'
import { GET } from '../llms.txt'

const response = GET()
const body = await response.text()

it('serves plain text', () => {
  expect(response.headers.get('Content-Type')).toBe('text/plain; charset=utf-8')
})

it('starts with a top-level heading and summary', () => {
  expect(body.startsWith('# Devhints\n')).toBe(true)
  expect(body).toContain('> Devhints')
})

it('includes when-to-use guidance', () => {
  expect(body).toContain('## When to use this site')
  expect(body).toContain('command-line flag')
  expect(body).toContain('Do not use Devhints as the only source')
})

it('tells agents how to fetch content', () => {
  expect(body).toContain('Accept: text/markdown')
  expect(body).toContain(`${site.url}/sitemap.xml`)
})

it('links to trust pages', () => {
  expect(body).toContain(`${site.url}/about`)
  expect(body).toContain(`${site.url}/contact`)
  expect(body).toContain(`${site.url}/privacy`)
})
