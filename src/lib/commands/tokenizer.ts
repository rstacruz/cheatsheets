import type { Token } from './types'

export function tokenize(input: string) {
  const tokens: Token[] = []
  let raw = ''
  let value = ''
  let quote: "'" | '"' | undefined
  let quoted = false
  let started = false

  const push = () => {
    if (!started) return
    tokens.push({ raw, value, quoted, unterminated: Boolean(quote) })
    raw = ''
    value = ''
    quote = undefined
    quoted = false
    started = false
  }

  for (let index = 0; index < input.length; index++) {
    const char = input[index]!

    if (quote) {
      raw += char
      if (char === quote) {
        quote = undefined
      } else if (char === '\\' && quote === '"' && index + 1 < input.length) {
        index++
        raw += input[index]!
        value += input[index]!
      } else {
        value += char
      }
      continue
    }

    if (/\s/.test(char)) {
      push()
      continue
    }

    started = true
    raw += char

    if (char === "'" || char === '"') {
      quote = char
      quoted = true
    } else if (char === '\\' && index + 1 < input.length) {
      index++
      raw += input[index]!
      value += input[index]!
    } else {
      value += char
    }
  }

  push()
  return tokens
}
