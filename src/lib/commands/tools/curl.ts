import {
  buildCurlCommand,
  curlFlags,
  emptyCurlOptions,
  parseCurlTokens,
  redactCurlCommand
} from '../../curlCommand'
import type { CurlOptions } from '../../curlCommand'
import type { Field, Task, ToolDefinition } from '../types'

const methods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS']

const fields: Field[] = [
  {
    kind: 'select',
    path: 'method',
    label: 'Method',
    options: methods.map((method) => ({ value: method, label: method }))
  },
  {
    kind: 'text',
    path: 'url',
    label: 'URL',
    placeholder: 'https://example.com'
  },
  {
    kind: 'repeatable',
    path: 'headers',
    label: 'Headers',
    itemFields: [
      { kind: 'text', path: 'name', label: 'Name' },
      { kind: 'text', path: 'value', label: 'Value' }
    ]
  },
  {
    kind: 'select',
    path: 'body.type',
    label: 'Body',
    options: [
      { value: 'none', label: 'None' },
      { value: 'json', label: 'JSON / raw' },
      { value: 'form', label: 'URL-encoded form' },
      { value: 'multipart', label: 'Multipart file' }
    ]
  },
  {
    kind: 'textarea',
    path: 'body.value',
    label: 'JSON body',
    placeholder: '{"name":"Ada"}',
    visibleWhen: { path: 'body.type', equals: 'json' }
  },
  {
    kind: 'repeatable',
    path: 'body.fields',
    label: 'Form fields',
    itemFields: [
      { kind: 'text', path: 'name', label: 'Name' },
      { kind: 'text', path: 'value', label: 'Value' }
    ],
    visibleWhen: { path: 'body.type', equals: 'form' }
  },
  {
    kind: 'text',
    path: 'body.field',
    label: 'File field',
    visibleWhen: { path: 'body.type', equals: 'multipart' }
  },
  {
    kind: 'text',
    path: 'body.file',
    label: 'File path',
    placeholder: '/path/to/file',
    visibleWhen: { path: 'body.type', equals: 'multipart' }
  },
  {
    kind: 'select',
    path: 'auth.type',
    label: 'Auth',
    options: [
      { value: 'none', label: 'None' },
      { value: 'bearer', label: 'Bearer token' },
      { value: 'basic', label: 'Basic auth' }
    ]
  },
  {
    kind: 'text',
    path: 'auth.token',
    label: 'Token',
    placeholder: '$TOKEN',
    visibleWhen: { path: 'auth.type', equals: 'bearer' }
  },
  {
    kind: 'text',
    path: 'auth.username',
    label: 'Username',
    visibleWhen: { path: 'auth.type', equals: 'basic' }
  },
  {
    kind: 'text',
    path: 'auth.password',
    label: 'Password',
    visibleWhen: { path: 'auth.type', equals: 'basic' }
  },
  {
    kind: 'checkbox',
    path: 'flags.followRedirects',
    label: 'Follow redirects (-L)'
  },
  { kind: 'checkbox', path: 'flags.failOnError', label: 'Fail on errors (-f)' },
  {
    kind: 'checkbox',
    path: 'flags.silent',
    label: 'Silent, show errors (-sS)'
  },
  {
    kind: 'checkbox',
    path: 'flags.includeHeaders',
    label: 'Include response headers (-i)'
  },
  { kind: 'checkbox', path: 'flags.compressed', label: 'Request compression' },
  { kind: 'checkbox', path: 'flags.http2', label: 'Use HTTP/2' },
  { kind: 'checkbox', path: 'flags.verbose', label: 'Verbose (-v)' },
  { kind: 'checkbox', path: 'flags.insecure', label: 'Skip TLS checks (-k)' },
  {
    kind: 'text',
    path: 'outputFile',
    label: 'Save to file',
    placeholder: 'out.html'
  }
]

