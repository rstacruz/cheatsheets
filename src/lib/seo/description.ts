const MIN_LENGTH = 80
const MAX_LENGTH = 155
const BARE_FRAGMENT =
  /^(?:-{1,2}[a-z][\w-]*|[=!<>~&|+*%]+|\[\[?\s*\]?\]|\d+(?:;\d+)+|[\w.-]+=)$/i
const CHEATSHEET = /\bcheatsheets?\b/i
const CLOSES_SCRIPT = /<\/script/i
const GENERIC_OPENER =
  /^(?:how\s+to\b|learn\b|this\b|a\s+guide\b|find\s+out\b|discover\b|everything\b|all\s+about\b|the\b|an?\b)/i

/**
 * Checks a meta description. The description should answer the title's
 * question immediately, not restate it or promise a guide.
 */

export function findDescriptionIssues(description?: string) {
  if (!description) return ['missing description']

  const issues: string[] = []
  if (description.length < MIN_LENGTH)
    issues.push(`${description.length} characters (min ${MIN_LENGTH})`)
  if (description.length > MAX_LENGTH)
    issues.push(`${description.length} characters (max ${MAX_LENGTH})`)
  const tokens = [...description.matchAll(/`([^`]+)`/g)].map(
    (match) => match[1]
  )
  if (tokens.some((token) => BARE_FRAGMENT.test(token)))
    issues.push('bare fragment instead of a complete expression')
  if (CHEATSHEET.test(description)) issues.push('mentions cheatsheet')
  if (CLOSES_SCRIPT.test(description))
    issues.push('contains a closing script tag')
  if (GENERIC_OPENER.test(description)) issues.push('generic opener')
  if (!description.endsWith('.')) issues.push('does not end with a period')
  return issues
}
