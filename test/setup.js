import '@testing-library/jest-dom';
import path from 'path';

// The .env.test file contains all environment variables for the Jest test environment.
require('dotenv').config({ path: path.resolve(__dirname, '../.env.test') });

const fetch = require('jest-fetch-mock');

global.scrollTo = jest.fn();
global.console.warn = jest.fn(); // silence noisy warnings

// JSDom does not implement this and an error is thrown from jest-axe because of it
const { getComputedStyle } = global;
global.getComputedStyle = (elt) => getComputedStyle(elt);

beforeEach(() => {
  fetch.enableMocks();
});

afterEach(() => {
  fetch.resetMocks();

  // clear all mocks
  jest.restoreAllMocks();

  // start with a fresh document and no event listeners
  document.innerHTML = '<head></head><body></body>';
});

jest.mock('next/dynamic', () => ({
  __esModule: true,
  default: jest.fn().mockImplementation((...props) => {
    const dynamicModule = jest.requireActual('next/dynamic');
    const dynamicActualComp = dynamicModule.default;
    const RequiredComponent = dynamicActualComp(props[0]);
    RequiredComponent.preload ? RequiredComponent.preload() : RequiredComponent.render.preload();
    return RequiredComponent;
  }),
}));

jest.mock('react', function () {
  const testCache = function (func) {
    return func;
  };
  const originalModule = jest.requireActual('react');
  return {
    ...originalModule,
    cache: testCache,
  };
});
