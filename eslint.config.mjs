import eslint from '@eslint/js'
import eslintConfigPrettier from 'eslint-config-prettier'

export default [
  {
    ignores: [
      'node_modules/**',
      'dist/**',
      'coverage/**',
      '.pnpm-store/**',
      '**/*.ts',
    ],
  },
  eslint.configs.recommended,
  eslintConfigPrettier,
]
