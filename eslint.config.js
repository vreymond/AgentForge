import js from '@eslint/js'
import prettier from 'eslint-config-prettier'
import vue from 'eslint-plugin-vue'
import ts from 'typescript-eslint'

export default ts.config(
  { ignores: ['out/', 'dist/', 'node_modules/'] },
  js.configs.recommended,
  ...ts.configs.recommended,
  ...vue.configs['flat/recommended'],
  {
    files: ['**/*.vue'],
    languageOptions: { parserOptions: { parser: ts.parser } },
    // TypeScript already reports undefined names.
    rules: { 'no-undef': 'off' }
  },
  {
    // Generated shadcn-vue components use single-word names such as Button.
    files: ['src/renderer/src/components/ui/**/*.vue', 'src/renderer/src/App.vue'],
    rules: { 'vue/multi-word-component-names': 'off', 'vue/require-default-prop': 'off' }
  },
  {
    files: ['src/shared/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['electron', 'electron/*', 'vue', 'node:*', 'fs', 'path', 'os'],
              message: 'src/shared must not depend on Electron, Vue or Node.js.'
            }
          ]
        }
      ]
    }
  },
  prettier
)
