import { defineConfig, globalIgnores } from 'eslint/config'
import js from '@eslint/js'
import nextVitals from 'eslint-config-next/core-web-vitals'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import sonarjs from 'eslint-plugin-sonarjs'
import prettier from 'eslint-config-prettier/flat'

export default defineConfig([
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),

  // ESLint core recommended rules
  js.configs.recommended,

  // Next.js official config: React, React Hooks, import, jsx-a11y and Core Web Vitals rules
  ...nextVitals,

  // Stricter accessibility checks (plugin is already registered by eslint-config-next)
  {
    name: 'project/jsx-a11y-strict',
    rules: jsxA11y.flatConfigs.strict.rules,
  },

  // SonarJS: bug detection and code smell rules (same rules as SonarQube / SonarCloud)
  sonarjs.configs.recommended,

  // Project specific rules
  {
    name: 'project/rules',
    rules: {
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-unused-vars': 'warn',
      'prefer-template': 'error',
      // Duplicates core no-unused-vars
      'sonarjs/no-unused-vars': 'off',
      // If this triggers on custom form components, add them here.
      // See https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/blob/main/docs/rules/label-has-associated-control.md
      'jsx-a11y/label-has-associated-control': [
        'error',
        { controlComponents: ['Input'] },
      ],
    },
  },

  // Must be last: turns off rules that conflict with Prettier formatting
  prettier,
])
