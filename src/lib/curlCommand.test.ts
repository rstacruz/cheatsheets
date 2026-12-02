import {
  buildCurlCommand,
  emptyCurlOptions,
  parseCurlCommand,
  redactCurlCommand,
  shellQuote,
  type CurlOptions
} from './curlCommand'

const options = (patch: Partial<CurlOptions> = {}): CurlOptions => ({
  ...emptyCurlOptions(),
  ...patch
})

it.each([
  ['https://example.com', 'https://example.com'],
  ['https://example.com?a=1&b=2', "'https://example.com?a=1&b=2'"],
  ["It's here", "'It'\\''s here'"],
  ['', "''"],
  ['Authorization: Bearer $TOKEN', '"Authorization: Bearer $TOKEN"'],
  ['$USER:$PASSWORD', '"$USER:$PASSWORD"'],
  ['x $(id)', "'x $(id)'"]
])('quotes %s as %s', (input, expected) => {
  expect(shellQuote(input)).toBe(expected)
})

it('builds a GET command on one line', () => {
  expect(
    buildCurlCommand(options({ url: 'https://example.com' })).command
  ).toBe('curl https://example.com')
})

it.each(['POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'] as const)(
  'sets -X for %s',
  (method) => {
    const result = buildCurlCommand(
      options({ method, url: 'https://example.com' })
    )
    expect(result.command).toContain(`-X ${method}`)
  }
)

it('uses -I for HEAD', () => {
  const result = buildCurlCommand(
    options({ method: 'HEAD', url: 'https://example.com' })
  )
  expect(result.command).toBe('curl -I https://example.com')
})

it('uses --json without a Content-Type header', () => {
  const result = buildCurlCommand(
    options({
      method: 'POST',
      url: 'https://api.example.com/users',
      body: { type: 'json', value: '{"name":"Ada"}' }
    })
  )
  expect(result.command).toBe(
    'curl -X POST https://api.example.com/users \\\n  --json \'{"name":"Ada"}\''
  )
})

it('uses --data-raw with a Content-Type header', () => {
  const result = buildCurlCommand(
    options({
      method: 'POST',
      url: 'https://example.com',
      headers: [{ name: 'Content-Type', value: 'application/json' }],
      body: { type: 'json', value: '{"name":"Ada"}' }
    })
  )
  expect(result.command).toContain('--data-raw \'{"name":"Ada"}\'')
  expect(result.command).toContain("-H 'Content-Type: application/json'")
})

it('builds form, multipart, auth, flags and output', () => {
  const base = options({
    url: 'https://example.com',
    body: { type: 'form', fields: [{ name: 'q', value: 'a b' }] },
    auth: { type: 'basic', username: 'ada', password: 'secret' },
    flags: { ...emptyCurlOptions().flags, followRedirects: true, silent: true },
    outputFile: 'out.html'
  })
  expect(buildCurlCommand(base).command).toContain("--data-urlencode 'q=a b'")
  expect(buildCurlCommand(base).command).toContain('-u ada:secret')
  expect(buildCurlCommand(base).command).toContain('-L')
  expect(buildCurlCommand(base).command).toContain('-sS')
  expect(buildCurlCommand(base).command).toContain('-o out.html')

  const multipart = options({
    body: { type: 'multipart', field: 'file', file: '/tmp/report.pdf' }
  })
  expect(buildCurlCommand(multipart).command).toContain(
    '-F file=@/tmp/report.pdf'
  )
})

it('warns on a missing URL, GET with a body, and -k', () => {
  const result = buildCurlCommand(
    options({
      body: { type: 'json', value: '{}' },
      flags: { ...emptyCurlOptions().flags, insecure: true }
    })
  )
  expect(result.command).toBe("curl \\\n  --json '{}' \\\n  -k")
  expect(result.warnings).toHaveLength(3)
})

it('parses flags, bundles and the URL', () => {
  const parsed = parseCurlCommand('curl -sSfL https://example.com')
  expect(parsed.state.url).toBe('https://example.com')
  expect(parsed.state.flags.silent).toBe(true)
  expect(parsed.state.flags.failOnError).toBe(true)
  expect(parsed.state.flags.followRedirects).toBe(true)
  expect(parsed.tokens.map((token) => token.kind)).toEqual([
    'tool',
    'flag',
    'argument'
  ])
  expect(parsed.warnings).toEqual([])
})

it('parses quoted values, headers and JSON', () => {
  const parsed = parseCurlCommand(
    `curl -X POST 'https://example.com' -H 'Accept: application/json' --json '{"n":1}'`
  )
  expect(parsed.state.method).toBe('POST')
  expect(parsed.state.headers).toEqual([
    { name: 'Accept', value: 'application/json' }
  ])
  expect(parsed.state.body).toEqual({ type: 'json', value: '{"n":1}' })
})

