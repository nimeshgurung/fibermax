import js from '@eslint/js';
import eslintReact from '@eslint-react/eslint-plugin';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const RAW_TOUCHABLES = [
  'Pressable',
  'TouchableOpacity',
  'TouchableHighlight',
  'TouchableWithoutFeedback',
];
const RAW_COLOUR = /^(#[0-9a-fA-F]{3,8}|rgba?\(|hsla?\()/;

export default tseslint.config(
  {
    ignores: [
      '**/node_modules/**',
      '**/dist/**',
      '**/.expo/**',
      '**/.wrangler/**',
      'prototype/**',
      '.fallow/**',
      '.claude/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.strictTypeChecked,
  ...tseslint.configs.stylisticTypeChecked,
  eslintReact.configs['recommended-typescript'],
  {
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
      globals: { ...globals.node },
    },
    plugins: { 'react-hooks': reactHooks },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'max-lines': ['error', { max: 400, skipBlankLines: false, skipComments: false }],
      'max-lines-per-function': ['error', { max: 80, skipBlankLines: true }],
      complexity: ['error', 12],
      'max-depth': ['error', 3],
      'max-params': ['error', 4],
      'no-console': ['error', { allow: ['error', 'log'] }],
      'no-restricted-syntax': [
        'error',
        {
          selector: `Literal[value=${RAW_COLOUR}]`,
          message: 'Use a colour token from the design system.',
        },
        {
          selector: "FunctionDeclaration[body.body.0.directive='worklet'] > AssignmentPattern",
          message:
            'Worklets do not capture values used in default parameters. Make the parameter optional and fill it in the body.',
        },
      ],
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      '@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
      '@typescript-eslint/no-non-null-assertion': 'error',
    },
  },
  {
    files: ['apps/**/*.tsx', 'packages/design-system/src/components/**/*.tsx'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'react-native',
              importNames: [...RAW_TOUCHABLES, 'Text', 'Button', 'Switch'],
              message: 'Use the design-system primitives and components.',
            },
          ],
          patterns: [
            {
              group: ['@fibermax/design-system/*'],
              message: 'Import from the design-system entry, not its internals.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['apps/marketing/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: '@fibermax/design-system',
              message: 'Marketing renders on the web: import @fibermax/design-system/tokens.',
            },
            { name: 'react-native', message: 'Marketing renders with Remotion on the web.' },
          ],
          patterns: [
            {
              group: ['@fibermax/design-system/*', '!@fibermax/design-system/tokens'],
              message: 'Only the design-system tokens are shared with marketing.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['apps/landing/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: '@fibermax/design-system',
              message: 'The landing page is a web page: import @fibermax/design-system/tokens.',
            },
            { name: 'react-native', message: 'The landing page renders with React DOM.' },
          ],
          patterns: [
            {
              group: ['@fibermax/design-system/*', '!@fibermax/design-system/tokens'],
              message: 'Only the design-system tokens are shared with the landing page.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['apps/marketing-assets/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: '@fibermax/design-system',
              message: 'The assets gallery is a web page: import @fibermax/design-system/tokens.',
            },
            { name: 'react-native', message: 'The assets gallery renders with React DOM.' },
          ],
          patterns: [
            {
              group: ['@fibermax/design-system/*', '!@fibermax/design-system/tokens'],
              message: 'Only the design-system tokens are shared with the assets gallery.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['packages/design-system/src/tokens/**'],
    rules: { 'no-restricted-syntax': 'off' },
  },
  {
    files: ['**/*.test.ts', '**/*.test.tsx'],
    rules: { 'max-lines-per-function': 'off', 'no-restricted-syntax': 'off' },
  },
  {
    files: ['**/*.{js,mjs,cjs}'],
    ...tseslint.configs.disableTypeChecked,
  },
);
