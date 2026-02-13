import { renderHook } from '@testing-library/react';
import useInterpolationVars from './use-interpolation-vars';

describe('useInterpolationVars', () => {
  it('merges data from NSP, form, and phrases', () => {
    const { result } = renderHook(() => useInterpolationVars());
    expect(Object.keys(result.current)).toEqual(['form', 'locale', 'page', 'phrases', 'subject']);
  });

  it('memoizes', () => {
    const { result } = renderHook(() => useInterpolationVars());
    const { result: resultTwo } = renderHook(() => useInterpolationVars());

    expect(result.current).toEqual(resultTwo.current);
  });
});
