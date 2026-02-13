import * as events from '.';

describe('events', () => {
  it('exports the correct events', () => {
    expect(events.SET_STEP).toBe('nme.stepper.setStep');
    expect(events.SET_TOTAL_STEPS).toBe('nme.stepper.setTotalSteps');
  });
});
