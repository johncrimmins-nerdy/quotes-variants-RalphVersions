/**
 * This jest file automatically generates snapshot tests for every component added to Storybook!
 * See https://www.npmjs.com/package/@storybook/addon-storyshots
 */

import initStoryshots from '@storybook/addon-storyshots';
import fetchMock from 'jest-fetch-mock';
import path from 'path';
import ReactDOM from 'react-dom';

fetchMock.enableMocks();

jest.mock('@nrdy-marketing-engine/use-media-query', () => ({
  useMediaQuery: () => [true, jest.fn()],
}));

jest.mock('next/headers', () => ({ headers: jest.fn(() => new Headers()) }));

jest.mock('@mui/material/useMediaQuery', () => () => true);

// components that use `dynamic()` to conditionally render child components
// need it mocked to prevent errors
jest.mock('next/dynamic', () => ({
  __esModule: true,
  default: function MockDynamic() {
    return 'vt-dynamic';
  },
}));

// mock react portals to prevent errors from components like MUI Drawer
ReactDOM.createPortal = jest.fn((element) => element);

// mock app router
jest.mock('next/navigation', () => ({
  usePathname: jest.fn(() => '/'),
  useRouter: jest.fn(),
  useSearchParams: jest.fn(() => new URLSearchParams('')),
  useParams: jest.fn(() => ({ slug: [, 'es'] })),
}));

initStoryshots({
  configPath: path.join(__dirname, './.storybook'),
});
