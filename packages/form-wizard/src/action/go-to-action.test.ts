import { GoToActionData } from '../../@types/action';
import GoToAction from './go-to-action';

describe('perform', () => {
  const goToAction: GoToActionData = {
    _modelApiKey: 'action_go_to',
    stepName: 'one',
    stepNameTo: 'three',
    stepNameElse: 'four',
    conditions: [{ foo: { eq: 'bar' } }],
  };

  const steps = [
    goToAction,
    { _modelApiKey: 'step', stepName: 'two' },
    { _modelApiKey: 'step', stepName: 'three' },
    { _modelApiKey: 'step', stepName: 'four' },
  ];

  describe('conditions satifised', () => {
    it('goes to defined step', async () => {
      const formData = { foo: 'bar' };
      const goto = new GoToAction({ step: goToAction, steps, formData });
      expect(await goto.perform()).toEqual(steps.find((s) => s.stepName === 'three'));
    });
  });

  describe('conditions not satisfied', () => {
    it('goes to else step', async () => {
      const formData = { foo: 'wrong' };
      const goto = new GoToAction({ step: goToAction, steps, formData });
      expect(await goto.perform()).toEqual(steps.find((s) => s.stepName === 'four'));
    });

    describe('no else step', () => {
      it('goes to next step', async () => {
        const formData = { foo: 'wrong' };
        goToAction.stepNameElse = null;
        const goto = new GoToAction({ step: goToAction, steps, formData });
        expect(await goto.perform()).toEqual(steps.find((s) => s.stepName === 'two'));
      });
    });
  });
});
