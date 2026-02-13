import { logError } from '@nrdy-marketing-engine/error-handling';
import { act, renderHook } from '@testing-library/react';
import fetch from 'jest-fetch-mock';
import useValidateEmail from '.';

jest.mock('@nrdy-marketing-engine/error-handling');
jest.mock('react-hook-form', () => ({
  useWatch: jest.fn(({ name }: { name: string }) => name),
}));
jest.mock('@nrdy-marketing-engine/forms/src/tracking-utils/freemium-forms-loggers');

describe('validateEmail', () => {
  it('returns false if email exists', async () => {
    fetch.mockResponseOnce(JSON.stringify({ type: 2 }), { status: 200 });

    const control = { setError: jest.fn() } as any;
    const { result } = renderHook(() => useValidateEmail({ control }));

    expect(await act(() => result.current.validateEmail())).toBe(false);
    expect(control.setError).toHaveBeenCalledWith('email', {
      message: 'This email address is already in use',
      type: 'custom',
    });
  });

  it('returns true if email does not exist', async () => {
    fetch.mockResponseOnce('{}', { status: 404 });

    const control = { setError: jest.fn() } as any;
    const { result } = renderHook(() => useValidateEmail({ control }));

    expect(await act(() => result.current.validateEmail())).toBe(true);
    expect(control.setError).not.toHaveBeenCalled();
  });

  it('logs API errors', async () => {
    fetch.mockRejectOnce(new Error('API error'));

    const control = { setError: jest.fn() } as any;
    const { result } = renderHook(() => useValidateEmail({ control }));

    expect(await act(() => result.current.validateEmail())).toBe(false);
    expect(control.setError).toHaveBeenCalledWith('email', {
      message: 'An error occurred checking your email',
      type: 'custom',
    });
    expect(logError).toHaveBeenCalled();
  });
});