it('parses --flag=value, Bearer auth, -u and -o', () => {
  const bearer = parseCurlCommand(
    `curl -H 'Authorization: Bearer tok' -o out.html https://example.com`
  )
  expect(bearer.state.auth).toEqual({ type: 'bearer', token: 'tok' })
  expect(bearer.state.outputFile).toBe('out.html')
  expect(bearer.secrets).toBe(true)

  const basic = parseCurlCommand(
    'curl --user=ada:secret --location https://example.com'
  )
  expect(basic.state.auth).toEqual({
    type: 'basic',
    username: 'ada',
    password: 'secret'
  })
  expect(basic.state.flags.followRedirects).toBe(true)

  const encoded = parseCurlCommand(
    'curl --data-urlencode q=a=b https://example.com'
  )
  expect(encoded.state.body).toEqual({
    type: 'form',
    fields: [{ name: 'q', value: 'a=b' }]
  })
})
it('keeps unknown flags and malformed input as warnings', () => {
  const unknown = parseCurlCommand('curl --bogus https://example.com')
  expect(unknown.tokens[1]).toMatchObject({ token: '--bogus', kind: 'unknown' })
  expect(unknown.warnings).toContain('Unrecognised flag: --bogus')

  const malformed = parseCurlCommand(`curl -X 'https://example.com`)
  expect(malformed.tokens).toHaveLength(2)
  expect(malformed.warnings).toContain(
    "Unterminated quote: 'https://example.com"
  )
})

it('preserves tokens the builder does not model', () => {
  const upload = parseCurlCommand(
    "curl -F 'name=Ada' -F 'avatar=@photo.jpg' https://example.com"
  )
  expect(buildCurlCommand(upload.state).command).toContain(
    '-F avatar=@photo.jpg'
  )
  expect(buildCurlCommand(upload.state).command).toContain('-F name=Ada')

  const retry = parseCurlCommand('curl -fL --retry 3 -O https://example.com')
  expect(buildCurlCommand(retry.state).command).toContain('--retry 3')
  expect(buildCurlCommand(retry.state).command).toContain('  -O')

  const data = parseCurlCommand('curl -d @file https://example.com')
  expect(buildCurlCommand(data.state).command).toContain('-d @file')
})

it('round-trips built commands', () => {
  const state = options({
    method: 'POST',
    url: 'https://example.com?a=1',
    headers: [{ name: 'X-Test', value: 'yes' }],
    body: { type: 'json', value: '{"x":1}' },
    auth: { type: 'bearer', token: 'abc' },
    flags: { ...emptyCurlOptions().flags, compressed: true }
  })
  const parsed = parseCurlCommand(buildCurlCommand(state).command)
  expect(parsed.state).toEqual(state)
  expect(parsed.secrets).toBe(true)
  expect(parsed.warnings).toEqual([])
})

it('redacts auth values from a shareable command', () => {
  expect(
    redactCurlCommand(
      `curl -H 'Authorization: Bearer tok123' https://example.com`
    )
  ).toBe(`curl -H 'Authorization: Bearer $TOKEN' https://example.com`)
  expect(redactCurlCommand(`curl -u 'ada:secret' https://example.com`)).toBe(
    `curl -u '$USER:$PASSWORD' https://example.com`
  )
  expect(redactCurlCommand(`curl -u 'ada:pa ss' https://example.com`)).toBe(
    `curl -u '$USER:$PASSWORD' https://example.com`
  )
  expect(
    redactCurlCommand(
      `curl -H "Authorization: Bearer tok123" https://example.com`
    )
  ).toBe(`curl -H "Authorization: Bearer $TOKEN" https://example.com`)
})

it('keeps environment placeholders expandable', () => {
  const result = buildCurlCommand(
    options({
      url: 'https://api.example.com/me',
      auth: { type: 'bearer', token: '$TOKEN' }
    })
  )
  expect(result.command).toContain('-H "Authorization: Bearer $TOKEN"')
})

it('ignores shell line continuations', () => {
  const parsed = parseCurlCommand(`curl -H 'X: y' \\\n  https://example.com`)
  expect(parsed.state.url).toBe('https://example.com')
  expect(parsed.state.headers).toEqual([{ name: 'X', value: 'y' }])
  expect(parsed.warnings).toEqual([])
})

it('accepts option values that begin with a dash', () => {
  const parsed = parseCurlCommand('curl -o - https://example.com')
  expect(parsed.state.outputFile).toBe('-')
  expect(parsed.state.url).toBe('https://example.com')
})

it('redacts other auth schemes and API keys', () => {
  expect(
    redactCurlCommand(
      `curl -H 'Authorization: Basic dXNlcjpwYXNz' https://example.com`
    )
  ).toBe(`curl -H 'Authorization: Basic $TOKEN' https://example.com`)
  expect(
    redactCurlCommand(`curl -H 'X-Api-Key: secret' https://example.com`)
  ).toBe(`curl -H 'X-Api-Key: $TOKEN' https://example.com`)
  expect(redactCurlCommand(`curl -H 'X: -u abc' https://example.com`)).toBe(
    `curl -H 'X: -u abc' https://example.com`
  )
})

it('expands brace and lowercase environment references', () => {
  expect(shellQuote('${TOKEN}')).toBe('"${TOKEN}"')
  expect(shellQuote('$token')).toBe('"$token"')
})

it('does not consume a known flag as an option value', () => {
  const parsed = parseCurlCommand('curl -o -L https://example.com')
  expect(parsed.state.outputFile).toBe('')
  expect(parsed.state.flags.followRedirects).toBe(true)
  expect(parsed.warnings).toContain('-o needs a value.')
})

it('preserves absolute-path values of unknown flags', () => {
  const parsed = parseCurlCommand(
    'curl --cacert /etc/ssl/ca.pem https://example.com'
  )
  expect(parsed.state.url).toBe('https://example.com')
  expect(buildCurlCommand(parsed.state).command).toContain(
    '--cacert /etc/ssl/ca.pem'
  )
})
