import { track } from '@nrdy-marketing-engine/tracking';
import { SubmitFormActionData } from '../../@types/action';
import SubmitFormAction from './submit-form-action';
import NewContact from './submit-form-action/new-contact';

jest.mock('@nrdy-marketing-engine/tracking', () => ({
  track: jest.fn(),
}));

jest.mock('./submit-form-action/new-contact');
const NewContactMock = NewContact as jest.MockedFunction<typeof NewContact>;

describe('perform', () => {
  const submitFormAction: SubmitFormActionData = {
    _modelApiKey: 'action_submit_form',
    stepName: 'one',
    action: 'new_contact',
  };

  const steps = [submitFormAction];

  describe('new_contact', () => {
    it('submits NewContact form', async () => {
      NewContactMock.mockReturnValue(Promise.resolve({}));

      const formData = { foo: 'bar' };
      const goto = new SubmitFormAction({ step: submitFormAction, steps, formData });
      await goto.perform();
    });

    it('catches and logs errors', async () => {
      jest.spyOn(console, 'error').mockImplementation();
      submitFormAction.action = 'unknown' as any;

      const formData = { foo: 'bar' };
      const goto = new SubmitFormAction({ step: submitFormAction, steps, formData });
      await expect(goto.perform()).rejects.toEqual('Unexpected submit form action unknown');

      expect(console.error).toHaveBeenCalled();
    });
  });

  describe('track', () => {
    it('tracks success', async () => {
      jest.spyOn(console, 'log').mockImplementation();

      submitFormAction.action = 'new_contact';
      const formData = { baz: 'bar' };
      const goto = new SubmitFormAction({ step: submitFormAction, steps, formData });
      await goto.perform();

      expect(track).toHaveBeenCalledWith('lead-form', {
        category: 'form_wizard_submit',
        dataAttributes: {
          leadFormAction: 'lead_creation',
        },
        label: 'lead_creation',
        target: 'lead_creation',
      });
    });

    it('tracks submit failure', async () => {
      jest.spyOn(console, 'error').mockImplementation();
      submitFormAction.action = 'new_contact';

      const formData = { foo: 'bar' };
      const goto = new SubmitFormAction({ step: submitFormAction, steps, formData });
      const action = async () => {
        return Promise.reject('Test Error');
      };
      jest.spyOn(goto, 'formAction').mockReturnValue(action);

      await expect(goto.perform()).rejects.toEqual('Test Error');

      expect(track).toHaveBeenCalledWith('lead-form', {
        category: 'form_wizard_submit_failure',
        dataAttributes: {
          leadFormAction: 'lead_creation',
        },
        label: 'lead_creation',
        target: 'lead_creation',
      });
    });
  });
});
