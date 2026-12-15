import { readonly, ref, watchEffect } from 'vue'

export const THEMES = ['light', 'dark', 'system'] as const
export type Theme = (typeof THEMES)[number]

const STORAGE_KEY = 'agentforge.theme'
const systemDark = window.matchMedia('(prefers-color-scheme: dark)')

function readStoredTheme(): Theme {
  const stored = localStorage.getItem(STORAGE_KEY)
  return THEMES.find((theme) => theme === stored) ?? 'system'
}

const theme = ref<Theme>(readStoredTheme())
const systemPrefersDark = ref(systemDark.matches)

systemDark.addEventListener('change', (event) => {
  systemPrefersDark.value = event.matches
})

// Synchronous, so that the first paint already uses the right theme.
watchEffect(
  () => {
    const dark = theme.value === 'dark' || (theme.value === 'system' && systemPrefersDark.value)
    document.documentElement.classList.toggle('dark', dark)
  },
  { flush: 'sync' }
)

function setTheme(value: Theme): void {
  theme.value = value
  localStorage.setItem(STORAGE_KEY, value)
}

export function useTheme() {
  return { theme: readonly(theme), setTheme }
}
