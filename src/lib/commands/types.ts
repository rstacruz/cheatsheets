export type TokenKind = 'tool' | 'flag' | 'value' | 'argument' | 'unknown'

export type Token = {
  raw: string
  value: string
  quoted?: boolean
  unterminated?: boolean
}

export type TokenExplanation = {
  token: string
  kind: TokenKind
  description?: string
  href?: string
}

export type FieldCondition = { path: string; equals: string | string[] }

type FieldBase = {
  path: string
  label: string
  visibleWhen?: FieldCondition
}

export type Field =
  | (FieldBase & {
      kind: 'select'
      options: Array<{ value: string; label: string }>
    })
  | (FieldBase & { kind: 'text' | 'textarea'; placeholder?: string })
  | (FieldBase & { kind: 'checkbox'; help?: string })
  | (FieldBase & {
      kind: 'repeatable'
      itemFields: Field[]
    })
  | (FieldBase & { kind: 'custom'; render: string })

export type FlagDef = {
  flag: string
  aliases?: string[]
  takesValue?: boolean
  description: string
  href: string
  group?: 'request' | 'tls' | 'output' | 'debug'
  implies?: string[]
  conflicts?: string[]
}

export type Preset<T> = { id: string; label: string; state: Partial<T> }

export type Task<T> = {
  slug: string
  title: string
  description: string
  h1: string
  intro: string
  example: string
  preset: Partial<T>
  faq?: Array<{ q: string; a: string }>
}

export type CommandResult = {
  command: string
  flags: Array<{ flag: string; description: string; href: string }>
  warnings: string[]
}

export type ParseResult<T> = {
  state: T
  tokens: TokenExplanation[]
  warnings: string[]
  secrets: boolean
}

export type ToolDefinition<T> = {
  id: string
  name: string
  sheet: `/${string}`
  fields: Field[]
  flags: FlagDef[]
  presets: Preset<T>[]
  tasks: Task<T>[]
  examples: string[]
  parse(tokens: Token[]): ParseResult<T>
  build(state: T): CommandResult
  hasSecrets(state: T): boolean
}

export type AnyTool = ToolDefinition<never> & {
  parse(tokens: Token[]): ParseResult<never>
  build(state: never): CommandResult
  hasSecrets(state: never): boolean
}
