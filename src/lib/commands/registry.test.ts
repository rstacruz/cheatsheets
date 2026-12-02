import { emptyCurlOptions } from '../curlCommand'
import { getTool, getTools, toolIds } from './registry'
import { curlTool } from './tools/curl'

test('every tool is discoverable by id', () => {
  expect(toolIds).toContain('curl')
  expect(getTool('curl')).toBe(curlTool)
  expect(getTool('constructor')).toBeUndefined()
  expect(getTool('nonexistent')).toBeUndefined()
})

test.each(getTools())('$id has usable metadata', (tool) => {
  expect(tool.sheet).toBe(`/${tool.id}`)
  expect(tool.fields.length).toBeGreaterThan(0)
  expect(tool.flags.length).toBeGreaterThan(0)
  expect(tool.presets.length).toBeGreaterThan(0)
  expect(tool.tasks.length).toBeGreaterThanOrEqual(3)
  expect(new Set(tool.tasks.map((task) => task.slug)).size).toBe(
    tool.tasks.length
  )
  expect(new Set(tool.tasks.map((task) => task.title)).size).toBe(
    tool.tasks.length
  )

  for (const flag of tool.flags) {
    expect(flag.description).toBeTruthy()
    expect(flag.href).toMatch(/^\//)
  }
  for (const task of tool.tasks) {
    expect(task.example).toContain(tool.name)
    expect(task.intro.length).toBeGreaterThan(40)
  }
})

test.each(curlTool.presets)(
  '$id preset builds a command with a URL',
  (preset) => {
    const result = curlTool.build({ ...emptyCurlOptions(), ...preset.state })
    expect(result.command).toContain('curl')
    expect(result.warnings).not.toContain('Add a URL to build a command.')
  }
)
