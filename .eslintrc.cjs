/* eslint-env node */
module.exports = {
  root: true,
  ignorePatterns: ['postcss.config.js'],
  plugins: ['tailwindcss', 'react', 'react-hooks', '@typescript-eslint', 'import'],
  extends: [
    'eslint:recommended',
    'next/core-web-vitals',
    'plugin:tailwindcss/recommended',
    'plugin:@typescript-eslint/recommended-type-checked',
    'plugin:import/recommended',
  ],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    project: true,
    tsconfigRootDir: __dirname,
  },
  settings: {
    tailwindcss: {
      whitelist: ['no-scrollbar', 'centered', 'local-centers-border-rule'],
      classRegex: '^class(Name)?$|.+Class(es)?$',
    },
  },
  rules: {
    'react-hooks/exhaustive-deps': 'off',
    'tailwindcss/no-custom-classname': 'off',
    '@typescript-eslint/no-redundant-type-constituents': 'off',
    '@typescript-eslint/no-unnecessary-type-assertion': 'off',
    '@typescript-eslint/no-empty-object-type': 'off',
    '@typescript-eslint/no-unsafe-member-access': 'off',
    '@typescript-eslint/no-unsafe-assignment': 'off',
    // Temporarily disable tailwind warnings during migration
    'tailwindcss/classnames-order': 'off',
    'tailwindcss/enforces-shorthand': 'off',
    'tailwindcss/migration-from-tailwind-2': 'off',
    'tailwindcss/no-unnecessary-arbitrary-value': 'off',

    // Disable image element warning if needed
    '@next/next/no-img-element': 'off',

    // Keep the critical TypeScript errors enabled
    '@typescript-eslint/no-unsafe-return': 'error',
    '@typescript-eslint/no-floating-promises': 'error',
    'react/no-unescaped-entities': 'error',
    '@typescript-eslint/no-misused-promises': [
      'error',
      {
        checksVoidReturn: false,
      },
    ],
    '@typescript-eslint/no-unsafe-call': 'off',
    'import/order': [
      'error',
      {
        'newlines-between': 'always-and-inside-groups',
        groups: ['type', 'object', 'builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
        pathGroups: [
          {
            pattern: 'next/**',
            group: 'builtin',
            position: 'before',
          },
          {
            pattern: 'react',
            group: 'builtin',
            position: 'before',
          },
        ],
      },
    ],
  },
  overrides: [
    {
      files: ['src/**/*.tsx', 'src/**/*.ts'],
      excludedFiles: ['**/*.stories.*'],
      // rules: {
      //   'import/no-default-export': 'error',
      // },
    },
  ],
};
