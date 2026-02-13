import { act, renderHook, waitFor } from '@testing-library/react';
import useStepperValues from '.';
import { SET_STEP, SET_TOTAL_STEPS } from '../../events';

describe('useStepperValues', () => {
  it('can set the initial total steps and initial step', () => {
    const { result } = renderHook(() => useStepperValues({ initialStep: 1, initialTotalSteps: 3 }));
    expect(result.current.step).toBe(1);
    expect(result.current.totalSteps).toBe(3);
  });

  it('allows change through event', () => {
    const { result } = renderHook(() => useStepperValues());
    expect(result.current.step).toBe(0);
    expect(result.current.totalSteps).toBe(1);

    act(() => window.dispatchEvent(new CustomEvent(SET_STEP, { detail: 2 })));
    expect(result.current.step).toBe(2);

    act(() => window.dispatchEvent(new CustomEvent(SET_TOTAL_STEPS, { detail: 3 })));
    expect(result.current.totalSteps).toBe(3);
  });

  it('allows change through props', async () => {
    const { result, rerender } = renderHook((props) => useStepperValues(props));
    expect(result.current.step).toBe(0);
    expect(result.current.totalSteps).toBe(1);

    act(() => rerender({ initialStep: 2, initialTotalSteps: 3 }));
    await waitFor(() => expect(result.current.step).toBe(2));
    await waitFor(() => expect(result.current.totalSteps).toBe(3));
  });
});
