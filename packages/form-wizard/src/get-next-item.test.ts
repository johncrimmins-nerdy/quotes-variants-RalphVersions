import { StepData } from '../@types/step-data';
import getNextItem from './get-next-item';

describe('getNextItem', () => {
  const steps: StepData[] = [
    { _modelApiKey: 'panel_multiple_choice', stepName: '0' },
    { _modelApiKey: 'panel_multiple_choice', stepName: '1' },
    { _modelApiKey: 'action_goto', stepName: '2' },
    { _modelApiKey: 'panel_multiple_choice', stepName: '3' },
  ];

  it('gets the first step if no current step', () => {
    expect(getNextItem(steps).stepName).toEqual('0');
  });

  it('gets the next step if current step given', () => {
    expect(getNextItem(steps, steps[0]).stepName).toEqual('1');
    expect(getNextItem(steps, getNextItem(steps, steps[0])).stepName).toEqual('2');
  });

  it('returns nothing if already on last step', () => {
    expect(getNextItem(steps, steps[3])).toBeUndefined();
  });
});
