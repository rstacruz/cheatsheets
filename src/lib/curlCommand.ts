import { tokenize } from './commands/tokenizer'
import type {
  CommandResult,
  FlagDef,
  Token,
  TokenExplanation,
  ParseResult
} from './commands/types'

export type HttpMethod =
  | 'GET'
  | 'POST'
  | 'PUT'
  | 'PATCH'
  | 'DELETE'
  | 'HEAD'
  | 'OPTIONS'

export type CurlHeader = { name: string; value: string }
export type CurlBody =
  | { type: 'none' }
  | { type: 'json'; value: string }
  | { type: 'form'; fields: CurlHeader[] }
  | { type: 'multipart'; field: string; file: string }
export type CurlAuth =
  | { type: 'none' }
  | { type: 'bearer'; token: string }
  | { type: 'basic'; username: string; password: string }
export type CurlFlags = {
  followRedirects: boolean
  failOnError: boolean
  silent: boolean
  includeHeaders: boolean
  compressed: boolean
  http2: boolean
  verbose: boolean
  insecure: boolean
}
export type CurlOptions = {
  method: HttpMethod
  url: string
  headers: CurlHeader[]
  body: CurlBody
  auth: CurlAuth
  flags: CurlFlags
  extras?: string[]
}
export type CurlFlagHelp = {
  flag: string
  description: string
  href: string
}
export type CurlCommand = {
  command: string
  flags: CurlFlagHelp[]
  warnings: string[]
}

export const curlFlags: FlagDef[] = [
  {
    flag: '-X',
    aliases: ['--request'],
    takesValue: true,
    description: 'Set the HTTP method',
    href: '/curl#request',
    group: 'request'
  },
  {
    flag: '-I',
    description: 'Send a HEAD request',
    href: '/curl#options',
    group: 'request'
  },
  {
    flag: '-H',
    aliases: ['--header'],
    takesValue: true,
    description: 'Add a request header',
    href: '/curl#headers',
    group: 'request'
  },
  {
    flag: '--json',
    takesValue: true,
    description: 'Send a JSON body',
    href: '/curl#data',
    group: 'request'
  },
  {
    flag: '--data-raw',
    takesValue: true,
    description: 'Send a raw body',
    href: '/curl#data',
    group: 'request'
  },
  {
    flag: '--data',
    aliases: ['-d'],
    takesValue: true,
    description: 'Send form data',
    href: '/curl#data',
    group: 'request'
  },
  {
    flag: '--data-urlencode',
    takesValue: true,
    description: 'Send URL-encoded data',
    href: '/curl#data',
    group: 'request'
  },
  {
    flag: '-F',
    aliases: ['--form'],
    takesValue: true,
    description: 'Send a multipart form field',
    href: '/curl#data',
    group: 'request'
  },
  {
    flag: '-u',
    aliases: ['--user'],
    takesValue: true,
    description: 'Set basic auth credentials',
    href: '/curl#options',
    group: 'request'
  },
  {
    flag: '-L',
    aliases: ['--location'],
    description: 'Follow redirects',
    href: '/curl#request',
    group: 'request'
  },
  {
    flag: '-f',
    aliases: ['--fail'],
    description: 'Fail on HTTP errors',
    href: '/curl#request',
    group: 'request'
  },
  {
    flag: '-sS',
    description: 'Silent, but show errors',
    href: '/curl#options',
    group: 'debug'
  },
  {
    flag: '-i',
    aliases: ['--include'],
    description: 'Include response headers',
    href: '/curl#options',
    group: 'debug'
  },
  {
    flag: '--compressed',
    description: 'Request compressed responses',
    href: '/curl#headers',
    group: 'request'
  },
  {
    flag: '--http2',
    description: 'Use HTTP/2',
    href: '/curl#http-versions',
    group: 'request'
  },
  {
    flag: '-v',
    aliases: ['--verbose'],
    description: 'Verbose output',
    href: '/curl#options',
    group: 'debug'
  },
  {
    flag: '-k',
    aliases: ['--insecure'],
    description: 'Skip TLS verification',
    href: '/curl#tls',
    group: 'tls'
  },
  {
    flag: '-o',
    aliases: ['--output'],
    takesValue: true,
    description: 'Write the response to a file',
    href: '/curl#options',
    group: 'output'
  }
]

