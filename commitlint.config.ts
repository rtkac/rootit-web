import { RuleConfigSeverity, type UserConfig } from '@commitlint/types'

// Conventional Commits: <type>(<scope>): <subject>
// Example: feat(demo): add swipe between tabs
const types = ['build', 'chore', 'ci', 'docs', 'feat', 'fix', 'perf', 'refactor', 'revert', 'style', 'test']

// Website areas. Scope is optional; add a new one here when a new area appears.
const scopes = [
  'home', // landing page sections
  'demo', // phone demo of the app
  'shop', // plant shop section
  'legal', // privacy and terms
  'i18n', // translations
  'seo',
  'ui', // shared components and styles
  'deps',
  'config',
  'release',
]

const config: UserConfig = {
  extends: ['@commitlint/config-conventional'],
  helpUrl:
    'https://www.conventionalcommits.org/ (see commitlint.config.ts for types and scopes, e.g. "feat(demo): add swipe between tabs")',
  rules: {
    'type-enum': [RuleConfigSeverity.Error, 'always', types],
    'scope-enum': [RuleConfigSeverity.Error, 'always', scopes],
    'header-max-length': [RuleConfigSeverity.Error, 'always', 100],
    'body-max-line-length': [RuleConfigSeverity.Warning, 'always', 100],
    'footer-max-line-length': [RuleConfigSeverity.Warning, 'always', 100],
  },
}

export default config
