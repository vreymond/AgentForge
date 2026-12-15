import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'
import manifest from './package.json' with { type: 'json' }

export default defineConfig({
  plugins: [vue()],
  define: { __APP_VERSION__: JSON.stringify(manifest.version) },
  resolve: {
    alias: { '@': resolve('src/renderer/src'), '@shared': resolve('src/shared') }
  },
  test: { include: ['tests/**/*.test.ts'] }
})
