import { isAbsolute, join, normalize, relative } from 'node:path'

export const APP_SCHEME = 'app'
export const APP_ORIGIN = `${APP_SCHEME}://agentforge`

export const CONTENT_SECURITY_POLICY = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'"
].join('; ')

/** Maps an app:// URL to a file inside root, or returns null when it is not allowed. */
export function resolveAppFile(root: string, requestUrl: string): string | null {
  let url: URL
  let pathname: string
  try {
    url = new URL(requestUrl)
    pathname = decodeURIComponent(url.pathname)
  } catch {
    return null
  }
  if (url.protocol !== `${APP_SCHEME}:` || url.host !== 'agentforge') return null
  if (pathname.includes('\0') || pathname.includes('\\')) return null

  const file = normalize(join(root, pathname === '/' ? 'index.html' : pathname))
  const fromRoot = relative(root, file)
  if (fromRoot === '' || fromRoot.startsWith('..') || isAbsolute(fromRoot)) return null
  return file
}

/** Tells whether a page URL belongs to the application itself. */
export function isTrustedUrl(url: string, devServerUrl?: string): boolean {
  try {
    const parsed = new URL(url)
    if (`${parsed.protocol}//${parsed.host}` === APP_ORIGIN) return true
    return devServerUrl !== undefined && parsed.origin === new URL(devServerUrl).origin
  } catch {
    return false
  }
}
