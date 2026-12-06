import { GET } from '../index.md'

it('serves the homepage as Markdown', async () => {
  const response = GET()

  expect(response.status).toBe(200)
  expect(response.headers.get('Content-Type')).toBe(
    'text/markdown; charset=utf-8'
  )
  expect(await response.text()).toMatch(/^# Devhints\n/)
})
