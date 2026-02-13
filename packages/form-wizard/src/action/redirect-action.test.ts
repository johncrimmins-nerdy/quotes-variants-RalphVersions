import { RedirectActionData } from '../../@types/action';
import { StepData } from '../../@types/step-data';
import RedirectAction from './redirect-action';

describe('RedirectAction', () => {
  const actionData: RedirectActionData = {
    _modelApiKey: 'action_redirect',
    url: 'custom',
    conditions: [{ foo: { eq: 'bar' } }],
  };

  const realLocation = window.location;

  afterEach(() => {
    window.location = realLocation;
  });

  describe('conditions satisfied', () => {
    it('redirects to the appropriate href', async () => {
      const location = { href: '' };
      delete window.location;
      window.location = location as any;

      const step = new RedirectAction({
        formData: { foo: 'bar', correlationId: '1', phone_number: '+12345' },
        step: actionData,
        steps: [actionData],
      });

      actionData.url = 'home';
      await step.perform();
      expect(window.location.href).toEqual('/');

      actionData.url = 'thank_you';
      await step.perform();
      expect(window.location.href).toEqual(
        expect.stringContaining(
          '/contacts/marketing/thank-you?correlation_id=1&phone_number=%2B12345'
        )
      );

      actionData.url = 'tutor_thank_you';
      await step.perform();
      expect(window.location.href).toEqual('/tutor-application/thank-you');

      actionData.url = 'tutor_thank_you_cad';
      await step.perform();
      expect(window.location.href).toEqual('/en-ca/tutor-application/thank-you');

      actionData.url = 'custom';
      actionData.href = '/path/to/custom';
      await step.perform();
      expect(window.location.href).toEqual('/path/to/custom');
    });
  });

  describe('conditions not satisfied', () => {
    it('proceeds to next step', async () => {
      const nextStep: StepData = {
        _modelApiKey: 'step',
      };

      const step = new RedirectAction({
        formData: {},
        step: actionData,
        steps: [actionData, nextStep],
      });

      await expect(step.perform()).resolves.toEqual(nextStep);
    });
  });
});
