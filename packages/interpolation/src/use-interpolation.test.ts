import useInterpolation from './use-interpolation';
import useInterpolationVars from './use-interpolation-vars';
import { renderHook } from '@testing-library/react';

jest.mock('./use-interpolation-vars');
const mockUIV = useInterpolationVars as jest.MockedFunction<typeof useInterpolationVars>;

describe('useInterpolation', () => {
  it('transates interpolation blocks inside a given string', () => {
    mockUIV.mockReturnValue({ foo: 'bar', baz: 'quz' });

    const input = 'The foo is %foo% and the baz is ${baz}';
    const output = 'The foo is bar and the baz is quz';

    const { result } = renderHook(() => useInterpolation(input));
    expect(result.current).toEqual(output);
  });
});
