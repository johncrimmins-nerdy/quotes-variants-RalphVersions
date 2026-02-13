import {
  sendQuoteCTAClickEvent,
  sendQuotePageViewEvent,
  setQuoteExperimentSession,
} from './quote-experiment';

jest.mock('../track');
jest.mock('./utils');

import { track } from '../track';
import { setExperimentSession } from './utils';

const mockTrack = track as jest.MockedFunction<typeof track>;
const mockSetExperimentSession = setExperimentSession as jest.MockedFunction<
  typeof setExperimentSession
>;

// Mock window object
const mockWindowLocation = {
  search: '',
};

const mockWindowInnerWidth = {
  innerWidth: 1024,
};

Object.defineProperty(window, 'location', {
  value: mockWindowLocation,
  writable: true,
});

Object.defineProperty(window, 'innerWidth', {
  value: 1024,
  writable: true,
});

describe('quote-experiment', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockWindowLocation.search = '';
    (window as any).innerWidth = 1024;
  });

  describe('setQuoteExperimentSession', () => {
    it('should set experiment session with leadUuid from URL', () => {
      mockWindowLocation.search = '?lead_id=test-lead-123';

      setQuoteExperimentSession();

      expect(mockSetExperimentSession).toHaveBeenCalledWith('ecomm806', 'test-lead-123', 'nme');
    });

    it('should set experiment session with null when leadUuid is missing', () => {
      mockWindowLocation.search = '?other_param=value';

      setQuoteExperimentSession();

      expect(mockSetExperimentSession).toHaveBeenCalledWith('ecomm806', null, 'nme');
    });

    it('should handle missing window object', () => {
      const originalWindow = global.window;
      delete (global as any).window;

      setQuoteExperimentSession();

      expect(mockSetExperimentSession).toHaveBeenCalledWith('ecomm806', null, 'nme');

      // Restore window
      global.window = originalWindow;
    });
  });

  describe('sendQuotePageViewEvent', () => {
    it('should track quote page view event with correct parameters', async () => {
      mockWindowLocation.search = '?lead_id=test-lead-123';
      (window as any).innerWidth = 1024;

      await sendQuotePageViewEvent();

      expect(mockTrack).toHaveBeenCalledWith('experiment', {
        category: 'ecomm806',
        label: 'nme-quote-page-view',
        value: JSON.stringify({
          leadUuid: 'test-lead-123',
          quotePageType: 'nme',
          deviceType: 'desktop',
        }),
        dataAttributes: {
          leadUuid: 'test-lead-123',
          quotePageType: 'nme',
          deviceType: 'desktop',
        },
        newrelicMetadata: {
          leadUuid: 'test-lead-123',
          quotePageType: 'nme',
          deviceType: 'desktop',
        },
      });
    });

    it('should track with null leadUuid when not in URL', async () => {
      mockWindowLocation.search = '?other_param=value';
      (window as any).innerWidth = 768;

      await sendQuotePageViewEvent();

      expect(mockTrack).toHaveBeenCalledWith('experiment', {
        category: 'ecomm806',
        label: 'nme-quote-page-view',
        value: JSON.stringify({
          leadUuid: null,
          quotePageType: 'nme',
          deviceType: 'tablet',
        }),
        dataAttributes: {
          leadUuid: null,
          quotePageType: 'nme',
          deviceType: 'tablet',
        },
        newrelicMetadata: {
          leadUuid: null,
          quotePageType: 'nme',
          deviceType: 'tablet',
        },
      });
    });

    it('should detect mobile device type correctly', async () => {
      mockWindowLocation.search = '?lead_id=test-lead-123';
      (window as any).innerWidth = 500;

      await sendQuotePageViewEvent();

      expect(mockTrack).toHaveBeenCalledWith('experiment', {
        category: 'ecomm806',
        label: 'nme-quote-page-view',
        value: JSON.stringify({
          leadUuid: 'test-lead-123',
          quotePageType: 'nme',
          deviceType: 'mobile',
        }),
        dataAttributes: {
          leadUuid: 'test-lead-123',
          quotePageType: 'nme',
          deviceType: 'mobile',
        },
        newrelicMetadata: {
          leadUuid: 'test-lead-123',
          quotePageType: 'nme',
          deviceType: 'mobile',
        },
      });
    });

    it('should handle missing window object and default to desktop', async () => {
      const originalWindow = global.window;
      delete (global as any).window;

      await sendQuotePageViewEvent();

      expect(mockTrack).toHaveBeenCalledWith('experiment', {
        category: 'ecomm806',
        label: 'nme-quote-page-view',
        value: JSON.stringify({
          leadUuid: null,
          quotePageType: 'nme',
          deviceType: 'desktop',
        }),
        dataAttributes: {
          leadUuid: null,
          quotePageType: 'nme',
          deviceType: 'desktop',
        },
        newrelicMetadata: {
          leadUuid: null,
          quotePageType: 'nme',
          deviceType: 'desktop',
        },
      });

      // Restore window
      global.window = originalWindow;
    });
  });

  describe('sendQuoteCTAClickEvent', () => {
    it('should track quote CTA click event with correct parameters', async () => {
      mockWindowLocation.search = '?lead_id=test-lead-123';
      (window as any).innerWidth = 1024;

      await sendQuoteCTAClickEvent();

      expect(mockTrack).toHaveBeenCalledWith('experiment', {
        category: 'ecomm806',
        label: 'nme-quote-cta-click',
        value: JSON.stringify({
          leadUuid: 'test-lead-123',
          quotePageType: 'nme',
          deviceType: 'desktop',
        }),
        dataAttributes: {
          leadUuid: 'test-lead-123',
          quotePageType: 'nme',
          deviceType: 'desktop',
        },
        newrelicMetadata: {
          leadUuid: 'test-lead-123',
          quotePageType: 'nme',
          deviceType: 'desktop',
        },
      });
    });

    it('should track with tablet device type', async () => {
      mockWindowLocation.search = '?lead_id=test-lead-456';
      (window as any).innerWidth = 800;

      await sendQuoteCTAClickEvent();

      expect(mockTrack).toHaveBeenCalledWith('experiment', {
        category: 'ecomm806',
        label: 'nme-quote-cta-click',
        value: JSON.stringify({
          leadUuid: 'test-lead-456',
          quotePageType: 'nme',
          deviceType: 'tablet',
        }),
        dataAttributes: {
          leadUuid: 'test-lead-456',
          quotePageType: 'nme',
          deviceType: 'tablet',
        },
        newrelicMetadata: {
          leadUuid: 'test-lead-456',
          quotePageType: 'nme',
          deviceType: 'tablet',
        },
      });
    });

    it('should track with null leadUuid when not in URL', async () => {
      mockWindowLocation.search = '';
      (window as any).innerWidth = 320;

      await sendQuoteCTAClickEvent();

      expect(mockTrack).toHaveBeenCalledWith('experiment', {
        category: 'ecomm806',
        label: 'nme-quote-cta-click',
        value: JSON.stringify({
          leadUuid: null,
          quotePageType: 'nme',
          deviceType: 'mobile',
        }),
        dataAttributes: {
          leadUuid: null,
          quotePageType: 'nme',
          deviceType: 'mobile',
        },
        newrelicMetadata: {
          leadUuid: null,
          quotePageType: 'nme',
          deviceType: 'mobile',
        },
      });
    });

    it('should handle missing window object and default to desktop', async () => {
      const originalWindow = global.window;
      delete (global as any).window;

      await sendQuoteCTAClickEvent();

      expect(mockTrack).toHaveBeenCalledWith('experiment', {
        category: 'ecomm806',
        label: 'nme-quote-cta-click',
        value: JSON.stringify({
          leadUuid: null,
          quotePageType: 'nme',
          deviceType: 'desktop',
        }),
        dataAttributes: {
          leadUuid: null,
          quotePageType: 'nme',
          deviceType: 'desktop',
        },
        newrelicMetadata: {
          leadUuid: null,
          quotePageType: 'nme',
          deviceType: 'desktop',
        },
      });

      // Restore window
      global.window = originalWindow;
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

    it('should handle track function errors gracefully in sendQuotePageViewEvent', async () => {
      mockWindowLocation.search = '?lead_id=test-lead-123';
      mockTrack.mockRejectedValue(new Error('Track error'));

      await sendQuotePageViewEvent();

      expect(consoleErrorSpy).toHaveBeenCalledWith(
        '[_trackQuoteExperiment] Error tracking experiment',
        expect.any(Error)
      );
    });

    it('should handle track function errors gracefully in sendQuoteCTAClickEvent', async () => {
      mockWindowLocation.search = '?lead_id=test-lead-123';
      mockTrack.mockRejectedValue(new Error('Track error'));

      await sendQuoteCTAClickEvent();

      expect(consoleErrorSpy).toHaveBeenCalledWith(
        '[_trackQuoteExperiment] Error tracking experiment',
        expect.any(Error)
      );
    });
  });

  describe('device type detection edge cases', () => {
    it('should default to desktop for width exactly at 1024', async () => {
      mockWindowLocation.search = '?lead_id=test-lead-123';
      (window as any).innerWidth = 1024;

      await sendQuotePageViewEvent();

      const trackCall = mockTrack.mock.calls[0][1];
      expect(JSON.parse(trackCall.value).deviceType).toBe('desktop');
    });

    it('should detect tablet for width exactly at 768', async () => {
      mockWindowLocation.search = '?lead_id=test-lead-123';
      (window as any).innerWidth = 768;

      await sendQuotePageViewEvent();

      const trackCall = mockTrack.mock.calls[0][1];
      expect(JSON.parse(trackCall.value).deviceType).toBe('tablet');
    });

    it('should detect mobile for width less than 768', async () => {
      mockWindowLocation.search = '?lead_id=test-lead-123';
      (window as any).innerWidth = 767;

      await sendQuotePageViewEvent();

      const trackCall = mockTrack.mock.calls[0][1];
      expect(JSON.parse(trackCall.value).deviceType).toBe('mobile');
    });

    it('should handle server-side rendering environment', async () => {
      const originalWindow = global.window;

      // Completely remove window object to simulate SSR
      Object.defineProperty(global, 'window', {
        value: undefined,
        writable: true,
        configurable: true,
      });

      await sendQuotePageViewEvent();

      const trackCall = mockTrack.mock.calls[0][1];
      expect(JSON.parse(trackCall.value).deviceType).toBe('desktop');

      // Restore window
      Object.defineProperty(global, 'window', {
        value: originalWindow,
        writable: true,
        configurable: true,
      });
    });
  });
});
