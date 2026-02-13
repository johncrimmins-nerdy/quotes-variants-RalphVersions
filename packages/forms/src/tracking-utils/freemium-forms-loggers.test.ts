import { dataLayerPush } from '@nrdy-marketing-engine/gtm/src/data-layer-actions';
import * as freemiumFormsLoggers from './freemium-forms-loggers';
import trackFreemiumFormInteractions from './track-freemium-form-interactions';

jest.mock('@nrdy-marketing-engine/gtm/src/data-layer-actions');
jest.mock('./track-freemium-form-interactions');

const mockDataLayerPush = dataLayerPush as jest.MockedFunction<typeof dataLayerPush>;
const mockTrackFreemiumFormInteractions = trackFreemiumFormInteractions as jest.MockedFunction<
  typeof trackFreemiumFormInteractions
>;

describe('freemiumFormsLoggers', () => {
  describe('logFieldChange', () => {
    it('calls dataLayerPush & trackFreemiumFormInteractions with with the correct arguments', () => {
      const fieldProps = {
        fieldName: 'name',
        value: 'value',
      };

      freemiumFormsLoggers.logFieldChange({
        target: { name: fieldProps.fieldName, value: fieldProps.value },
      });

      expect(mockDataLayerPush).toHaveBeenCalledWith('freemium_forms', {
        event: 'field_change',
        ...fieldProps,
      });

      expect(mockTrackFreemiumFormInteractions).toHaveBeenCalledWith(
        'freemium_forms',
        fieldProps.fieldName.toLowerCase(),
        'field_change',
        String(fieldProps.value)
      );
    });
  });

  describe('logFormSubmitSuccess', () => {
    it('calls dataLayerPush & trackFreemiumFormInteractions with the correct arguments', () => {
      const target = 'target';
      freemiumFormsLoggers.logFormSubmitSuccess(target);

      expect(mockDataLayerPush).toHaveBeenCalledWith('freemium_forms', {
        event: 'form_submit',
        target,
      });
      expect(mockTrackFreemiumFormInteractions).toHaveBeenCalledWith(
        'freemium_forms',
        'submit_success',
        'form_submit',
        `success: ${target}`
      );
    });
    it('calls dataLayerPush & trackFreemiumFormInteractions with the correct arguments when adding a subject', () => {
      const subject = 'TestSubject';
      const clientUuid = 'fakeid';
      freemiumFormsLoggers.logSubjectAddition(subject, clientUuid);

      expect(mockDataLayerPush).toHaveBeenCalledWith('freemium_forms', {
        event: 'form_submit',
      });
      expect(mockTrackFreemiumFormInteractions).toHaveBeenCalledWith(
        'freemium_forms',
        'submit_success',
        'form_submit',
        `success: ${subject} added to preferences`,
        { clientUuid, subject }
      );
    });
  });

  describe('logsFormSubmitFailure', () => {
    it('calls dataLayerPush & trackFreemiumFormInteractionswith the correct arguments', () => {
      const target = 'target';
      const message = 'message';
      freemiumFormsLoggers.logFormSubmitFailure(target, message);

      expect(mockDataLayerPush).toHaveBeenCalledWith('freemium_forms', {
        event: 'form_submit',
      });
      expect(mockTrackFreemiumFormInteractions).toHaveBeenCalledWith(
        'freemium_forms',
        'submit_failure',
        'form_submit',
        message,
        {
          message,
          target,
        }
      );
    });
    it('calls dataLayerPush & trackFreemiumFormInteractions with the correct arguments when add subject fails', () => {
      const message = 'TestMessage';
      const clientUuid = 'fakeid';
      freemiumFormsLoggers.logSubjectAdditionFailure(message, clientUuid);

      expect(mockDataLayerPush).toHaveBeenCalledWith('freemium_forms', {
        event: 'form_submit',
      });
      expect(mockTrackFreemiumFormInteractions).toHaveBeenCalledWith(
        'freemium_forms',
        'submit_failure',
        'form_submit',
        `failure: failed to add subject to preferences`,
        { clientUuid, message }
      );
    });
  });

  describe('logSignIn', () => {
    it('calls dataLayerPush & trackFreemiumFormInteractions with the correct arguments', () => {
      const target = 'target';
      freemiumFormsLoggers.logSignIn(target);

      expect(mockDataLayerPush).toHaveBeenCalledWith('freemium_forms', {
        event: 'form_submit',
        target,
      });
      expect(mockTrackFreemiumFormInteractions).toHaveBeenCalledWith(
        'freemium_forms',
        'submit_success',
        'form_submit',
        'success: sign in'
      );
    });
  });
});
