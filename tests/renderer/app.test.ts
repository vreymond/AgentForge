// @vitest-environment happy-dom
import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import App from '@/App.vue'
import { version } from '../../package.json'

it('shows the product name, the package version and both labelled workspace panels', () => {
  const app = mount(App)
  expect(app.get('h1').text()).toBe('AgentForge')
  expect(app.get('header').text()).toContain(`v${version}`)

  const labels = app
    .findAll('section')
    .map((section) => app.get(`[id="${section.attributes('aria-labelledby')}"]`).text())
  expect(labels).toEqual(['Agent configuration', 'File preview'])
})
