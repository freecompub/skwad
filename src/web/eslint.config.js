import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import cleanArchitecture from './eslint/clean-architecture.js'

export default [
  { ignores: ['dist/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...cleanArchitecture({ root: 'src' }),
]
