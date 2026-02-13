import { transformMeToClient } from '@nrdy-marketing-engine/cart/src/api/user/create-account';
import createStudent from '@nrdy-marketing-engine/cart/src/api/user/create-student';
import getStudents from '@nrdy-marketing-engine/cart/src/api/user/fetch-student';
import { act, renderHook, waitFor } from '@testing-library/react';
import useUser from './use-user';

jest.mock('@nrdy-marketing-engine/cart/src/api/user/create-student');

const mockCreateStudent = createStudent as jest.MockedFunction<typeof createStudent>;

jest.mock('@nrdy-marketing-engine/cart/src/api/user/fetch-student');

const mockLdClient = { identify: jest.fn() };
jest.mock('launchdarkly-react-client-sdk', () => ({ useLDClient: () => mockLdClient }));

const mockGetStudents = getStudents as jest.MockedFunction<typeof getStudents>;

const mockUsersMeGet = jest.fn();

jest.mock('../user-controller', () => ({
  UserController: jest.fn().mockImplementation(() => ({
    usersMeGet: () => mockUsersMeGet(),
    createAccount: jest.fn().mockResolvedValue({
      userID: 'abc123',
    }),
    usersMeConvert: jest.fn().mockResolvedValue({
      entity: { is_client: true, name: 'mock_user', client_uuid: 'mock_uuid' },
      students: [],
    }),
    signIn: jest.fn().mockResolvedValue({
      entity: { is_client: true, name: 'mock_user', client_uuid: 'mock_uuid' },
      students: [],
    }),
  })),
}));

