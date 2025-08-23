import antfu from '@antfu/eslint-config'
import oxlint from 'eslint-plugin-oxlint'

export default antfu(
  {
    vue: true,
  },
  {
    rules: {
      'import/consistent-type-specifier-style': ['error'],
      'perfectionist/sort-imports': ['error', {
        newlinesBetween: 'always',
      }],
    },
  },
  ...oxlint.buildFromOxlintConfigFile('./.oxlintrc.json'),
)
