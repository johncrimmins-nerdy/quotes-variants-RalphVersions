import '@testing-library/jest-dom';
import { getByTestId, render, waitFor } from '@testing-library/react';
import useMediaQuery from './use-media-query';
import { act } from 'react-dom/test-utils';
import { screens } from '@nrdy-marketing-engine/theming';

let events;
let matches;

beforeEach(() => {
  events = {};
  matches = false;

  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: jest.fn().mockImplementation((query) => ({
      matches,
      media: query,
      onchange: null,
      addEventListener: jest.fn().mockImplementation((eventName, callback) => {
        events[eventName] = callback;
      }),
      removeEventListener: jest.fn().mockImplementation((eventName) => {
        delete events[eventName];
      }),
      dispatchEvent: jest.fn(),
    })),
  });
});

function getHookResult() {
  function UseMediaQuery() {
    const [result] = useMediaQuery(screens.xl, false);
    return <div data-testid="result">{JSON.stringify(result)}</div>;
  }

  const { container } = render(<UseMediaQuery />);
  return getByTestId(container, 'result').textContent === 'true';
}

describe('useMediaQuery', () => {
  describe('uses xl as default minWidth and true for mobileDefault', () => {
    it('returns false when matches is false', () => {
      matches = false;
      const result = getHookResult();
      expect(result).toEqual(false);
    });
  });

  describe('uses xl as default minWidth and true for mobileDefault', () => {
    it('returns true when matches is true', () => {
      matches = true;
      const result = getHookResult();
      expect(result).toEqual(true);
    });
  });

  it('listens for changes', async () => {
    function UseMediaQuery() {
      const [result] = useMediaQuery('1200px');
      return <div data-testid="result">{JSON.stringify(result)}</div>;
    }

    matches = false;
    const { container } = render(<UseMediaQuery />);

    act(() => events['change']({ matches: true }));
    await waitFor(() => getByTestId(container, 'result').textContent === 'true');

    act(() => events['change']({ matches: false }));
    await waitFor(() => getByTestId(container, 'result').textContent === 'false');
  });
});
