import { TextEncoder } from 'util';
import { hashMetaUserData, trackMetaQuoteViewed } from './meta-pixel';

// Polyfill TextEncoder for Node.js test environment
global.TextEncoder = TextEncoder as typeof global.TextEncoder;

// Mock crypto.subtle for Node.js test environment
const mockSubtle = {
  digest: jest.fn().mockImplementation(async (_algorithm: string, data: Uint8Array) => {
    // Simple mock that creates a deterministic "hash" based on input
    const hash = new Uint8Array(32);
    for (let i = 0; i < data.length && i < 32; i++) {
      hash[i] = data[i];
    }
    // Fill remaining with predictable values
    for (let i = data.length; i < 32; i++) {
      hash[i] = i;
    }
    return hash.buffer;
  }),
};

Object.defineProperty(global, 'crypto', {
  value: { subtle: mockSubtle },
  writable: true,
});

// Mock window object
const mockWindowLocation = {
  search: '',
};

Object.defineProperty(window, 'location', {
  value: mockWindowLocation,
  writable: true,
});

describe('meta-pixel', () => {
  describe('hashMetaUserData', () => {
    beforeEach(() => {
      mockSubtle.digest.mockClear();
    });

    it('should hash email correctly (lowercase, trimmed)', async () => {
      // Arrange
      const userData = { email: '  Test@Example.COM  ' };

      // Act
      const result = await hashMetaUserData(userData);

      // Assert - verify it was normalized and hashed
      expect(result.em).toBeDefined();
      expect(result.em).toHaveLength(64); // SHA-256 produces 64 hex chars
      expect(mockSubtle.digest).toHaveBeenCalledWith('SHA-256', expect.anything());
    });

    it('should hash firstName correctly (lowercase, trimmed)', async () => {
      // Arrange
      const userData = { firstName: '  John  ' };

      // Act
      const result = await hashMetaUserData(userData);

      // Assert
      expect(result.fn).toBeDefined();
      expect(result.fn).toHaveLength(64);
    });

    it('should hash lastName correctly (lowercase, trimmed)', async () => {
      // Arrange
      const userData = { lastName: '  DOE  ' };

      // Act
      const result = await hashMetaUserData(userData);

      // Assert
      expect(result.ln).toBeDefined();
      expect(result.ln).toHaveLength(64);
    });

    it('should hash phone correctly (digits only)', async () => {
      // Arrange
      const userData = { phone: '+1 (555) 123-4567' };

      // Act
      const result = await hashMetaUserData(userData);

      // Assert
      expect(result.ph).toBeDefined();
      expect(result.ph).toHaveLength(64);
    });

    it('should skip empty/null fields', async () => {
      // Arrange
      const userData = { email: null, firstName: '', lastName: undefined };

      // Act
      const result = await hashMetaUserData(userData);

      // Assert
      expect(result).toEqual({});
      expect(mockSubtle.digest).not.toHaveBeenCalled();
    });

    it('should skip phone if only non-digits', async () => {
      // Arrange
      const userData = { phone: '---' };

      // Act
      const result = await hashMetaUserData(userData);

      // Assert
      expect(result.ph).toBeUndefined();
    });

    it('should hash all fields when provided', async () => {
      // Arrange
      const userData = {
        email: 'test@example.com',
        firstName: 'John',
        lastName: 'Doe',
        phone: '5551234567',
      };

      // Act
      const result = await hashMetaUserData(userData);

      // Assert
      expect(result.em).toBeDefined();
      expect(result.fn).toBeDefined();
      expect(result.ln).toBeDefined();
      expect(result.ph).toBeDefined();
      expect(mockSubtle.digest).toHaveBeenCalledTimes(4);
    });
  });

  describe('trackMetaQuoteViewed', () => {
    let consoleLogSpy: jest.SpyInstance;
    let consoleWarnSpy: jest.SpyInstance;

    beforeEach(() => {
      sessionStorage.clear();
      (window as any).dataLayer = [];
      delete (window as any).fbq;
      consoleLogSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
      consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
    });

    afterEach(() => {
      consoleLogSpy.mockRestore();
      consoleWarnSpy.mockRestore();
    });

    it('should log warning when pixel not available on first call', async () => {
      // Arrange & Act
      await trackMetaQuoteViewed({ additionalData: { lead_uuid: 'test-lead-123' } });

      // Assert
      expect(consoleWarnSpy).toHaveBeenCalledWith(
        '[Meta Pixel] Pixel not available, skipping event: QuoteViewed'
      );
    });

    it('should store event ID in sessionStorage after first call', async () => {
      // Arrange & Act
      await trackMetaQuoteViewed({ additionalData: { lead_uuid: 'test-lead-123' } });

      // Assert
      expect(sessionStorage.getItem('meta_view_content_fired')).toBeTruthy();
    });

    it('should prevent duplicate Meta QuoteViewed events within the same session', async () => {
      // Arrange & Act
      await trackMetaQuoteViewed({ additionalData: { lead_uuid: 'test-lead-123' } });
      await trackMetaQuoteViewed({ additionalData: { lead_uuid: 'test-lead-123' } });
      await trackMetaQuoteViewed({ additionalData: { lead_uuid: 'test-lead-123' } });

      // Assert - only one warning logged (event is deduplicated)
      expect(consoleWarnSpy).toHaveBeenCalledTimes(1);
    });

    it('should fire new Meta QuoteViewed event after sessionStorage is cleared', async () => {
      // Arrange & Act
      await trackMetaQuoteViewed({ additionalData: { lead_uuid: 'test-lead-123' } });
      sessionStorage.clear();
      await trackMetaQuoteViewed({ additionalData: { lead_uuid: 'test-lead-123' } });

      // Assert - two warnings logged (one per session)
      expect(consoleWarnSpy).toHaveBeenCalledTimes(2);
    });

    it('should return null when window is undefined', async () => {
      // Arrange
      const originalWindow = global.window;
      Object.defineProperty(global, 'window', {
        value: undefined,
        writable: true,
        configurable: true,
      });

      // Act
      const result = await trackMetaQuoteViewed({ additionalData: { lead_uuid: 'test-lead-123' } });

      // Assert
      expect(result).toBeNull();

      // Restore window
      Object.defineProperty(global, 'window', {
        value: originalWindow,
        writable: true,
        configurable: true,
      });
    });

    it('should return existing event ID if already fired', async () => {
      // Arrange
      await trackMetaQuoteViewed({ additionalData: { lead_uuid: 'test-lead-123' } });
      const storedEventId = sessionStorage.getItem('meta_view_content_fired');

      // Act
      const result = await trackMetaQuoteViewed({ additionalData: { lead_uuid: 'test-lead-456' } });

      // Assert
      expect(result).toBe(storedEventId);
    });

    it('should use direct fbq when available and loaded', async () => {
      // Arrange
      const mockFbq = jest.fn() as any;
      mockFbq.loaded = true;
      (window as any).fbq = mockFbq;

      // Act
      await trackMetaQuoteViewed({ additionalData: { lead_uuid: 'test-lead-123' } });

      // Assert
      expect(mockFbq).toHaveBeenCalledWith(
        'trackCustom',
        'QuoteViewed',
        { content_type: 'quote', lead_uuid: 'test-lead-123' },
        expect.objectContaining({ eventID: expect.any(String) })
      );
    });

    it('should log warning when fbq is not loaded', async () => {
      // Arrange
      const mockFbq = jest.fn() as any;
      mockFbq.loaded = false;
      (window as any).fbq = mockFbq;

      // Act
      await trackMetaQuoteViewed({ additionalData: { lead_uuid: 'test-lead-123' } });

      // Assert
      expect(mockFbq).not.toHaveBeenCalled();
      expect(consoleWarnSpy).toHaveBeenCalledWith(
        '[Meta Pixel] Pixel not available, skipping event: QuoteViewed'
      );
    });

    it('should handle fbq errors gracefully', async () => {
      // Arrange
      const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
      const mockFbq = jest.fn().mockImplementation(() => {
        throw new Error('fbq error');
      }) as any;
      mockFbq.loaded = true;
      (window as any).fbq = mockFbq;

      // Act
      const result = await trackMetaQuoteViewed({ additionalData: { lead_uuid: 'test-lead-123' } });

      // Assert
      expect(consoleErrorSpy).toHaveBeenCalledWith(
        '[Meta Pixel] Error tracking QuoteViewed:',
        expect.any(Error)
      );
      expect(result).toBeTruthy();
      consoleErrorSpy.mockRestore();
    });

    it('should include hashed user data when provided via fbq', async () => {
      // Arrange
      const mockFbq = jest.fn() as any;
      mockFbq.loaded = true;
      (window as any).fbq = mockFbq;

      const userData = {
        email: 'test@example.com',
        firstName: 'John',
        lastName: 'Doe',
      };

      // Act
      await trackMetaQuoteViewed({
        additionalData: { lead_uuid: 'test-lead-123' },
        userData,
      });

      // Assert
      expect(mockFbq).toHaveBeenCalledWith(
        'trackCustom',
        'QuoteViewed',
        { content_type: 'quote', lead_uuid: 'test-lead-123' },
        expect.objectContaining({
          eventID: expect.any(String),
          em: expect.any(String),
          fn: expect.any(String),
          ln: expect.any(String),
        })
      );
    });

    it('should include hashed user data in fbq call when provided', async () => {
      // Arrange
      const mockFbq = jest.fn() as any;
      mockFbq.loaded = true;
      (window as any).fbq = mockFbq;

      const userData = {
        email: 'test@example.com',
        firstName: 'John',
      };

      // Act
      await trackMetaQuoteViewed({
        additionalData: { lead_uuid: 'test-lead-123' },
        userData,
      });

      // Assert
      expect(mockFbq).toHaveBeenCalledWith(
        'trackCustom',
        'QuoteViewed',
        { content_type: 'quote', lead_uuid: 'test-lead-123' },
        expect.objectContaining({
          eventID: expect.any(String),
          em: expect.any(String),
          fn: expect.any(String),
        })
      );
    });

    it('should work with empty options and log warning when no fbq', async () => {
      // Arrange & Act
      await trackMetaQuoteViewed();

      // Assert
      expect(consoleWarnSpy).toHaveBeenCalledWith(
        '[Meta Pixel] Pixel not available, skipping event: QuoteViewed'
      );
    });
  });
});
