// @vitest-environment happy-dom
import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import { Button } from '@/components/ui/button'

it('renders a non-submitting button and lets callers override classes', () => {
  const button = mount(Button, { props: { class: 'h-12' }, slots: { default: 'Save' } })
  expect(button.element.tagName).toBe('BUTTON')
  expect(button.attributes('type')).toBe('button')
  expect(button.classes()).toContain('h-12')
  expect(button.classes()).not.toContain('h-9')
})
