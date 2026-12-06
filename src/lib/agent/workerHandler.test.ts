import { createAgentHandler } from './workerHandler'

const html = (body: string, status = 200) =>
  new Response(body, { status, headers: { 'Content-Type': 'text/html' } })

const request = (path: string, accept?: string) =>
  new Request(`https://devhints.io${path}`, {
    headers: accept ? { Accept: accept } : undefined
  })

const worker = createAgentHandler(async (incoming) => {
  const { pathname } = new URL(incoming.url)
  if (pathname === '/' || pathname === '/bash') {
    return html('<h1>page</h1>')
  }
  return html('<h1>404</h1>', 404)
})

it('serves Markdown for the homepage when asked', async () => {
  const response = await worker.fetch(request('/', 'text/markdown'), {}, {})

  expect(response.status).toBe(200)
  expect(response.headers.get('Content-Type')).toBe(
    'text/markdown; charset=utf-8'
  )
  expect(response.headers.get('Vary')).toBe('Accept')
  expect(await response.text()).toMatch(/^# Devhints\n/)
})

it('serves HTML with Vary for the homepage by default', async () => {
  const response = await worker.fetch(request('/'), {}, {})

  expect(response.headers.get('Content-Type')).toBe('text/html')
  expect(response.headers.get('Vary')).toContain('Accept')
  expect(await response.text()).toBe('<h1>page</h1>')
})

it('leaves other pages alone', async () => {
  const response = await worker.fetch(request('/bash', 'text/markdown'), {}, {})

  expect(response.headers.get('Content-Type')).toBe('text/html')
  expect(response.headers.get('Vary')).toBeNull()
})

it('explains a missing page in Markdown', async () => {
  const response = await worker.fetch(
    request('/missing', 'text/markdown'),
    {},
    {}
  )

  expect(response.status).toBe(404)
  expect(response.headers.get('Content-Type')).toBe(
    'text/markdown; charset=utf-8'
  )
  expect(await response.text()).toContain('`/missing`')
})

it('keeps the 404 status for HTML and adds Vary', async () => {
  const response = await worker.fetch(request('/missing'), {}, {})

  expect(response.status).toBe(404)
  expect(response.statusText).toBe('Not Found')
  expect(response.headers.get('Vary')).toBe('Accept')
  expect(response.headers.get('Content-Type')).toBe('text/html')
})
