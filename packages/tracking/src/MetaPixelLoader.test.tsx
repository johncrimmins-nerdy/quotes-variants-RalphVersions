import { render, waitFor } from '@testing-library/react';
import { MetaPixelLoader } from './MetaPixelLoader';

describe('MetaPixelLoader', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    jest.resetModules();
    process.env = { ...originalEnv };
    document.head.innerHTML = '';
    document.body.innerHTML = '';
    delete (window as any).fbq;
    delete (window as any)._fbq;
  });

  afterEach(() => {
    process.env = originalEnv;
    jest.restoreAllMocks();
  });

  it('should not render script if pixelId is missing', () => {
    render(<MetaPixelLoader pixelId="" />);
    const script = document.querySelector('script[src*="connect.facebook.net"]');
    expect(script).toBeNull();
  });

  it('should render script and initialize fbq when pixelId is provided', async () => {
    render(<MetaPixelLoader loadDelay={0} pixelId="123456" />);

    await waitFor(() => {
      const script = document.querySelector('script[src*="connect.facebook.net"]');
      expect(script).toBeInTheDocument();
    });

    expect(window).toHaveProperty('fbq');
    expect((window as any).fbq).toBeInstanceOf(Function);
  });

  it('should capture fbclid from URL and set cookie', () => {
    // Mock window.location
    Object.defineProperty(window, 'location', {
      value: {
        hostname: 'www.test.com',
        href: 'http://localhost/?fbclid=test-fbclid-123',
        search: '?fbclid=test-fbclid-123',
      },
      writable: true,
    });

    // Mock document.cookie
    let cookieStore: string[] = [];
    Object.defineProperty(document, 'cookie', {
      configurable: true,
      get: () => cookieStore.join('; '),
      set: (val: string) => {
        cookieStore.push(val);
      },
    });

    render(<MetaPixelLoader pixelId="123456" />);

    // Check if cookie was set
    const fbcCookie = cookieStore.find((c) => c.includes('_fbc=fb.1.'));
    expect(fbcCookie).toBeDefined();
    expect(fbcCookie).toContain('test-fbclid-123');
  });

  it('should not capture fbclid if not present in URL', () => {
    Object.defineProperty(window, 'location', {
      value: {
        hostname: 'www.test.com',
        href: 'http://localhost/',
        search: '',
      },
      writable: true,
    });

    // Mock document.cookie
    let cookieStore: string[] = [];
    Object.defineProperty(document, 'cookie', {
      configurable: true,
      get: () => cookieStore.join('; '),
      set: (val: string) => {
        cookieStore.push(val);
      },
    });

    render(<MetaPixelLoader pixelId="123456" />);

    // Check if cookie was NOT set
    const fbcCookie = cookieStore.find((c) => c.includes('_fbc='));
    expect(fbcCookie).toBeUndefined();
  });

  it('should not reload script if already exists', async () => {
    jest.useFakeTimers();

    // Add script manually
    const script = document.createElement('script');
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);

    render(<MetaPixelLoader loadDelay={0} pixelId="123456" />);
    jest.advanceTimersByTime(0);

    // Script should still be there (only one)
    const scripts = document.querySelectorAll('script[src*="fbevents.js"]');
    expect(scripts).toHaveLength(1);

    jest.useRealTimers();
  });

  it('should initialize fbq on script load', async () => {
    jest.useFakeTimers();
    render(<MetaPixelLoader loadDelay={100} pixelId="123456" />);

    jest.advanceTimersByTime(100);

    const script = document.querySelector(
      'script[src*="connect.facebook.net"]'
    ) as HTMLScriptElement;
    expect(script).toBeInTheDocument();

    // Trigger onload
    const consoleLogSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

    // Ensure fbq stub is present
    expect((window as any).fbq).toBeDefined();

    if (script.onload) {
      (script.onload as any)();
    }

    const fbq = (window as any).fbq;
    // Check queue for calls
    // ['init', '123456']
    // ['track', 'PageView']
    expect(fbq.queue).toContainEqual(['init', '123456']);
    expect(fbq.queue).toContainEqual(['track', 'PageView']);

    consoleLogSpy.mockRestore();
    jest.useRealTimers();
  });

  it('should handle error when loading script throws', () => {
    jest.useFakeTimers();

    // Mock document.createElement to throw ONLY for script tags
    const originalCreateElement = document.createElement.bind(document);
    jest
      .spyOn(document, 'createElement')
      .mockImplementation((tagName: string, options?: ElementCreationOptions) => {
        if (tagName.toLowerCase() === 'script') {
          throw new Error('Create element error');
        }
        return originalCreateElement(tagName, options);
      });

    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    render(<MetaPixelLoader loadDelay={0} pixelId="123456" />);
    jest.advanceTimersByTime(0);

    expect(consoleErrorSpy).toHaveBeenCalledWith(
      '[Meta Pixel] Error loading script:',
      expect.any(Error)
    );

    consoleErrorSpy.mockRestore();
    jest.spyOn(document, 'createElement').mockRestore(); // Restore
    jest.useRealTimers();
  });

  it('should handle script load error', () => {
    jest.useFakeTimers();
    render(<MetaPixelLoader loadDelay={0} pixelId="123456" />);
    jest.advanceTimersByTime(0);

    const script = document.querySelector(
      'script[src*="connect.facebook.net"]'
    ) as HTMLScriptElement;
    expect(script).toBeInTheDocument();

    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    if (script.onerror) {
      (script.onerror as any)('error');
    }

    expect(consoleErrorSpy).toHaveBeenCalledWith('[Meta Pixel] Failed to load script');
    consoleErrorSpy.mockRestore();
    jest.useRealTimers();
  });

  it('should handle error during fbclid capture', () => {
    // Mock window.location to throw error when accessed
    const originalLocation = window.location;
    delete (window as any).location;
    Object.defineProperty(window, 'location', {
      configurable: true,
      get: () => {
        throw new Error('Location access error');
      },
    });

    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    render(<MetaPixelLoader pixelId="123456" />);

    expect(consoleErrorSpy).toHaveBeenCalledWith(
      '[Meta Pixel] Error capturing fbclid:',
      expect.any(Error)
    );

    consoleErrorSpy.mockRestore();
    Object.defineProperty(window, 'location', {
      configurable: true,
      value: originalLocation,
      writable: true,
    });
  });

  it('should stub fbq correctly', () => {
    render(<MetaPixelLoader pixelId="123456" />);

    expect((window as any).fbq).toBeDefined();
    const fbq = (window as any).fbq;

    // Test queue push
    fbq('track', 'TestEvent');
    expect(fbq.queue).toHaveLength(1);
    expect(fbq.queue[0]).toEqual(['track', 'TestEvent']);

    // Test callMethod if it exists (it doesn't in the stub initially, but we cover the line)
    fbq.callMethod = jest.fn();
    fbq('track', 'AnotherEvent');
    expect(fbq.callMethod).toHaveBeenCalledWith('track', 'AnotherEvent');
  });
});
