import { segmentPageView, segmentTrackClick } from './segment-tracker';

describe('segment-tracker', () => {
  let mockWindow: any;

  beforeEach(() => {
    // Mock the window object with analytics
    mockWindow = {
      analytics: {
        track: jest.fn(),
        page: jest.fn(),
      },
      navigator: {
        userAgent: 'Mozilla/5.0 (test browser)',
      },
    };

    // Replace window with our mock
    Object.defineProperty(global, 'window', {
      value: mockWindow,
      writable: true,
    });

    // Mock navigator globally as well
    Object.defineProperty(global, 'navigator', {
      value: {
        userAgent: 'Mozilla/5.0 (test browser)',
      },
      writable: true,
    });

    // Clear mocks
    jest.clearAllMocks();
  });

  afterEach(() => {
    // Clean up
    delete (global as any).window;
  });

  describe('segmentPageView', () => {
    it('should call analytics.page with user agent when window.analytics exists', () => {
      segmentPageView();

      expect(mockWindow.analytics.page).toHaveBeenCalledTimes(1);
      expect(mockWindow.analytics.page).toHaveBeenCalledWith({
        user_agent: 'Mozilla/5.0 (test browser)',
      });
    });

    it('should not call analytics.page when window.analytics does not exist', () => {
      delete mockWindow.analytics;

      segmentPageView();

      // Should not throw error and should not call anything
      expect(mockWindow.analytics).toBeUndefined();
    });

    it('should not call analytics.page when window does not exist', () => {
      delete (global as any).window;

      expect(() => segmentPageView()).not.toThrow();
    });
  });

  describe('segmentTrackClick', () => {
    const mockTrackData = {
      element_id: 'test-button',
      element_type: 'button',
      page_path: '/test-page',
      element_text: 'Click me',
    };

    it('should call analytics.track with Element Clicked event and data when window.analytics exists', () => {
      segmentTrackClick(mockTrackData);

      expect(mockWindow.analytics.track).toHaveBeenCalledTimes(1);
      expect(mockWindow.analytics.track).toHaveBeenCalledWith('Element Clicked', mockTrackData);
    });

    it('should not call analytics.track when window.analytics does not exist', () => {
      delete mockWindow.analytics;

      segmentTrackClick(mockTrackData);

      // Should not throw error and should not call anything
      expect(mockWindow.analytics).toBeUndefined();
    });

    it('should not call analytics.track when window does not exist', () => {
      delete (global as any).window;

      expect(() => segmentTrackClick(mockTrackData)).not.toThrow();
    });

    it('should handle partial tracking data', () => {
      const partialData = {
        element_id: 'test-button',
        element_type: 'button',
      };

      segmentTrackClick(partialData);

      expect(mockWindow.analytics.track).toHaveBeenCalledTimes(1);
      expect(mockWindow.analytics.track).toHaveBeenCalledWith('Element Clicked', partialData);
    });

    it('should handle empty tracking data', () => {
      const emptyData = {};

      segmentTrackClick(emptyData);

      expect(mockWindow.analytics.track).toHaveBeenCalledTimes(1);
      expect(mockWindow.analytics.track).toHaveBeenCalledWith('Element Clicked', emptyData);
    });
  });

  describe('window.analytics type safety', () => {
    it('should handle window.analytics being undefined or null safely', () => {
      // Test with analytics being undefined
      delete mockWindow.analytics;

      expect(() => {
        segmentPageView();
        segmentTrackClick({ element_id: 'test' });
      }).not.toThrow();

      // Test with analytics being null
      mockWindow.analytics = null;

      expect(() => {
        segmentPageView();
        segmentTrackClick({ element_id: 'test' });
      }).not.toThrow();

      // Test with analytics being falsy
      mockWindow.analytics = false;

      expect(() => {
        segmentPageView();
        segmentTrackClick({ element_id: 'test' });
      }).not.toThrow();
    });

    it('should call the segmentTrack function internally for consistency', () => {
      // Test that segmentTrackClick uses the internal segmentTrack function
      // by verifying the analytics.track call happens with correct parameters
      const testData = {
        element_id: 'internal-test',
        element_type: 'link',
      };

      segmentTrackClick(testData);

      expect(mockWindow.analytics.track).toHaveBeenCalledTimes(1);
      expect(mockWindow.analytics.track).toHaveBeenCalledWith('Element Clicked', testData);
    });
  });
});
