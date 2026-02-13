import { AddFormDataActionData } from '../../@types/action';
import AddFormDataAction from './add-form-data-action';

describe('perform', () => {
  const step: AddFormDataActionData = {
    _modelApiKey: 'action_go_to',
    stepName: 'one',
    options: { foo: 'new' },
    conditions: [{ foo: { eq: 'bar' } }],
  };

  const steps = [step, { _modelApiKey: 'step', stepName: 'two' }];

  describe('conditions satifised', () => {
    const formData = { foo: 'bar' };

    it('updates the form data', async () => {
      const goto = new AddFormDataAction({ step, steps, formData });
      await goto.perform();
      expect(formData.foo).toEqual('new');
    });

    it('goes to next step', async () => {
      const goto = new AddFormDataAction({ step, steps, formData });
      expect(await goto.perform()).toEqual(steps.find((s) => s.stepName === 'two'));
    });
  });

  describe('conditions not satisfied', () => {
    const formData = { foo: 'wrong' };

    it('does not update the form data', async () => {
      const goto = new AddFormDataAction({ step, steps, formData });
      await goto.perform();
      expect(formData.foo).toEqual('wrong');
    });

    it('goes to next step', async () => {
      const goto = new AddFormDataAction({ step, steps, formData });
      expect(await goto.perform()).toEqual(steps.find((s) => s.stepName === 'two'));
    });
  });
});
