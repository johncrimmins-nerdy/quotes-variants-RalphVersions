import apiFetch from '@nrdy-marketing-engine/api-fetch/src/api-fetch';
import UserContextFetch from '.';

jest.mock('@nrdy-marketing-engine/api-fetch/src/api-fetch');
const mockApiFetch = apiFetch as jest.MockedFunction<typeof apiFetch>;

jest.mock('next/headers', () => ({
  cookies: jest.fn(() => ({
    get: jest.fn(() => ({ name: 'vt_authentication_token', value: 'token' })),
  })),
}));

describe('UserContextFetch', () => {
  describe('constructor', () => {
    it('sets token and isLoggedIn', () => {
      const userContextFetch = new UserContextFetch();
      expect(userContextFetch.token).toEqual('token');
      expect(userContextFetch.isLoggedIn).toEqual(true);
    });
  });

  describe('me', () => {
    it('returns and caches the user from the api', async () => {
      const userContextFetch = new UserContextFetch();

      mockApiFetch.mockResolvedValue({ id: '123' });
      expect(await userContextFetch.me).toEqual({ id: '123' });
      expect(await userContextFetch.me).toEqual({ id: '123' });
      expect(mockApiFetch).toHaveBeenCalledWith(
        '/v1/users/me?include_entity=true&include_students=true&bypass_user_cache=true',
        { token: 'token' }
      );
      expect(mockApiFetch).toHaveBeenCalledTimes(1);
    });

    it('sets isLoggedIn to false and throws if the api call fails', async () => {
      const userContextFetch = new UserContextFetch();

      mockApiFetch.mockRejectedValue(new Error());
      await expect(userContextFetch.me).rejects.toThrow('Not logged in');
      expect(userContextFetch.isLoggedIn).toEqual(false);
    });

    it('throws an error if not logged in', async () => {
      const userContextFetch = new UserContextFetch();
      userContextFetch.isLoggedIn = false;
      await expect(userContextFetch.me).rejects.toThrow('Not logged in');
    });
  });

  describe('userContext', () => {
    it('returns the user context', async () => {
      const userContextFetch = new UserContextFetch();

      userContextFetch['_me'] = {
        entity: { client_uuid: '456' } as any,
        students: [],
        token: null,
      };
      expect(await userContextFetch.userContext).toEqual({
        clientID: '456',
        loading: false,
        user: userContextFetch['_me'],
      });
    });

    it('returns an empty context if user is not logged in', async () => {
      const userContextFetch = new UserContextFetch();

      userContextFetch.isLoggedIn = false;
      expect(await userContextFetch.userContext).toEqual({
        clientID: null,
        loading: false,
        user: null,
      });
    });
  });

  describe('clientData', () => {
    it('returns the client data', async () => {
      const userContextFetch = new UserContextFetch();

      mockApiFetch.mockResolvedValueOnce({ entity: { client_uuid: '1' } }); // me
      mockApiFetch.mockResolvedValueOnce({ id: '456' }); // client
      expect(await userContextFetch.clientData).toEqual({ id: '456' });
      expect(mockApiFetch).toHaveBeenLastCalledWith(`/vtwa/v5/clients/1`, { token: 'token' });
    });

    it('throws an error if not logged in', async () => {
      const userContextFetch = new UserContextFetch();
      userContextFetch.isLoggedIn = false;
      await expect(userContextFetch.clientData).rejects.toThrow('Not logged in');
    });
  });

  describe('students', () => {
    it('returns the client students', async () => {
      const userContextFetch = new UserContextFetch();

      userContextFetch['_me'] = {
        entity: {} as any,
        students: [{ id: '123' }] as any,
        token: null,
      };

      expect(await userContextFetch.students).toEqual([{ id: '123' }]);
    });
  });
});