const tasks: Task<CurlOptions>[] = [
  {
    slug: 'post-json',
    title: 'curl POST JSON',
    description:
      'Send a JSON body with curl POST JSON, with the right Content-Type header.',
    h1: 'curl POST JSON',
    intro:
      'Use --json to send a JSON body. It sets Content-Type automatically, so a separate header is only needed for a custom media type.',
    example: `curl -X POST 'https://api.example.com/users' \\\n  --json '{"name":"Ada"}'`,
    preset: {
      method: 'POST',
      url: 'https://api.example.com/users',
      body: { type: 'json', value: '{"name":"Ada"}' }
    },
    faq: [
      {
        q: 'Does --json set Content-Type?',
        a: 'Yes. It sends application/json; add a header only to override the media type.'
      }
    ]
  },
  {
    slug: 'bearer-auth',
    title: 'curl bearer token',
    description: 'Send a bearer token with curl using an Authorization header.',
    h1: 'curl bearer token',
    intro:
      'Pass a bearer token in the Authorization header. Read it from an environment variable so it never lands in shell history or a shared URL.',
    example: `curl -H "Authorization: Bearer $TOKEN" \\\n  https://api.example.com/me`,
    preset: {
      url: 'https://api.example.com/me',
      auth: { type: 'bearer', token: '$TOKEN' }
    },
    faq: [
      {
        q: 'Where does the token come from?',
        a: 'Export it in your shell first, for example TOKEN=abc. Single quotes would leave $TOKEN literal.'
      }
    ]
  },
  {
    slug: 'follow-redirects',
    title: 'curl follow redirects',
    description:
      'Follow HTTP redirects with curl -L, and fail on error responses.',
    h1: 'curl follow redirects',
    intro:
      'The -L flag follows Location headers. Pair it with -f so a 404 or 500 is reported as an error instead of a saved response body.',
    example: 'curl -fL -o page.html https://example.com',
    preset: {
      url: 'https://example.com',
      outputFile: 'page.html',
      flags: {
        ...emptyCurlOptions().flags,
        failOnError: true,
        followRedirects: true
      }
    }
  },
  {
    slug: 'upload-file',
    title: 'curl upload file',
    description: 'Upload a file with curl -F as a multipart form field.',
    h1: 'curl upload file',
    intro:
      'The -F flag sends a multipart form field. The @ prefix reads the value from a local file instead of sending the path as text.',
    example: `curl -X POST -F 'file=@report.pdf' \\\n  https://example.com/upload`,
    preset: {
      method: 'POST',
      url: 'https://example.com/upload',
      body: { type: 'multipart', field: 'file', file: 'report.pdf' }
    }
  },
  {
    slug: 'download-file',
    title: 'curl download file',
    description:
      'Download a file with curl -o, keeping the response out of the terminal.',
    h1: 'curl download file',
    intro:
      'Use -o to write the response body to a named file. Add -f to avoid saving an error page when the server returns a 404 or 500.',
    example: 'curl -f -o archive.zip https://example.com/archive.zip',
    preset: {
      url: 'https://example.com/archive.zip',
      outputFile: 'archive.zip',
      flags: { ...emptyCurlOptions().flags, failOnError: true }
    }
  },
  {
    slug: 'head-request',
    title: 'curl HEAD request',
    description: 'Fetch only response headers with curl -I.',
    h1: 'curl HEAD request',
    intro:
      'The -I flag sends a HEAD request, so the server returns headers without a body. It is useful for checking status codes and cache rules.',
    example: 'curl -I https://example.com',
    preset: { method: 'HEAD', url: 'https://example.com' }
  }
]

export const curlTool: ToolDefinition<CurlOptions> = {
  id: 'curl',
  name: 'curl',
  sheet: '/curl',
  fields,
  flags: curlFlags,
  presets: [
    {
      id: 'post-json',
      label: 'POST JSON',
      state: tasks[0]!.preset
    },
    { id: 'bearer', label: 'Bearer', state: tasks[1]!.preset },
    { id: 'upload', label: 'Upload', state: tasks[3]!.preset },
    { id: 'download', label: 'Download', state: tasks[4]!.preset },
    {
      id: 'redirects',
      label: 'Redirects',
      state: {
        url: 'https://example.com',
        flags: { ...emptyCurlOptions().flags, followRedirects: true }
      }
    }
  ],
  tasks,
  examples: tasks.map((task) => task.example),
  parse: parseCurlTokens,
  build: buildCurlCommand,
  redact: redactCurlCommand
}
