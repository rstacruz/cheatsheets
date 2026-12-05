import { getTool } from '~/lib/commands/registry'
import { tokenize } from '~/lib/commands/tokenizer'
import type {
  CommandResult,
  Field,
  TokenExplanation
} from '~/lib/commands/types'

export type StateObject = { [key: string]: StateValue }
type StateValue = string | boolean | StateObject | StateValue[]
type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement

const HASH_DELAY = 300
const SHARE_HASH_PREFIX = 'cmd='
const FEEDBACK_DELAY = 2000

export function isStateObject(value: StateValue): value is StateObject {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function asText(value: StateValue | undefined) {
  if (
    value === undefined ||
    value === true ||
    value === false ||
    Array.isArray(value)
  ) {
    return ''
  }
  if (isStateObject(value)) return ''
  return value
}

export function getAtPath(state: StateObject, path: string) {
  let value: StateValue | undefined = state

  for (const part of path.split('.')) {
    if (!isStateObject(value) && !Array.isArray(value)) return undefined
    value = Array.isArray(value) ? value[Number(part)] : value[part]
  }

  return value
}

export function setAtPath(state: StateObject, path: string, value: StateValue) {
  const parts = path.split('.')
  let target = state

  for (const part of parts.slice(0, -1)) {
    const next = target[part]
    if (isStateObject(next)) {
      target = next
    } else {
      const child: StateObject = {}
      target[part] = child
      target = child
    }
  }

  const key = parts.at(-1)
  if (key) target[key] = value
}

export function emptyState(fields: Field[]): StateObject {
  const state: StateObject = {}

  for (const field of fields) {
    if (field.kind === 'custom') continue
    if (field.kind === 'select') {
      setAtPath(state, field.path, field.options[0]?.value ?? '')
    } else if (field.kind === 'repeatable') {
      setAtPath(state, field.path, [])
    } else {
      setAtPath(state, field.path, field.kind === 'checkbox' ? false : '')
    }
  }

  return state
}

export function mergeState(base: StateObject, patch: StateObject): StateObject {
  for (const [key, value] of Object.entries(patch)) {
    const current = base[key]
    if (isStateObject(current) && isStateObject(value)) {
      base[key] = mergeState(current, value)
    } else {
      base[key] = value
    }
  }

  return base
}

function readControl(control: Control): StateValue {
  if (control instanceof HTMLInputElement && control.type === 'checkbox') {
    return control.checked
  }
  return control.value
}

function setupCommandBuilder(root: HTMLElement) {
  const tool = getTool(root.dataset.tool ?? '')
  const status = root.querySelector<HTMLElement>('[data-explain-status]')
  const copyStatus = root.querySelector<HTMLElement>('[data-copy-status]')
  const paste = root.querySelector<HTMLTextAreaElement>('[data-paste-command]')
  if (!tool || !paste) return

  const onSheet =
    location.pathname === tool.sheet ||
    location.pathname === `${tool.sheet}.html`
  let state: StateObject = emptyState(tool.fields)
  let tokens: TokenExplanation[] = []
  let warnings: string[] = []
  let tokensFromPaste = false
  let hashTimer: number | undefined
  let copyTimer: number | undefined

  const controlClass =
    'min-h-12 w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground'

  function repeatField(path: string | undefined) {
    const field = tool?.fields.find(
      (item) => item.path === path && item.kind === 'repeatable'
    )
    return field?.kind === 'repeatable' ? field : undefined
  }

  function readForm() {
    const next = emptyState(tool.fields)

    for (const control of root.querySelectorAll<Control>('[data-field-path]')) {
      const path = control.dataset.fieldPath
      if (path) setAtPath(next, path, readControl(control))
    }

    for (const container of root.querySelectorAll<HTMLElement>(
      '[data-repeat-path]'
    )) {
      const field = repeatField(container.dataset.repeatPath)
      if (!field) continue

      const rows: StateValue[] = []
      for (const row of container.querySelectorAll<HTMLElement>(
        '[data-repeat-row]'
      )) {
        const values: StateObject = {}
        for (const control of row.querySelectorAll<Control>(
          '[data-item-path]'
        )) {
          const path = control.dataset.itemPath
          if (path) values[path] = readControl(control)
        }
        rows.push(values)
      }
      setAtPath(next, field.path, rows)
    }

    return next
  }

  function createRow(
    field: Extract<Field, { kind: 'repeatable' }>,
    index: number
  ) {
    const row = document.createElement('div')
    row.className =
      'grid grid-cols-1 items-end gap-2 min-[481px]:grid-cols-[1fr_1fr_auto]'
    row.dataset.repeatRow = ''
    row.dataset.index = String(index)

    for (const itemField of field.itemFields) {
      const label = document.createElement('label')
      label.className =
        'flex min-w-0 flex-col gap-1 text-xs text-muted-foreground'
      label.append(document.createTextNode(itemField.label))
      const path = `${field.path}.${index}.${itemField.path}`
      const value = getAtPath(state, path)
      const stringValue = asText(value)

      if (itemField.kind === 'select') {
        const select = document.createElement('select')
        select.dataset.itemPath = itemField.path
        select.className = controlClass
        for (const option of itemField.options) {
          const element = document.createElement('option')
          element.value = option.value
          element.textContent = option.label
          select.append(element)
        }
        select.value = stringValue
        label.append(select)
      } else if (itemField.kind === 'checkbox') {
        const checkbox = document.createElement('input')
        checkbox.type = 'checkbox'
        checkbox.dataset.itemPath = itemField.path
        checkbox.checked = value === true
        checkbox.className = 'h-5 w-5 accent-primary'
        label.append(checkbox)
      } else if (itemField.kind === 'text' || itemField.kind === 'textarea') {
        const input = document.createElement('input')
        input.type = 'text'
        input.dataset.itemPath = itemField.path
        input.value = stringValue
        input.className = controlClass
        label.append(input)
      }

      row.append(label)
    }

    const remove = document.createElement('button')
    remove.type = 'button'
    remove.dataset.repeatRemove = String(index)
    remove.textContent = 'Remove'
    remove.setAttribute('aria-label', `Remove ${field.label} row ${index + 1}`)
    remove.className =
      'min-h-12 min-w-12 rounded-md border border-border bg-muted px-3 text-sm'
    row.append(remove)
    return row
  }

  function syncForm() {
    for (const control of root.querySelectorAll<Control>('[data-field-path]')) {
      const path = control.dataset.fieldPath
      if (!path) continue
      const value = getAtPath(state, path)
      if (control instanceof HTMLInputElement && control.type === 'checkbox') {
        control.checked = value === true
      } else {
        control.value = asText(value)
      }
    }

    for (const container of root.querySelectorAll<HTMLElement>(
      '[data-repeat-path]'
    )) {
      const field = repeatField(container.dataset.repeatPath)
      if (!field) continue
      const value = getAtPath(state, field.path)
      const rows = Array.isArray(value) ? value : []
      const fragment = document.createDocumentFragment()
      rows.forEach((_row, index) => {
        fragment.append(createRow(field, index))
      })
      container.replaceChildren(fragment)
    }

    for (const field of tool.fields) {
      if (!field.visibleWhen) continue
      const wrapper = root.querySelector<HTMLElement>(
        `[data-field-wrapper="${field.path}"]`
      )
      if (!wrapper) continue
      const actual = getAtPath(state, field.visibleWhen.path)
      const expected = field.visibleWhen.equals
      wrapper.hidden = Array.isArray(expected)
        ? !expected.includes(String(actual ?? ''))
        : actual !== expected
    }
  }

  function appendWarning(list: HTMLUListElement, text: string) {
    const item = document.createElement('li')
    item.textContent = text
    list.append(item)
  }

  function renderOutput(result: CommandResult) {
    const code = root.querySelector<HTMLElement>('[data-command-code]')
    if (code) code.textContent = result.command
    if (copyStatus) copyStatus.textContent = ''

    const warningList = root.querySelector<HTMLUListElement>('[data-warnings]')
    if (warningList) {
      warningList.replaceChildren()
      const allWarnings = [...new Set([...warnings, ...result.warnings])]
      if (allWarnings.length === 0) {
        appendWarning(warningList, 'none')
      } else {
        for (const warning of allWarnings) appendWarning(warningList, warning)
      }
    }

    const flagList = root.querySelector<HTMLUListElement>('[data-flags]')
    if (flagList) {
      flagList.replaceChildren()
      for (const flag of result.flags) {
        const item = document.createElement('li')
        const link = document.createElement('a')
        link.href = flag.href
        link.textContent = flag.flag
        link.className = 'font-mono underline'
        item.append(link, document.createTextNode(` — ${flag.description}`))
        flagList.append(item)
      }
    }

    const tokenRows =
      root.querySelector<HTMLTableSectionElement>('[data-tokens]')
    if (tokenRows) {
      tokenRows.replaceChildren()
      for (const token of tokens) {
        const row = document.createElement('tr')
        const tokenCell = document.createElement('td')
        tokenCell.className = 'py-1 pr-3 align-top font-mono'
        if (token.href) {
          const link = document.createElement('a')
          link.href = token.href
          link.textContent = token.token
          link.className = 'underline'
          tokenCell.append(link)
        } else {
          tokenCell.textContent = token.token
        }
        const kindCell = document.createElement('td')
        kindCell.className = 'py-1 pr-3 align-top'
        kindCell.textContent = token.kind
        const descriptionCell = document.createElement('td')
        descriptionCell.className = 'py-1 align-top text-muted-foreground'
        descriptionCell.textContent = token.description ?? ''
        row.append(tokenCell, kindCell, descriptionCell)
        tokenRows.append(row)
      }
    }
  }

  function buildAndRender(syncHash = true) {
    const result = tool.build(state as Parameters<typeof tool.build>[0])
    if (!tokensFromPaste) {
      const parsed = tool.parse(tokenize(result.command))
      tokens = parsed.tokens
      warnings = parsed.warnings
    }
    renderOutput(result)
    if (!syncHash) return

    if (hashTimer) window.clearTimeout(hashTimer)
    if (!syncHash || !onSheet) return
    const command = tool.redact(result.command)
    const url = `${location.pathname}#${SHARE_HASH_PREFIX}${encodeURIComponent(command)}`
    hashTimer = window.setTimeout(
      () => history.replaceState(null, '', url),
      HASH_DELAY
    )
  }

  function applyCommand(input: string) {
    const parsed = tool.parse(tokenize(input))
    state = mergeState(emptyState(tool.fields), parsed.state)
    tokens = parsed.tokens
    warnings = parsed.warnings
    tokensFromPaste = true
    syncForm()
    buildAndRender()

    const flagCount = tokens.filter((token) => token.kind === 'flag').length
    const urlCount = parsed.state.url ? 1 : 0
    if (status) {
      status.textContent = `${flagCount} ${flagCount === 1 ? 'flag' : 'flags'}, ${urlCount} URL${urlCount === 1 ? '' : 's'} recognised`
    }
  }

  function onFormChange(event: Event) {
    const target = event.target
    if (
      !(
        target instanceof HTMLInputElement ||
        target instanceof HTMLSelectElement ||
        target instanceof HTMLTextAreaElement
      )
    )
      return
    if (!target.matches('[data-field-path], [data-item-path]')) return

    const next = readForm()
    if (Array.isArray(state.extras)) next.extras = state.extras
    state = next
    tokensFromPaste = false
    if (status) status.textContent = ''
    buildAndRender()
  }

  function onCopy() {
    const code = root.querySelector<HTMLElement>('[data-command-code]')
    const text = code?.textContent ?? ''
    navigator.clipboard.writeText(text).then(
      () => reportCopy('Copied'),
      () => reportCopy('Copy failed')
    )
  }

  function reportCopy(message: string) {
    if (copyTimer) window.clearTimeout(copyTimer)
    if (copyStatus) copyStatus.textContent = message
    copyTimer = window.setTimeout(() => {
      if (copyStatus) copyStatus.textContent = ''
    }, FEEDBACK_DELAY)
  }

  function onClick(event: MouseEvent) {
    const target = event.target
    if (!(target instanceof Element)) return
    const button = target.closest('button')
    if (!button) return

    const presetIndex = button.dataset.preset
    if (presetIndex !== undefined) {
      const preset = tool.presets[Number(presetIndex)]
      if (preset) {
        state = mergeState(emptyState(tool.fields), preset.state)
        tokensFromPaste = false
        if (status) status.textContent = ''
        syncForm()
        buildAndRender()
      }
      return
    }

    if ('explain' in button.dataset) {
      applyCommand(paste.value)
      return
    }

    if ('copy' in button.dataset) {
      void onCopy()
      return
    }

    const addPath = button.dataset.repeatAdd
    if (addPath) {
      const field = repeatField(addPath)
      if (field) {
        const rows = getAtPath(state, field.path)
        const list = Array.isArray(rows) ? [...rows] : []
        list.push(emptyState(field.itemFields))
        setAtPath(state, field.path, list)
        syncForm()
        buildAndRender()
      }
      return
    }

    const removeIndex = button.dataset.repeatRemove
    if (removeIndex !== undefined) {
      const container = button.closest<HTMLElement>('[data-repeat-path]')
      const field = repeatField(container?.dataset.repeatPath)
      if (field) {
        const rows = getAtPath(state, field.path)
        const list = Array.isArray(rows) ? [...rows] : []
        list.splice(Number(removeIndex), 1)
        setAtPath(state, field.path, list)
        syncForm()
        buildAndRender()
      }
    }
  }

  root.addEventListener('input', onFormChange)
  root.addEventListener('change', onFormChange)
  root.addEventListener('click', onClick)

  if (root.dataset.initialCommand) {
    applyCommand(root.dataset.initialCommand)
    return
  }

  state = readForm()
  const hash = onSheet ? location.hash.slice(1) : ''
  if (hash.startsWith(SHARE_HASH_PREFIX)) {
    try {
      applyCommand(decodeURIComponent(hash.slice(SHARE_HASH_PREFIX.length)))
      return
    } catch {
      buildAndRender(false)
      return
    }
  }
  buildAndRender(!hash)
}

export function setupCommandBuilders() {
  for (const root of document.querySelectorAll<HTMLElement>(
    '[data-command-builder]'
  )) {
    setupCommandBuilder(root)
  }
}
