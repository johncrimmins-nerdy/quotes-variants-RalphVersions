import vtRequestId from '@nrdy-marketing-engine/api-fetch/src/vt-request-id';
import { track } from '@nrdy-marketing-engine/tracking';
import trackCartInteraction from './track-cart-interaction';

jest.mock('@nrdy-marketing-engine/tracking');
jest.mock('@nrdy-marketing-engine/api-fetch/src/vt-request-id');

describe('trackCartInteraction', () => {
  it('should track the event', () => {
    trackCartInteraction('category', 'target', 'label', { metaData: true });

    expect(track).toHaveBeenCalledWith('checkout', {
      category: 'category',
      label: 'label',
      newrelicMetadata: { metaData: true },
      request_id: vtRequestId(),
      target: 'target',
    });
  });

  it('should catch and log errors', () => {
    window['newrelic'] = {
      noticeError: jest.fn(),
    };

    const error = new Error('test error');
    (track as jest.Mock).mockImplementation(() => {
      throw error;
    });

    trackCartInteraction('category', 'target', 'label', { metaData: true });

    expect(track).toHaveBeenCalled();
    expect(window['newrelic']?.noticeError).toHaveBeenCalledWith(error);
  });
});
