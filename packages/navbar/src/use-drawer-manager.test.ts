import useDrawerManager from './use-drawer-manager';
import { act, renderHook } from '@testing-library/react';

describe('useDrawerManager', () => {
  it('should return the correct initial state', () => {
    const { result } = renderHook(() => useDrawerManager());
    expect(result.current.isDrawerLoaded).toBe(false);
    expect(result.current.isDrawerOpen).toBe(false);
  });

  it('should open the drawer', () => {
    const { result } = renderHook(() => useDrawerManager());
    act(() => result.current.openDrawer());
    expect(result.current.isDrawerOpen).toBe(true);
    expect(result.current.isDrawerLoaded).toBe(true);
  });
});