const SAFE = /^[A-Za-z0-9_@%+=:,./-]+$/
const PLACEHOLDER = /\$(?:[A-Za-z_][A-Za-z0-9_]*|\{[^}]+\})/
const METHODS: HttpMethod[] = [
  'GET',
  'POST',
  'PUT',
  'PATCH',
  'DELETE',
  'HEAD',
  'OPTIONS'
]
const shortBooleans = new Map(
  curlFlags.flatMap((def) =>
    !def.takesValue && def.flag.startsWith('-') && !def.flag.startsWith('--')
      ? [[def.flag, def] as const]
      : []
  )
)
const flagBySpelling = new Map<string, FlagDef>()
for (const def of curlFlags) {
  for (const spelling of [def.flag, ...(def.aliases ?? [])]) {
    flagBySpelling.set(spelling, def)
  }
}
for (const letter of ['s', 'S']) {
  const def = curlFlags.find((flag) => flag.flag === '-sS')!
  flagBySpelling.set(`-${letter}`, def)
  shortBooleans.set(`-${letter}`, def)
}

function helpFor(spelling: string): CurlFlagHelp | undefined {
  const def = flagBySpelling.get(spelling)
  return def
    ? { flag: def.flag, description: def.description, href: def.href }
    : undefined
}

export function shellQuote(value: string) {
  if (!value) return "''"
  if (SAFE.test(value)) return value
  if (PLACEHOLDER.test(value) && !value.includes('\n')) {
    const escaped = value
      .replaceAll('\\', '\\\\')
      .replaceAll('`', '\\`')
      .replaceAll('"', '\\"')
      .replace(/\$(?!(?:[A-Za-z_][A-Za-z0-9_]*|\{[^}]+\}))/g, '\\$')
    return `"${escaped}"`
  }
  return `'${value.replaceAll("'", "'\\''")}'`
}

export function emptyCurlOptions(): CurlOptions {
  return {
    method: 'GET',
    url: '',
    headers: [],
    body: { type: 'none' },
    auth: { type: 'none' },
    flags: {
      followRedirects: false,
      failOnError: false,
      silent: false,
      includeHeaders: false,
      compressed: false,
      http2: false,
      verbose: false,
      insecure: false
    }
  }
}

export function buildCurlCommand(options: CurlOptions): CommandResult {
  const base = ['curl']
  const groups: string[][] = []
  const used: string[] = []
  const warnings: string[] = []

  if (options.method === 'HEAD') {
    base.push('-I')
    used.push('-I')
  } else if (options.method !== 'GET') {
    base.push('-X', options.method)
    used.push('-X')
  }
  if (options.url.trim()) {
    base.push(shellQuote(options.url.trim()))
  } else {
    warnings.push('Add a URL to build a command.')
  }

  const group = (flag: string, value?: string) => {
    groups.push(value === undefined ? [flag] : [flag, shellQuote(value)])
    used.push(flag)
  }

  for (const header of options.headers) {
    if (header.name.trim()) group('-H', `${header.name}: ${header.value}`)
  }

  if (options.body.type === 'json' && options.body.value.trim()) {
    const hasContentType = options.headers.some(
      (header) => header.name.toLowerCase() === 'content-type'
    )
    group(hasContentType ? '--data-raw' : '--json', options.body.value)
  }
  if (options.body.type === 'form') {
    for (const field of options.body.fields) {
      if (field.name.trim())
        group('--data-urlencode', `${field.name}=${field.value}`)
    }
  }
  if (options.body.type === 'multipart' && options.body.field.trim()) {
    group('-F', `${options.body.field}=@${options.body.file}`)
  }

  if (options.auth.type === 'bearer' && options.auth.token.trim()) {
    group('-H', `Authorization: Bearer ${options.auth.token}`)
  }
  if (options.auth.type === 'basic') {
    group('-u', `${options.auth.username}:${options.auth.password}`)
  }

  const booleanFlags: Array<[keyof CurlFlags, string]> = [
    ['followRedirects', '-L'],
    ['failOnError', '-f'],
    ['silent', '-sS'],
    ['includeHeaders', '-i'],
    ['compressed', '--compressed'],
    ['http2', '--http2'],
    ['verbose', '-v'],
    ['insecure', '-k']
  ]
  for (const [key, spelling] of booleanFlags) {
    if (options.flags[key]) {
      group(spelling)
      used.push(spelling)
    }
  }
  if (options.outputFile?.trim()) group('-o', options.outputFile)
  for (const extra of options.extras ?? []) groups.push([extra])
  if (options.method === 'GET' && options.body.type !== 'none') {
    warnings.push('GET requests rarely carry a body. Use POST or PUT instead.')
  }
  if (options.flags.insecure)
    warnings.push('-k disables TLS certificate checks.')

  const command =
    groups.length === 0
      ? base.join(' ')
      : [base.join(' '), ...groups.map((parts) => `  ${parts.join(' ')}`)].join(
          ' \\\n'
        )

  const flags = [...new Set(used)].flatMap((spelling) => {
    const help = helpFor(spelling)
    return help ? [help] : []
  })
  return { command, flags, warnings }
}

