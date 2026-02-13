/**
 * Default eslint base configuration that can be extended by apps/packages
 * in the monorepo
 * @see https://github.com/belgattitude/nextjs-monorepo-example/blob/main/docs/about-linters.md
 */

module.exports = {
  env: {
    browser: true,
    commonjs: true,
    es6: true,
    node: true,
  },
  extends: ['next', 'prettier'],
  ignorePatterns: ['**/node_modules', '**/.cache', 'build', '**/.next', '**/*--raw.js', '**/public', '**/storybook-static'],
  plugins: ['@typescript-eslint', 'typescript-sort-keys'],
  rules: {
    '@next/next/no-html-link-for-pages': 'off',
    '@typescript-eslint/no-unused-vars': [
      'warn',
      {
        args: 'none',
        argsIgnorePattern: '^_',
        caughtErrorsIgnorePattern: '^_',
        vars: 'all',
        varsIgnorePattern: '^_',
      },
    ],
    complexity: ['error', 12],
    // disabled because react-datocms/Image extracts alt from data
    'jsx-a11y/alt-text': 'off',
    'max-lines': [
      'error',
      {
        max: 450,
        skipBlankLines: true,
        skipComments: true,
      },
    ],
    'max-statements': ['error', 50],
    'new-cap': 'off',
    'no-case-declarations': 'warn',
    'no-console': ['error', { allow: ["warn", "error", "debug"] }],
    'no-debugger': 'warn',
    'no-prototype-builtins': 'off',
    'no-underscore-dangle': 'off',
    'no-unused-vars': 'off',
    'no-use-before-define': 'off',
    'no-useless-constructor': 'error',
    'no-useless-return': 'error',
    'one-var': [
      'error',
      {
        const: 'never',
        let: 'never',
        var: 'never',
      },
    ],
    'react/jsx-key': 'off',
    'react/jsx-no-undef': 'warn',
    'react/jsx-pascal-case': 'off',
    'react/jsx-sort-props': [
      'error',
      {
        ignoreCase: true,
      },
    ],
    'react/jsx-uses-react': 'warn',
    'react/jsx-uses-vars': 'warn',
    'react/no-typos': 'off',
    'react-hooks/exhaustive-deps': 'warn',
    'react-hooks/rules-of-hooks': 'error',
    semi: ['warn', 'always'],
    'sort-imports': [
      'error',
      {
        allowSeparatedGroups: true,
        ignoreDeclarationSort: true,
      },
    ],
    'sort-keys': [
      'warn',
      'asc',
      {
        allowLineSeparatedGroups: true,
        caseSensitive: true,
        natural: true,
      },
    ],
    strict: 'off',
    'typescript-sort-keys/interface': 'error',
    'typescript-sort-keys/string-enum': 'error',
  },
  settings: {
    next: {
      rootDir: '@nrdy-marketing-engine/*',
    },
  },
};
