import tsParser from '@typescript-eslint/parser';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import boundaries from 'eslint-plugin-boundaries';

export default [
  {
    ignores: ['node_modules/**', 'dist/**', 'web-build/**', 'android/**', 'ios/**'],
  },
  {
    files: ['src/**/*.ts', 'src/**/*.tsx'],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        project: ['./tsconfig.json'],
        tsconfigRootDir: import.meta.dirname,
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
    },
    plugins: {
      '@typescript-eslint': tsPlugin,
      boundaries,
    },
    settings: {
      'boundaries/elements': [
        { type: 'shared', pattern: 'src/shared/**' },
        { type: 'contracts', pattern: 'src/shared/contracts/**' },
        { type: 'entities', pattern: 'src/entities/**' },
        { type: 'features', pattern: 'src/features/**' },
        { type: 'infrastructure', pattern: 'src/infrastructure/**' },
        { type: 'application', pattern: 'src/application/**' },
        { type: 'widgets', pattern: 'src/widgets/**' },
      ],
      'boundaries/ignore': ['**/*.test.*', '**/*.spec.*', '**/*.d.ts'],
    },
    rules: {
      ...tsPlugin.configs.recommended.rules,
      '@typescript-eslint/no-namespace': 'off',

      'boundaries/no-unknown-files': 'off',
      'boundaries/no-unknown': 'off',
      'boundaries/element-types': [
        'error',
        {
          default: 'disallow',
          rules: [
            { from: ['shared', 'contracts'], allow: ['shared', 'contracts'] },
            { from: ['entities'], allow: ['shared', 'contracts', 'entities'] },
            { from: ['features'], allow: ['shared', 'contracts', 'entities', 'features', 'infrastructure'] },
            { from: ['widgets'], allow: ['shared', 'contracts', 'entities', 'features', 'widgets'] },
            { from: ['infrastructure'], allow: ['shared', 'contracts', 'entities', 'infrastructure'] },
            {
              from: ['application'],
              allow: ['shared', 'contracts', 'entities', 'features', 'widgets', 'infrastructure', 'application'],
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/features/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@features/*'],
              message: 'Features must not depend on other features.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/features/**/ui/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@infrastructure/*'],
              message: 'UI must not import infrastructure.',
            },
          ],
        },
      ],
    },
  },
];

