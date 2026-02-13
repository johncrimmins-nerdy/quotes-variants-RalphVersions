import { renderHook } from '@testing-library/react';
import useUpdateStepper from '.';
import { SET_STEP, SET_TOTAL_STEPS } from '../../events';

describe('useStepperLayout', () => {
  it('can set the initial total steps and initial step', () => {
    const setStepCallback = jest.fn();
    const setTotalStepsCallback = jest.fn();
    window.addEventListener(SET_STEP, setStepCallback);
    window.addEventListener(SET_TOTAL_STEPS, setTotalStepsCallback);

    renderHook(() => useUpdateStepper(3, 1));

    expect(setStepCallback).toHaveBeenCalledWith(expect.objectContaining({ detail: 1 }));
    expect(setTotalStepsCallback).toHaveBeenCalledWith(expect.objectContaining({ detail: 3 }));
  });

  it('can change the values', () => {
    const setStepCallback = jest.fn();
    const setTotalStepsCallback = jest.fn();
    window.addEventListener(SET_STEP, setStepCallback);
    window.addEventListener(SET_TOTAL_STEPS, setTotalStepsCallback);

    const { result } = renderHook(() => useUpdateStepper());
    expect(setStepCallback).not.toHaveBeenCalled();
    expect(setTotalStepsCallback).not.toHaveBeenCalled();

    result.current.setStep(2);
    expect(setStepCallback).toHaveBeenCalledWith(expect.objectContaining({ detail: 2 }));

    result.current.setTotalSteps(3);
    expect(setTotalStepsCallback).toHaveBeenCalledWith(expect.objectContaining({ detail: 3 }));
  });
});
