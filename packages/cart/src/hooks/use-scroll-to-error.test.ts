import { renderHook } from '@testing-library/react';
import useScrollToError from './use-scroll-to-error';

describe('useScrollToError', () => {
  const errors = {
    email: {
      type: 'required',
      message: 'Email is required',
      ref: {
        name: 'email',
      },
    },
    password: {
      type: 'required',
      message: 'Password is required',
      ref: {
        name: 'password',
      },
    },
  };

  const container = {
    current: {
      querySelector: jest.fn(),
    },
  } as any;

  const scrollTo = jest.fn();

  beforeEach(() => {
    container.current.querySelector.mockReset();
    window.scrollTo = scrollTo;
  });

  it('should scroll to the first error', () => {
    container.current.querySelector.mockReturnValueOnce({
      getBoundingClientRect: () => ({
        top: 100,
      }),
    });

    const { result } = renderHook(() => useScrollToError(container));
    result.current(errors);

    expect(scrollTo).toHaveBeenCalledWith({ top: 20, behavior: 'smooth' });
  });

  it('should not scroll if no error', () => {
    const { result } = renderHook(() => useScrollToError(container));
    result.current({});

    expect(scrollTo).not.toHaveBeenCalled();
  });
});
