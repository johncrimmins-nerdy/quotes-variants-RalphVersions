import { renderHook } from '@testing-library/react';
import useInsensitiveSearchParams from './use-insensitive-search-params';

jest.mock('next/navigation', () => ({
  useSearchParams: jest.fn(() => new URLSearchParams('?catalogItemId=1&q=2')),
}));

describe('useInsensitiveSearchParams', () => {
  it('returns insensitive search params', () => {
    const { result } = renderHook(() => useInsensitiveSearchParams());
    const searchParams = result.current;

    expect(searchParams.get('catalogitemid')).toEqual('1');
    expect(searchParams.get('Q')).toEqual('2');
  });
});