describe('useUser hook that returns values from the user provider context', () => {
  beforeEach(() => {
    mockUsersMeGet.mockResolvedValue({
      entity: {
        is_client: true,
        name: 'mock_user',
        client_uuid: 'mock_uuid',
        role: 'tutor',
        email: 'test@test.com',
      },
      students: [],
    });
  });
  it('returns the clientID, students, and user', async () => {
    const { result } = renderHook(() => useUser());

    await waitFor(() => {
      expect(result.current.clientID).toEqual('mock_uuid');
      expect(result.current.user).toEqual({
        entity: {
          client_uuid: 'mock_uuid',
          is_client: true,
          name: 'mock_user',
          role: 'tutor',
          email: 'test@test.com',
        },
        students: [],
      });
    });
  });

  it('calling createUserAndStore calls the createAccount mock method', async () => {
    const { result } = renderHook(() => useUser());

    result.current.createUserAndStore({ name: 'mock_client' } as any);
    await waitFor(() => {
      expect(result.current.clientID).toEqual('mock_uuid');
      expect(result.current.user).toEqual({
        entity: {
          client_uuid: 'mock_uuid',
          is_client: true,
          name: 'mock_user',
          role: 'tutor',
          email: 'test@test.com',
        },
        students: [],
      });
    });
  });

  it('When there is already a student it still returns data', async () => {
    mockUsersMeGet.mockResolvedValue({
      entity: {
        is_client: true,
        name: 'mock_user',
        client_uuid: 'mock_uuid',
        role: 'tutor',
        email: 'test@test.com',
      },
      students: [{ uuid: '123' }],
    });
    const { result } = renderHook(() => useUser());

    const user = await result.current.createUserAndStore({ name: 'mock_client' } as any);
    expect(user).toEqual({
      entity: {
        is_client: true,
        name: 'mock_user',
        client_uuid: 'mock_uuid',
        role: 'tutor',
        email: 'test@test.com',
      },
      students: [{ uuid: '123' }],
    });
    await waitFor(() => {
      expect(result.current.clientID).toEqual('mock_uuid');
      expect(result.current.user).toEqual({
        entity: {
          client_uuid: 'mock_uuid',
          is_client: true,
          name: 'mock_user',
          role: 'tutor',
          email: 'test@test.com',
        },
        students: [{ uuid: '123' }],
      });
    });
  });

  it('calling signInAndStore calls the signIn mock method', async () => {
    const { result } = renderHook(() => useUser());

    result.current.signInAndStore({ name: 'mock_client' } as any);
    await waitFor(() => {
      expect(result.current.clientID).toEqual('mock_uuid');
      expect(result.current.user).toEqual({
        entity: {
          client_uuid: 'mock_uuid',
          is_client: true,
          name: 'mock_user',
          role: 'tutor',
          email: 'test@test.com',
        },
        students: [],
      });
    });
  });

  it('calling convertUserAndStore calls the usersMeConvert mock method', async () => {
    const { result } = renderHook(() => useUser());

    result.current.convertUserAndStore();
    await waitFor(() => {
      expect(result.current.clientID).toEqual('mock_uuid');
      expect(result.current.user).toEqual({
        entity: {
          client_uuid: 'mock_uuid',
          is_client: true,
          name: 'mock_user',
          role: 'tutor',
          email: 'test@test.com',
        },
        students: [],
      });
    });
  });

  it('logouts the user if the user is a tutor or student and logoutRef is true', async () => {
    const originalLocation = window.location;
    delete window.location;
    window.location = { href: 'https://example.com/membership/checkout', search: '?test' } as any;

    const { result } = renderHook(() => useUser());

    await act(async () => {
      await result.current.signInAndStore({ email: 'test@test.com', password: 'password' });
    });

    await waitFor(() => {
      expect(window.sessionStorage.getItem('emailError-?test')).toBe('true');
      expect(window.sessionStorage.getItem('email-?test')).toBe('test@test.com');
      expect(window.location.href).toContain(
        '/nme/logout?redirect_to=https://example.com/membership/checkout'
      );
    });

    window.location = originalLocation;
  });
  it('Creates a student on createAccount if the user is a client and has no students', async () => {
    mockCreateStudent.mockResolvedValueOnce({ name: 'mock_student' });
    const { result } = renderHook(() => useUser());

    await act(async () => {
      await result.current.createUserAndStore({ name: 'mock_client' } as any);
    });

    await waitFor(() => {
      expect(result.current.clientID).toEqual('mock_uuid');
      expect(result.current.user).toEqual({
        entity: {
          client_uuid: 'mock_uuid',
          is_client: true,
          name: 'mock_user',
          role: 'tutor',
          email: 'test@test.com',
        },
        students: [],
      });
      expect(mockCreateStudent).toHaveBeenCalledWith(transformMeToClient(result.current.user));
    });
  });

  it('Correctly sets students', async () => {
    mockGetStudents.mockResolvedValueOnce([{ first_name: 'mock_student' }] as any);
    mockUsersMeGet.mockResolvedValueOnce({
      entity: {
        is_client: true,
        name: 'mock_user',
        client_uuid: 'mock_uuid',
        role: 'tutor',
        email: 'test@test.com',
      },
      students: [{ uuid: '123' }],
    });
    Object.defineProperty(window, 'location', {
      value: {
        href: 'https://example.com/membership/checkout',
      },
      writable: true,
    });
    const { result } = renderHook(() => useUser());

    await waitFor(() => {
      expect(result.current.studentsError).toEqual(null);
      expect(result.current.students).toEqual([{ first_name: 'mock_student' }]);
    });
  });

  it('Notifies error and sets studentError if getStudents fails', async () => {
    mockGetStudents.mockRejectedValueOnce(new Error('Test error'));
    mockUsersMeGet.mockResolvedValueOnce({
      entity: {
        is_client: true,
        name: 'mock_user',
        client_uuid: 'mock_uuid',
        role: 'tutor',
        email: 'test@test.com',
      },
      students: [{ uuid: '123' }],
    });
    Object.defineProperty(window, 'location', {
      value: {
        href: 'https://example.com/membership/checkout',
      },
      writable: true,
    });
    const { result } = renderHook(() => useUser());

    await waitFor(() => {
      expect(result.current.studentsError).toEqual(new Error('Test error'));
    });
  });
});
