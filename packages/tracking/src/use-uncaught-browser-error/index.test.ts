import { renderHook } from '@testing-library/react';
import useUncaughtBrowserError from '.';

let consoleWarnSpy: jest.SpyInstance;
let addEventListenerSpy: jest.SpyInstance;
let removeEventListenerSpy: jest.SpyInstance;
let newrelicAddPageActionSpy: jest.Func;

describe('useUncaughtBrowserError', () => {
  beforeEach(() => {
    consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
    addEventListenerSpy = jest.spyOn(window, 'addEventListener');
    removeEventListenerSpy = jest.spyOn(window, 'removeEventListener');
    newrelicAddPageActionSpy = jest.fn();
    window['newrelic'] = {
      addPageAction: newrelicAddPageActionSpy,
    };
  });

  afterEach(() => {
    consoleWarnSpy.mockRestore();
    addEventListenerSpy.mockRestore();
    removeEventListenerSpy.mockRestore();
    delete window['newrelic'];
  });
  it('registers event listener for unhandledrejection', () => {
    renderHook(() => useUncaughtBrowserError());
    expect(addEventListenerSpy).toHaveBeenCalledWith('unhandledrejection', expect.any(Function));
  });

  it('logs unhandled promise rejection and prevents default', () => {
    const { unmount } = renderHook(() => useUncaughtBrowserError());
    const eventHandler = addEventListenerSpy.mock.calls[0][1];
    const mockEvent = {
      preventDefault: jest.fn(),
      reason: new Error(),
    };

    eventHandler(mockEvent);

    expect(consoleWarnSpy).toHaveBeenCalledWith('UNHANDLED PROMISE REJECTION', mockEvent.reason);
    expect(newrelicAddPageActionSpy).toHaveBeenCalledWith('PromiseRejectionEvent', {
      error: String(mockEvent.reason),
      stack: mockEvent.reason?.stack,
    });
    expect(mockEvent.preventDefault).toHaveBeenCalled();

    unmount();
    expect(removeEventListenerSpy).toHaveBeenCalledWith('unhandledrejection', expect.any(Function));
  });
});
