import {
  sendCheckoutPageViewEvent,
  sendPurchaseEvent,
  sendQuotesLoadedEvent,
} from './checkout-experiment';

jest.mock('../track');
jest.mock('./utils');

import { track } from '../track';
import { getExperimentSession, setExperimentSession } from './utils';

const mockTrack = track as jest.MockedFunction<typeof track>;
const mockGetExperimentSession = getExperimentSession as jest.MockedFunction<
  typeof getExperimentSession
>;
const mockSetExperimentSession = setExperimentSession as jest.MockedFunction<
  typeof setExperimentSession
>;

// Mock window object
const mockWindowLocation = {
  search: '',
};

Object.defineProperty(window, 'location', {
  value: mockWindowLocation,
  writable: true,
});

describe('checkout-experiment', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockWindowLocation.search = '';
  });

  describe('sendQuotesLoadedEvent', () => {
    it('should track quotes loaded event when leadUuid is present', async () => {
      mockWindowLocation.search = '?lead_id=test-lead-123&q=quote-456';

      await sendQuotesLoadedEvent('quote-456', 'test-flag');

      expect(mockSetExperimentSession).toHaveBeenCalledWith(
        'ecomm500',
        'test-lead-123',
        'test-flag'
      );
      expect(mockTrack).toHaveBeenCalledWith('experiment', {
        category: 'ecomm500',
        label: 'quotes-loaded',
        value: JSON.stringify({
          leadUuid: 'test-lead-123',
          quoteId: 'quote-456',
          flagValue: 'test-flag',
        }),
        newrelicMetadata: {
          flagValue: 'test-flag',
          leadUuid: 'test-lead-123',
          quoteId: 'quote-456',
          uniqueId: 'test-lead-123',
        },
      });
    });

    it('should not track when leadUuid is missing', async () => {
      mockWindowLocation.search = '?q=quote-456';

      await sendQuotesLoadedEvent('quote-456', 'test-flag');

      expect(mockSetExperimentSession).not.toHaveBeenCalled();
      expect(mockTrack).not.toHaveBeenCalled();
    });

    it('should not track when leadUuid is null', async () => {
      mockWindowLocation.search = '?lead_id=&q=quote-456';

      await sendQuotesLoadedEvent('quote-456', 'test-flag');

      expect(mockSetExperimentSession).not.toHaveBeenCalled();
      expect(mockTrack).not.toHaveBeenCalled();
    });

    it('should handle missing window object', async () => {
      // Mock window as undefined
      const originalWindow = global.window;
      (global as any).window = undefined;

      await sendQuotesLoadedEvent('quote-456', 'test-flag');

      expect(mockSetExperimentSession).not.toHaveBeenCalled();
      expect(mockTrack).not.toHaveBeenCalled();

      // Restore window
      global.window = originalWindow;
    });
  });

  describe('sendCheckoutPageViewEvent', () => {
    it('should track checkout page view event when all conditions are met', async () => {
      mockWindowLocation.search = '?lead_id=test-lead-123&q=quote-456';
      mockGetExperimentSession.mockReturnValue('test-flag');

      await sendCheckoutPageViewEvent();

      expect(mockGetExperimentSession).toHaveBeenCalledWith('ecomm500', 'test-lead-123');
      expect(mockTrack).toHaveBeenCalledWith('experiment', {
        category: 'ecomm500',
        label: 'checkout-page-view',
        value: JSON.stringify({
          leadUuid: 'test-lead-123',
          quoteId: 'quote-456',
          flagValue: 'test-flag',
        }),
        newrelicMetadata: {
          flagValue: 'test-flag',
          leadUuid: 'test-lead-123',
          quoteId: 'quote-456',
          uniqueId: 'test-lead-123',
        },
      });
    });

    it('should not track when leadUuid is missing', async () => {
      mockWindowLocation.search = '?q=quote-456';

      await sendCheckoutPageViewEvent();

      expect(mockGetExperimentSession).not.toHaveBeenCalled();
      expect(mockTrack).not.toHaveBeenCalled();
    });

    it('should not track when quoteId is missing', async () => {
      mockWindowLocation.search = '?lead_id=test-lead-123';

      await sendCheckoutPageViewEvent();

      expect(mockGetExperimentSession).not.toHaveBeenCalled();
      expect(mockTrack).not.toHaveBeenCalled();
    });

    it('should not track when flagValue is not found in session', async () => {
      mockWindowLocation.search = '?lead_id=test-lead-123&q=quote-456';
      mockGetExperimentSession.mockReturnValue(null);

      await sendCheckoutPageViewEvent();

      expect(mockGetExperimentSession).toHaveBeenCalledWith('ecomm500', 'test-lead-123');
      expect(mockTrack).not.toHaveBeenCalled();
    });

    it('should not track when flagValue is empty string', async () => {
      mockWindowLocation.search = '?lead_id=test-lead-123&q=quote-456';
      mockGetExperimentSession.mockReturnValue('');

      await sendCheckoutPageViewEvent();

      expect(mockGetExperimentSession).toHaveBeenCalledWith('ecomm500', 'test-lead-123');
      expect(mockTrack).not.toHaveBeenCalled();
    });
  });

  describe('sendPurchaseEvent', () => {
    const testCases = [
      { type: 'started' as const, expectedLabel: 'checkout-started-nme' },
      { type: 'success' as const, expectedLabel: 'checkout-success-nme' },
      { type: 'error' as const, expectedLabel: 'checkout-error-nme' },
    ];

    testCases.forEach(({ type, expectedLabel }) => {
      it(`should track ${type} purchase event when all conditions are met`, async () => {
        mockWindowLocation.search = '?lead_id=test-lead-123&q=quote-456';
        mockGetExperimentSession.mockReturnValue('test-flag');

        await sendPurchaseEvent(type);

        expect(mockGetExperimentSession).toHaveBeenCalledWith('ecomm500', 'test-lead-123');
        expect(mockTrack).toHaveBeenCalledWith('experiment', {
          category: 'ecomm500',
          label: expectedLabel,
          value: JSON.stringify({
            leadUuid: 'test-lead-123',
            quoteId: 'quote-456',
            flagValue: 'test-flag',
          }),
          newrelicMetadata: {
            flagValue: 'test-flag',
            leadUuid: 'test-lead-123',
            quoteId: 'quote-456',
            uniqueId: 'test-lead-123',
          },
        });
      });
    });

    it('should not track when leadUuid is missing', async () => {
      mockWindowLocation.search = '?q=quote-456';

      await sendPurchaseEvent('started');

      expect(mockGetExperimentSession).not.toHaveBeenCalled();
      expect(mockTrack).not.toHaveBeenCalled();
    });

    it('should not track when quoteId is missing', async () => {
      mockWindowLocation.search = '?lead_id=test-lead-123';

      await sendPurchaseEvent('success');

      expect(mockGetExperimentSession).not.toHaveBeenCalled();
      expect(mockTrack).not.toHaveBeenCalled();
    });

    it('should not track when flagValue is not found in session', async () => {
      mockWindowLocation.search = '?lead_id=test-lead-123&q=quote-456';
      mockGetExperimentSession.mockReturnValue(null);

      await sendPurchaseEvent('error');

      expect(mockGetExperimentSession).toHaveBeenCalledWith('ecomm500', 'test-lead-123');
      expect(mockTrack).not.toHaveBeenCalled();
    });
  });

  describe('error handling', () => {
    let consoleErrorSpy: jest.SpyInstance;

    beforeEach(() => {
      consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    });

    afterEach(() => {
      consoleErrorSpy.mockRestore();
    });

    it('should handle track function errors gracefully and log them', async () => {
      mockWindowLocation.search = '?lead_id=test-lead-123&q=quote-456';
      mockGetExperimentSession.mockReturnValue('test-flag');
      mockTrack.mockRejectedValue(new Error('Track error'));

      await sendCheckoutPageViewEvent();

      expect(consoleErrorSpy).toHaveBeenCalledWith(
        '[_trackCheckoutExperiment] Error tracking experiment',
        expect.any(Error)
      );
    });

    it('should handle session storage errors gracefully in _getCheckoutExperimentFlagValue', async () => {
      mockWindowLocation.search = '?lead_id=test-lead-123&q=quote-456';
      mockGetExperimentSession.mockImplementation(() => {
        throw new Error('Session storage error');
      });

      await sendCheckoutPageViewEvent();

      expect(consoleErrorSpy).toHaveBeenCalledWith(
        '[_getCheckoutExperimentFlagValue] Error getting value',
        expect.any(Error)
      );
      expect(mockTrack).not.toHaveBeenCalled();
    });
  });
});
