import eslint from '@eslint/js'
import typescriptEslint from 'typescript-eslint'
import eslintConfigPrettier from 'eslint-config-prettier'

export default [
  {
    ignores: [
      '**/node_modules/**',
      '**/dist/**',
      '**/coverage/**',
      '**/.pnpm-store/**',
    ],
  },
  eslint.configs.recommended,
  ...typescriptEslint.configs.recommended,
  eslintConfigPrettier,
]
