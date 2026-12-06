import { site } from '~/config'
import {
  acceptsMarkdown,
  getHomeMarkdown,
  getNotFoundMarkdown,
  markdownResponse,
  withVaryAccept
} from './markdown'

describe('acceptsMarkdown()', () => {
  it.each([
    ['text/markdown', true],
    ['text/markdown; charset=utf-8', true],
    ['text/html, text/markdown;q=0.9', false],
    ['text/markdown;q=0.9, text/html;q=0.8', true],
    ['text/markdown;q=0, text/html', false],
    ['text/html', false],
    ['*/*', false],
    ['text/*', false],
    ['', false]
  ])('%s → %s', (accept, expected) => {
    expect(acceptsMarkdown(accept)).toBe(expected)
  })

  it('treats a missing header as HTML', () => {
    expect(acceptsMarkdown(null)).toBe(false)
  })
})

describe('getHomeMarkdown()', () => {
  const body = getHomeMarkdown()

  it('is a Markdown document with a top-level heading', () => {
    expect(body.startsWith('# Devhints\n')).toBe(true)
  })

  it('explains when to use the site', () => {
    expect(body).toContain('## When to use this site')
    expect(body).toContain('command-line flag')
  })

  it('links to the agent instructions and sitemap', () => {
    expect(body).toContain(`${site.url}/llms.txt`)
    expect(body).toContain(`${site.url}/sitemap.xml`)
  })
})

describe('getNotFoundMarkdown()', () => {
  it('explains the error and links to the index', () => {
    const body = getNotFoundMarkdown('/nope')

    expect(body).toContain('404')
    expect(body).toContain('`/nope`')
    expect(body).toContain(`${site.url}/llms.txt`)
    expect(body.length).toBeGreaterThan(20)
  })

  it('strips backticks and newlines from the path', () => {
    const body = getNotFoundMarkdown('/a`b\nc')

    expect(body).toContain('`/abc`')
    expect(body).not.toContain('/a`b')
  })
})

describe('responses', () => {
  it('marks Markdown responses with the negotiation headers', async () => {
    const response = markdownResponse('# hi')

    expect(response.status).toBe(200)
    expect(response.headers.get('Content-Type')).toBe(
      'text/markdown; charset=utf-8'
    )
    expect(response.headers.get('Vary')).toBe('Accept')
    expect(await response.text()).toBe('# hi')
  })

  it('keeps a 404 status', () => {
    expect(markdownResponse('missing', 404).status).toBe(404)
  })

  it('adds Accept to an existing Vary header without duplicating it', () => {
    const response = new Response('ok', { headers: { Vary: 'Origin' } })
    const varied = withVaryAccept(response)

    expect(varied.headers.get('Vary')).toBe('Origin, Accept')
    expect(withVaryAccept(varied).headers.get('Vary')).toBe('Origin, Accept')
  })

  it('sets Vary when the response has none', () => {
    expect(withVaryAccept(new Response('ok')).headers.get('Vary')).toBe(
      'Accept'
    )
  })
})
