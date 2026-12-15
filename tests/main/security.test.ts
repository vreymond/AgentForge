import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { CONTENT_SECURITY_POLICY, isTrustedUrl, resolveAppFile } from '../../src/main/security'

const root = resolve('renderer-root')

describe('resolveAppFile', () => {
  it('maps the root URL and assets to files inside the root', () => {
    expect(resolveAppFile(root, 'app://agentforge/')).toBe(join(root, 'index.html'))
    expect(resolveAppFile(root, 'app://agentforge/assets/a.js')).toBe(join(root, 'assets', 'a.js'))
  })

  it.each([
    'app://agentforge/..%2f..%2fsecret',
    'app://agentforge/..%5c..%5csecret',
    'app://agentforge/%00',
    'app://agentforge/%E0%A4%A',
    'app://other/index.html',
    'file:///etc/passwd',
    'not a url'
  ])('rejects %s', (url) => {
    expect(resolveAppFile(root, url)).toBeNull()
  })
})

describe('isTrustedUrl', () => {
  it('accepts only the application and the configured dev server', () => {
    expect(isTrustedUrl('app://agentforge/index.html')).toBe(true)
    expect(isTrustedUrl('http://localhost:5173/', 'http://localhost:5173')).toBe(true)
    expect(isTrustedUrl('http://localhost:5173/')).toBe(false)
    expect(isTrustedUrl('app://evil/')).toBe(false)
    expect(isTrustedUrl('https://example.com/', 'http://localhost:5173')).toBe(false)
    expect(isTrustedUrl('')).toBe(false)
  })
})

it('does not allow inline or remote scripts', () => {
  expect(CONTENT_SECURITY_POLICY).toContain("script-src 'self';")
  expect(CONTENT_SECURITY_POLICY).not.toMatch(/unsafe|https?:/)
})
