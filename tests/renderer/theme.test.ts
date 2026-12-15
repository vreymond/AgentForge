// @vitest-environment happy-dom
import { mount } from '@vue/test-utils'
import { beforeEach, expect, it, vi } from 'vitest'

let systemDark: EventTarget & { matches: boolean }

async function mountSwitch() {
  const { default: ThemeSwitch } = await import('@/components/ThemeSwitch.vue')
  return mount(ThemeSwitch)
}

const isDark = () => document.documentElement.classList.contains('dark')

beforeEach(() => {
  vi.resetModules()
  localStorage.clear()
  document.documentElement.className = ''
  systemDark = Object.assign(new EventTarget(), { matches: false })
  vi.spyOn(window, 'matchMedia').mockReturnValue(systemDark as MediaQueryList)
})

it('follows the system theme by default, including live changes', async () => {
  const wrapper = await mountSwitch()
  expect(wrapper.get('[aria-pressed="true"]').attributes('aria-label')).toBe('System theme')
  expect(isDark()).toBe(false)

  systemDark.dispatchEvent(Object.assign(new Event('change'), { matches: true }))
  expect(isDark()).toBe(true)
})

it('applies and remembers an explicit choice', async () => {
  const wrapper = await mountSwitch()
  await wrapper.get('[aria-label="Dark theme"]').trigger('click')
  expect(isDark()).toBe(true)
  expect(wrapper.get('[aria-pressed="true"]').attributes('aria-label')).toBe('Dark theme')

  vi.resetModules()
  const reloaded = await mountSwitch()
  expect(reloaded.get('[aria-pressed="true"]').attributes('aria-label')).toBe('Dark theme')
})

it('ignores an invalid stored value', async () => {
  localStorage.setItem('agentforge.theme', 'neon')
  const wrapper = await mountSwitch()
  expect(wrapper.get('[aria-pressed="true"]').attributes('aria-label')).toBe('System theme')
})
