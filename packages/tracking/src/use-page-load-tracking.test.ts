import { renderHook } from '@testing-library/react';
import { act } from 'react-dom/test-utils';
import { track } from './track';
import usePageLoadTracking from './use-page-load-tracking';

jest.mock('./track', () => ({
  track: jest.fn(),
  page: jest.fn(),
}));

describe('usePageLoadTracking', () => {
  let addEventListenerSpy;
  let _removeEventListenerSpy;
  let loadListener;
  let originalReadyStateDescriptor;

  beforeEach(() => {
    Object.defineProperty(document, 'readyState', {
      value: 'loading',
      writable: true,
    });
    originalReadyStateDescriptor = Object.getOwnPropertyDescriptor(document, 'readyState');
    addEventListenerSpy = jest.spyOn(window, 'addEventListener');
    _removeEventListenerSpy = jest.spyOn(window, 'removeEventListener');

    renderHook(() => {
      usePageLoadTracking();
    });

    loadListener = addEventListenerSpy.mock.calls.find(([event]) => event === 'load');
  });

  afterEach(() => {
    Object.defineProperty(document, 'readyState', originalReadyStateDescriptor);
    jest.clearAllMocks();
  });

  it('should call track function on load event when document.readyState is not complete', () => {
    expect(loadListener).toBeTruthy();

    act(() => {
      loadListener[1]({}); // Simulate load event
    });

    expect(track).toHaveBeenCalledWith('loaded', { target: 'page' });
  });

  it('should call track function immediately if document.readyState is complete', () => {
    Object.defineProperty(document, 'readyState', {
      value: 'complete',
      writable: true,
    });

    expect(loadListener).toBeTruthy();

    act(() => {
      loadListener[1]({}); // Simulate load event
    });

    expect(track).toHaveBeenCalledWith('loaded', { target: 'page' });
  });
});
