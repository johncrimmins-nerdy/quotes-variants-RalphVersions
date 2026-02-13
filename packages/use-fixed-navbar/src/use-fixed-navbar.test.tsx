import useFixedNavbar from './use-fixed-navbar';
import { renderHook } from '@testing-library/react';

describe('UseFixedNavbar', () => {
  it('returns false if height is out of fixed range', () => {
    window.innerHeight = 500;
    window.innerWidth = 1281;
    const { result } = renderHook(() => useFixedNavbar());
    expect(result.current).toEqual(false);
  });

  it('return true if both are in fixed range upper bound', () => {
    window.innerHeight = 677;
    window.innerWidth = 1281;
    const { result } = renderHook(() => useFixedNavbar());

    expect(result.current).toEqual(true);
  });

  it('returns true if width alone is in fixed range lower bound', () => {
    window.innerHeight = 1200;
    window.innerWidth = 1279;
    const { result } = renderHook(() => useFixedNavbar());

    expect(result.current).toEqual(true);
  });
});
