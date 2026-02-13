import useSearchTakeover from './use-search-takeover';
import { renderHook } from '@testing-library/react';
import { act } from 'react-dom/test-utils';

describe('useSearchTakeover', () => {
  it('provides a searchRef', () => {
    const { result } = renderHook(() => useSearchTakeover());
    expect(result.current.searchRef).toBeDefined();
  });

  it('it takes over if the screen is small and we are focused on the search box', () => {
    const { result } = renderHook(() => useSearchTakeover());
    expect(result.current.showSearchTakeover).toBe(false);

    Object.defineProperty(document, 'activeElement', {
      configurable: true,
      value: result.current.searchRef.current,
    });

    Object.defineProperty(window, 'innerWidth', {
      configurable: true,
      value: 300,
    });

    act(() => result.current.checkSearchTakeover());
    expect(result.current.showSearchTakeover).toBe(true);
  });
});
