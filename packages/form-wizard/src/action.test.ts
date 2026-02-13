import { ActionData } from '../@types/action';
import Action from './action';

describe('Action', () => {
  const step: ActionData = { _modelApiKey: 'action', stepName: 'my_action' };
  const steps = [];
  const formData = {};

  it('is instantiated with ActionData', () => {
    const action = new Action({ step, steps, formData });
    expect(action._modelApiKey).toEqual('action');
    expect(action.steps).toEqual(steps);
    expect(action.step).toEqual(step);
    expect(action.formData).toEqual(formData);
    expect(action.stepName).toEqual(step.stepName);
    expect(action._modelApiKey).toEqual(step._modelApiKey);
  });

  it('needs perform to be implemented', async () => {
    const action = new Action({ step, steps, formData });
    await expect(action.perform()).rejects.toEqual('Action is missing implementation');
  });
});
