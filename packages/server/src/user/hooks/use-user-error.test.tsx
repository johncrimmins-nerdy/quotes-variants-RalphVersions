import { renderHook, waitFor } from '@testing-library/react';
import useUser from './use-user';

jest.mock('../user-controller', () => ({
  UserController: jest.fn().mockImplementation(() => ({
    usersMeGet: jest.fn().mockRejectedValue(new Error('mock_error')),
    usersMeConvert: jest.fn().mockRejectedValue(new Error('mock_users_convert_error')),
    createAccount: jest.fn().mockRejectedValue(new Error('mock_create_error')),
    signIn: jest.fn().mockRejectedValue(new Error('mock_sign_in_error')),
  })),
}));

describe('useUser hook that returns values from the user provider context', () => {
  const email = 'mock_email';
  const password = 'mock_password';

  it('fetch errors trigger as expected and get sent to console.error', async () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    const { result } = renderHook(() => useUser());

    await waitFor(() => expect(errorSpy).toHaveBeenCalledWith(new Error('mock_error')));
    expect(result.current.clientID).toBeFalsy();
  });

  it('create errors trigger as expected and get sent to console.error', async () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    const { result } = renderHook(() => useUser());

    await expect(result.current.createUserAndStore({} as any)).rejects.toThrow();
    await waitFor(() => expect(errorSpy).toHaveBeenCalledWith(new Error('mock_create_error')));
  });

  it('sign in errors trigger as expected and get sent to console.error', async () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    const { result } = renderHook(() => useUser());

    await expect(result.current.signInAndStore({ email, password })).rejects.toThrow();
    await waitFor(() => expect(errorSpy).toHaveBeenCalledWith(new Error('mock_sign_in_error')));
  });

  it('userMe convert errors trigger as expected and get sent to console.error', async () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    const { result } = renderHook(() => useUser());

    await expect(result.current.convertUserAndStore()).rejects.toThrow();

    await waitFor(() =>
      expect(errorSpy).toHaveBeenCalledWith(new Error('mock_users_convert_error'))
    );
  });
});
