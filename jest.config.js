/*
 * For a detailed explanation regarding each configuration property and type check, visit:
 * https://jestjs.io/docs/configuration
 */

const path = require('path');

module.exports = {
  clearMocks: true,
  // Configure coverage reporting
  collectCoverage: true,
  collectCoverageFrom: [
    './**/*.[jt]s?(x)',
    '!./**/instrumentation.ts',
    '!./**/track.ts',
    '!./**/(pages|.next|storybook-static)/**', // ignore Next files
    '!./**/(node_modules|vendor)/**', // ignore node modules and vendor files
    '!./**/(test|spec)/**', // ignore spec tests and helpers
    '!./**/(coverage|playwright-report)/**', // ignore report files
    '!./**/(*.config|.eslintrc|newrelic).[jt]s?(x)', // ignore config files
    '!./**/.storybook/**', // ignore storybook configuration
    '!./**/*.stories.*', // ignore storybook docs
    '!./**/.next/**', // ignore next compiled site
    '!./**/@types/**', // ignore types
    '!./**/screenshots/**', // ignore screenshot tests
    '!./**/*--raw.js', // ignore raw files
    '!./src/(add-component|add-package|add-file|add-folder|cli|ask).ts', // ignore root-level src
    '!./**/*.css.[jt]s', // ignore Vanilla Extract files
  ],
  coverageDirectory: 'coverage',
  coverageReporters: process.env.CI ? [['lcov']] : [['text', { skipFull: true }], ['lcov']],
  coverageThreshold: {
    global: {
      functions: 90,
      lines: 100,
      statements: 95,
    },
  },
  moduleNameMapper: {
    // priority asset mocks
    '^(.+)\\.svg\\?svgr$': path.join(__dirname, '__mocks__/svg.js'),

    // asset mocks
    '\\.(jpg|ico|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$':
      path.join(__dirname, '__mocks__/asset.js'),

    // regular module mappings
    '@nrdy-marketing-engine/(.*)': path.join(__dirname, '/packages/$1'),
    '@test/(.*)': path.join(__dirname, '/test/$1'),

    // loader overrides
    '^!!raw-loader!(.+)$': '$1',

    // specific file redirects
    'react-markdown': path.join(
      path.dirname(require.resolve('react-markdown')),
      'react-markdown.min.js'
    ),
    'react-international-phone/style\\.css$': path.join(__dirname, '__mocks__/css.js'),
    'swiper/css': path.join(__dirname, 'node_modules/swiper/swiper.min.css'),
    uuid: require.resolve('uuid'),
  },
  roots: ['<rootDir>', __dirname],
  setupFilesAfterEnv: [path.join(__dirname, 'test/setup.js')],
  testEnvironment: 'jest-environment-jsdom',
  testMatch: ['<rootDir>/**/*.test.[jt]s?(x)'],
  testTimeout: 10000,
  transform: {
    '\\.css(\\.(t|j)s)?$': '@vanilla-extract/jest-transform',
    '\\.html$': path.join(__dirname, 'test/jest-raw-loader.js'),
    '\\.m?(t|j)sx?$': ['@swc/jest', { configFile: path.join(__dirname, '.swcrc') }],
    '\\.ya?ml$': 'jest-transform-yaml',
    '^!!raw-loader!': path.join(__dirname, 'test/jest-raw-loader.js'),
  },
  transformIgnorePatterns: [
    'node_modules/(?!(@nrdy-marketing-engine|swiper|swiper/react|ssr-window|dom7|@s-libs|@blueshift-ui)/)',
  ],
};
