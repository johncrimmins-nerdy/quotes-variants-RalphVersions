import { ApiFetchError } from '@nrdy-marketing-engine/api-fetch/src/api-fetch';
import { mockEnv } from '@nrdy-marketing-engine/mock-env';
import logError from './log-error';

jest.mock('newrelic', () => ({
  noticeError: jest.fn(),
}));

describe('logError', () => {
  describe('on client side', () => {
    mockEnv({ NEXT_PUBLIC_NEW_RELIC_BROWSER_KEY: 'xxx', NEW_RELIC_LICENSE_KEY: '' });

    it('logs to newrelic browser', () => {
      window['newrelic'] = { noticeError: jest.fn() };
      logError('Error occurred');
      expect(window['newrelic'].noticeError).toHaveBeenCalledWith(new Error('Error occurred'));
      delete window['newrelic'];
    });

    it('can rethrow to add new stack trace', () => {
      window['newrelic'] = { noticeError: jest.fn() };
      logError('Error occurred', { rethrowAs: 'Rethrown!' });
      expect(window['newrelic'].noticeError).toHaveBeenCalledWith(new Error('Rethrown!'));
      delete window['newrelic'];
    });

    it('logs ApiFetchError path', () => {
      window['newrelic'] = { noticeError: jest.fn() };
      const error = new ApiFetchError('Error occurred', '/api', null, '{"foo":"bar"}');
      logError(error);
      expect(window['newrelic'].noticeError).toHaveBeenCalledWith(error, {
        apiPath: '/api',
        apiResponse: '{"foo":"bar"}',
      });
      delete window['newrelic'];
    });
  });

  describe('in debug mode', () => {
    mockEnv({ DEBUG: '1' });

    it('logs to console', () => {
      jest.spyOn(console, 'error').mockImplementation();
      logError('Error occurred');
      expect(console.error).toHaveBeenCalledWith(new Error('Error occurred'));
    });
  });
});