function withQuote(token: Token, value: string) {
  if (!token.quoted) return shellQuote(value)
  if (token.raw.startsWith('"')) return `"${value.replaceAll('"', '\\"')}"`
  return `'${value.replaceAll("'", "'\\''")}'`
}

export function redactCurlCommand(command: string) {
  const tokens = tokenize(command)

  return tokens
    .map((token, index) => {
      const previous = tokens[index - 1]?.value
      if (previous === '-u' || previous === '--user') {
        return withQuote(
          token,
          token.value.includes(':') ? '$USER:$PASSWORD' : '$USER'
        )
      }
      const auth =
        /^(Authorization:\s*(?:Bearer|Basic|Token|Digest)\s+)(.+)$/i.exec(
          token.value
        )
      if (auth) return withQuote(token, `${auth[1]}$TOKEN`)
      const key =
        /^((?:X-|Proxy-)?(?:Api-Key|Auth-Token|Access-Token|Token|Secret|Password)\s*:\s*)(.+)$/i.exec(
          token.value
        )
      if (key) return withQuote(token, `${key[1]}$TOKEN`)
      return token.raw
    })
    .join(' ')
}

export function parseCurlCommand(input: string): ParseResult<CurlOptions> {
  return parseCurlTokens(tokenize(input))
}

