import { render } from '@testing-library/react';
import NewrelicSetup from './newrelic-setup';

const originalWindow = { ...window };
const originalDocument = { ...document };

describe('newrelicSetup', () => {
  afterEach(() => {
    window = originalWindow;
    document = originalDocument;
  });

  beforeEach(() => {
    Object.defineProperty(window, 'performance', {
      configurable: true,
      value: {
        getEntriesByType: jest.fn().mockReturnValue([
          { name: 'first-paint', startTime: 2000 },
          { name: 'first-contentful-paint', startTime: 3000 },
        ]),
        timing: {
          domInteractive: 1,
          navigationStart: 0,
        } as any,
      },
    });

    global.newrelic = {
      setCustomAttribute: jest.fn(),
      setErrorHandler: jest.fn(),
    };

    Object.defineProperty(document, 'cookie', {
      configurable: true,
      value:
        'server_timing=cdn-cache-hit,cache:desc="hit-cdn",cdn-pop:desc="HIO50-C2",cdn-rid:desc="BOBkRkrPfbD7GHfVm4adk9sFJFcgCiQKkrUo1dtVY1aTS1dVNp3cLg==",cdn-hit-layer:desc="EDGE",cdn-upstream-fbl:dur=5,cdn-downstream-fbl:dur=6; domain=.varsitytutors.com; secure',
    });

    Object.defineProperty(navigator, 'userAgent', {
      configurable: true,
      value: 'jest',
    });
  });

  it('sets custom attributes', () => {
    render(<NewrelicSetup />);
    const n = global.newrelic;

    expect(n.setCustomAttribute).toHaveBeenCalledWith('domInteractive', expect.any(Number));
    expect(n.setCustomAttribute).toHaveBeenCalledWith('firstPaint', expect.any(Number));
    expect(n.setCustomAttribute).toHaveBeenCalledWith('cache', 'hit-cdn');
    expect(n.setCustomAttribute).toHaveBeenCalledWith('isBot', expect.any(String));
    expect(n.setCustomAttribute).toHaveBeenCalledWith('userAgent', expect.any(String));
    expect(n.setCustomAttribute).toHaveBeenCalledWith('cache', expect.any(String));
  });

  it('sets up newrelic filtering', () => {
    const n = global.newrelic;
    n.setErrorHandler.mockImplementation((fn) => expect(fn('error')).toBe(true));
    render(<NewrelicSetup />);

    // Edge
    Object.defineProperty(navigator, 'userAgent', {
      configurable: true,
      value:
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36 Edg/123.0.2420.97',
    });
    n.setErrorHandler.mockImplementation((fn) => expect(fn('error')).toBe(false));
    render(<NewrelicSetup />);

    // Firefox
    Object.defineProperty(navigator, 'userAgent', {
      configurable: true,
      value: 'Mozilla/5.0 (platform; rv:geckoversion) Gecko/geckotrail Firefox/32',
    });
    n.setErrorHandler.mockImplementation((fn) => expect(fn('error')).toBe(false));
    render(<NewrelicSetup />);

    // Chrome
    Object.defineProperty(navigator, 'userAgent', {
      configurable: true,
      value:
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    });
    n.setErrorHandler.mockImplementation((fn) => expect(fn('error')).toBe(false));
    render(<NewrelicSetup />);

    // Safari
    Object.defineProperty(navigator, 'userAgent', {
      configurable: true,
      value:
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_4_1) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4.1 Safari/605.1.15',
    });
    n.setErrorHandler.mockImplementation((fn) => expect(fn('error')).toBe(false));
    render(<NewrelicSetup />);
  });

  it('falls back to server-timing in performance', () => {
    Object.defineProperty(document, 'cookie', {
      configurable: true,
      value: '',
    });

    const n = global.newrelic;
    render(<NewrelicSetup />);

    expect(n.setCustomAttribute).toHaveBeenCalledWith('domInteractive', expect.any(Number));
    expect(n.setCustomAttribute).toHaveBeenCalledWith('firstPaint', expect.any(Number));
    expect(n.setCustomAttribute).toHaveBeenCalledWith('isBot', expect.any(String));
    expect(n.setCustomAttribute).toHaveBeenCalledWith('userAgent', expect.any(String));
    expect(n.setCustomAttribute).toHaveBeenCalledWith('cache', 'none');
  });

  it('does nothing if newrelic is not defined', () => {
    global.newrelic = null;
    expect(() => render(<NewrelicSetup />)).not.toThrow();
  });
});
