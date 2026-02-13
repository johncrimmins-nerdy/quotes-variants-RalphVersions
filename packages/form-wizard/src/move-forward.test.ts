import { StepData } from '../@types/step-data';
import { isPanel } from './panel';
import moveForward from './move-forward';
import GoToAction from './action/go-to-action';

describe('moveForward', () => {
  const formData = {};

  it('processes each step in turn and returns next panel', async () => {
    const steps: StepData[] = [
      { _modelApiKey: 'panel_multiple_choice', stepName: '0' },
      { _modelApiKey: 'action_go_to', stepName: '1' },
      { _modelApiKey: 'action_go_to', stepName: '2' },
      { _modelApiKey: 'panel_multiple_choice', stepName: '3' },
    ];

    const [newStep] = await moveForward(steps.find(isPanel), steps, formData);
    expect(newStep).toEqual(steps[3]);
  });

  it('also returns any changes to formData', async () => {
    const steps: StepData[] = [
      { _modelApiKey: 'panel_multiple_choice', stepName: '0' },
      { _modelApiKey: 'action_go_to', stepName: '1' },
      { _modelApiKey: 'action_go_to', stepName: '2' },
      { _modelApiKey: 'panel_multiple_choice', stepName: '3' },
    ];

    // mock implementation of GoToAction to change formData and return next step
    jest.spyOn(GoToAction.prototype, 'perform').mockImplementation(async function () {
      this.formData.foo = 'bar';
      return steps[3];
    });

    const [_, newFormData] = await moveForward(steps.find(isPanel), steps, formData);
    expect(newFormData['foo']).toEqual('bar');
  });

  it('throws an error for any unimplemented action', async () => {
    const steps: StepData[] = [
      { _modelApiKey: 'panel_multiple_choice', stepName: '0' },
      { _modelApiKey: 'action', stepName: '1' },
      { _modelApiKey: 'action', stepName: '2' },
      { _modelApiKey: 'panel_multiple_choice', stepName: '3' },
    ];

    await expect(moveForward(steps.find(isPanel), steps, formData)).rejects.toEqual(
      'Unexpected step action (1)'
    );
  });
});