export function parseCurlTokens(tokens: Token[]): ParseResult<CurlOptions> {
  const state = emptyCurlOptions()
  const breakdown: TokenExplanation[] = []
  const warnings: string[] = []
  let secrets = false
  let index = 0

  const explain = (
    token: string,
    kind: TokenExplanation['kind'],
    help?: CurlFlagHelp
  ) => {
    breakdown.push({
      token,
      kind,
      ...(help ? { description: help.description, href: help.href } : {})
    })
  }
  const consumeValue = (spelling: string) => {
    const next = tokens[index + 1]
    if (
      !next ||
      (next.value.startsWith('-') && flagBySpelling.has(next.value))
    ) {
      warnings.push(`${spelling} needs a value.`)
      return ''
    }
    index++
    if (next.unterminated) warnings.push(`Unterminated quote: ${next.raw}`)
    return next.value
  }
  const preserveUnknown = (spelling: string) => {
    state.extras ??= []
    warnings.push(`Unrecognised flag: ${spelling}`)
    const next = tokens[index + 1]
    if (
      next &&
      !next.value.startsWith('-') &&
      !/^https?:\/\//i.test(next.value) &&
      (!next.value.includes('/') || next.value.startsWith('/'))
    ) {
      state.extras.push(`${spelling} ${shellQuote(next.value)}`)
      index++
    } else {
      state.extras.push(spelling)
    }
  }

  while (index < tokens.length) {
    const token = tokens[index]!
    const spelling = token.value

    if (index === 0 && spelling === 'curl') {
      breakdown.push({ token: token.raw, kind: 'tool', description: 'command' })
    } else if (spelling.startsWith('-')) {
      const separator = spelling.indexOf('=')
      const name = separator === -1 ? spelling : spelling.slice(0, separator)
      const inlineValue =
        separator === -1 ? undefined : spelling.slice(separator + 1)
      const def = flagBySpelling.get(name)

      if (!def && !name.startsWith('--') && name.length > 2) {
        const letters = name.slice(1).split('')
        if (letters.every((letter) => shortBooleans.has(`-${letter}`))) {
          const helps = letters.flatMap((letter) => {
            const help = helpFor(`-${letter}`)
            return help ? [help] : []
          })
          breakdown.push({
            token: spelling,
            kind: 'flag',
            description: helps.map((help) => help.description).join(', '),
            ...(helps[0] ? { href: helps[0].href } : {})
          })
          for (const letter of letters) applyFlag(`-${letter}`, '')
        } else {
          explain(spelling, 'unknown')
          preserveUnknown(spelling)
        }
      } else if (!def) {
        explain(spelling, 'unknown')
        preserveUnknown(spelling)
      } else {
        explain(spelling, 'flag', helpFor(name))
        const value = def.takesValue
          ? inlineValue !== undefined
            ? inlineValue
            : consumeValue(name)
          : ''
        applyFlag(name, value)
      }
    } else if (!state.url) {
      state.url = token.value
      breakdown.push({ token: token.raw, kind: 'argument', description: 'URL' })
    } else {
      explain(token.raw, 'unknown')
      warnings.push(`Unexpected argument: ${token.raw}`)
    }

    if (token.unterminated) warnings.push(`Unterminated quote: ${token.raw}`)
    index++
  }

  function applyFlag(name: string, value: string) {
    switch (name) {
      case '-X':
      case '--request': {
        const method = value.toUpperCase() as HttpMethod
        if (METHODS.includes(method)) state.method = method
        else warnings.push(`Unsupported method: ${value}`)
        break
      }
      case '-I':
        state.method = 'HEAD'
        break
      case '-H':
      case '--header': {
        const separator = value.indexOf(':')
        if (separator === -1) {
          warnings.push(`Header needs a colon: ${value}`)
          break
        }
        const headerName = value.slice(0, separator).trim()
        const headerValue = value.slice(separator + 1).trim()
        if (
          headerName.toLowerCase() === 'authorization' &&
          /^Bearer\s+\S/i.test(headerValue)
        ) {
          state.auth = {
            type: 'bearer',
            token: headerValue.replace(/^Bearer\s+/i, '')
          }
          secrets = true
        } else {
          state.headers.push({ name: headerName, value: headerValue })
        }
        break
      }
      case '--json':
      case '--data-raw':
        state.body = { type: 'json', value }
        break
      case '--data':
      case '-d':
        state.extras ??= []
        state.extras.push(`${name} ${shellQuote(value)}`)
        break
      case '--data-urlencode': {
        const separator = value.indexOf('=')
        state.body =
          separator === -1
            ? { type: 'json', value }
            : {
                type: 'form',
                fields: [
                  ...(state.body.type === 'form' ? state.body.fields : []),
                  {
                    name: value.slice(0, separator),
                    value: value.slice(separator + 1)
                  }
                ]
              }
        break
      }
      case '-F':
      case '--form': {
        if (
          state.body.type === 'multipart' ||
          !value.split('=', 2)[1]?.startsWith('@')
        ) {
          state.extras ??= []
          state.extras.push(`${name} ${shellQuote(value)}`)
          break
        }
        const separator = value.indexOf('=')
        const file = value.slice(separator + 1).replace(/^@/, '')
        state.body = {
          type: 'multipart',
          field: separator === -1 ? value : value.slice(0, separator),
          file
        }
        break
      }
      case '-u':
      case '--user': {
        const separator = value.indexOf(':')
        state.auth = {
          type: 'basic',
          username: separator === -1 ? value : value.slice(0, separator),
          password: separator === -1 ? '' : value.slice(separator + 1)
        }
        secrets = true
        break
      }
      case '-L':
      case '--location':
        state.flags.followRedirects = true
        break
      case '-f':
      case '--fail':
        state.flags.failOnError = true
        break
      case '-sS':
      case '-s':
      case '-S':
        state.flags.silent = true
        break
      case '-i':
      case '--include':
        state.flags.includeHeaders = true
        break
      case '--compressed':
        state.flags.compressed = true
        break
      case '--http2':
        state.flags.http2 = true
        break
      case '-v':
      case '--verbose':
        state.flags.verbose = true
        break
      case '-k':
      case '--insecure':
        state.flags.insecure = true
        break
      case '-o':
      case '--output':
        state.outputFile = value
        break
    }
  }

  return { state, tokens: breakdown, warnings, secrets }
}
