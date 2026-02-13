import useDrawer from './use-drawer';
import { act, renderHook } from '@testing-library/react';

describe('useDrawer', () => {
  it('can open and close the drawer', () => {
    const { result } = renderHook(() => useDrawer());
    expect(result.current.isDrawerOpen).toBe(false);

    act(() => result.current.openDrawer());
    expect(result.current.isDrawerOpen).toBe(true);

    act(() => result.current.closeDrawer());
    expect(result.current.isDrawerOpen).toBe(false);
  });
});
