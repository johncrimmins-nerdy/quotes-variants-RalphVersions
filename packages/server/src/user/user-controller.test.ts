import { apiFetch } from '@nrdy-marketing-engine/api-fetch';
import { ApiFetchError } from '@nrdy-marketing-engine/api-fetch/src/api-fetch';
import { UserController } from './user-controller';

jest.mock('@nrdy-marketing-engine/api-fetch');
const mockApiFetch = apiFetch as jest.MockedFunction<typeof apiFetch>;

describe('UserController', () => {
  beforeEach(() => {
    mockApiFetch.mockClear();
  });

  describe('usersMeGet', () => {
    it('it calls the v1/users/me endpoint', () => {
      mockApiFetch.mockResolvedValue({ data: 'data' });
      const userController = new UserController();

      userController.usersMeGet();

      expect(mockApiFetch).toHaveBeenCalledWith(
        '/v1/users/me?include_entity=true&include_students=true&bypass_user_cache=true'
      );
    });

    describe('calls the v1/users/me but gets rejected', () => {
      it('returns null if the response status is 4xx and err instanceof ApiFetchError', async () => {
        mockApiFetch.mockRejectedValue(
          new ApiFetchError('test-message', 'test-path', {
            status: 400,
          } as any)
        );

        const userController = new UserController();

        userController.usersMeGet().catch((e) => {
          expect(e).toEqual(null);
        });
      });

      it('throws an error if the response status is not 4xx', async () => {
        mockApiFetch.mockRejectedValue({ errors: [{ message: 'test-error' }] });

        const userController = new UserController();

        userController.usersMeGet().catch((e) => {
          expect(e).toEqual({ errors: [{ message: 'test-error' }] });
        });
      });
    });
  });

  describe('usersMeConvert', () => {
    it('calls the v1/users/me/convert endpoint', () => {
      mockApiFetch.mockResolvedValue({ data: 'data' });
      const userController = new UserController();

      userController.usersMeConvert();

      expect(mockApiFetch).toHaveBeenCalledWith('/v1/users/me/convert', {
        body: JSON.stringify({
          cookies: {
            landing_page: 'http://localhost/',
            page: 'http://localhost/',
            referer: 'http://localhost',
          },
        }),
        method: 'POST',
      });
    });

    it('doesnt returns null if the response status is 4xx and err instanceof ApiFetchError', async () => {
      mockApiFetch.mockRejectedValue(
        new ApiFetchError(
          'test-message',
          'test-path',
          {
            status: 400,
          } as any,
          'body'
        )
      );
      const userController = new UserController();

      await userController.usersMeConvert().catch((e) => {
        expect(e.message).toEqual('test-message');
      });
    });

    it('throws an error if the response status is not 4xx', async () => {
      mockApiFetch.mockRejectedValue({ errors: [{ message: 'test-error' }] });
      const userController = new UserController();

      await userController.usersMeConvert().catch((e) => {
        expect(e).toEqual({ errors: [{ message: 'test-error' }] });
      });
    });
  });

  describe('createAccount', () => {
    it('calls the v1/users endpoint with the valid data and resolves', () => {
      mockApiFetch.mockResolvedValue({ data: 'data' });
      const userController = new UserController();

      userController.createAccount(
        {
          id: 'id',
          countryCode: 'US',
          jurisdictionId: 1,
          email: 'test-email',
          password: 'pw',
          firstName: 'first name',
          lastName: 'last name',
          lead_uuid: '123',
        },
        null
      );

      expect(mockApiFetch).toHaveBeenCalledWith('/v1/users', {
        body: JSON.stringify({
          additional_lead_data: { lead_form: {} },
          cookies: {
            landing_page: 'http://localhost/',
            page: 'http://localhost/',
            referer: 'http://localhost',
          },
          email: 'test-email',
          first_name: 'first name',
          last_name: 'last name',
          lead_uuid: '123',
          password: 'pw',
          type: 'ecommerce_checkout',
        }),
        method: 'POST',
      });
    });

    it('calls the v1/users endpoint with the invalid data and rejects with with errors', async () => {
      mockApiFetch.mockRejectedValue({ errors: [{ message: 'test-error' }] });
      const userController = new UserController();

      await userController
        .createAccount(
          {
            id: 'id',
            countryCode: 'US',
            jurisdictionId: 1,
            email: 'test-email',
            password: 'pw',
            firstName: 'first name',
            lastName: 'last name',
          },
          null
        )
        .catch((e) => {
          expect(e).toEqual({ errors: [{ message: 'test-error' }] });
        });
    });

    it('returns null if the response status is 4xx and err instanceof ApiFetchError', async () => {
      mockApiFetch.mockRejectedValue(
        new ApiFetchError(
          'Your email address is already associated with an existing account.',
          'test-path',
          {
            status: 400,
          } as any,
          ''
        )
      );
      const userController = new UserController();

      await userController
        .createAccount(
          {
            id: 'id',
            countryCode: 'US',
            jurisdictionId: 1,
            email: 'test-email',
            password: 'pw',
            firstName: 'first name',
            lastName: 'last name',
          },
          null
        )
        .catch((res) => {
          expect(res).toEqual(
            new Error('Your email address is already associated with an existing account.')
          );
        });
    });
  });

  describe('signIn', () => {
    it('calls the /v1/users/login endpoint with the valid data and resolves', () => {
      mockApiFetch.mockResolvedValue({ data: 'data' });
      const userController = new UserController();

      userController.signIn({
        email: 'test-email',
        password: 'pw',
      });

      expect(mockApiFetch).toHaveBeenCalledWith('/v1/users/login', {
        body: JSON.stringify({
          email: 'test-email',
          password: 'pw',
          cookies: {
            page: 'http://localhost/',
            referer: '',
            landing_page: 'http://localhost/',
          },
        }),
        method: 'POST',
      });
    });

    it('calls the /v1/users/login endpoint with the invalid data and rejects with with errors', async () => {
      mockApiFetch.mockRejectedValue({ errors: [{ message: 'Error occurred during login' }] });
      const userController = new UserController();

      await userController
        .signIn({
          email: 'test-email',
          password: 'pw',
        })
        .catch((e) => {
          expect(e).toEqual(new Error('Error occurred during login'));
        });
    });

    it('returns null if the response status is 4xx and err instanceof ApiFetchError', async () => {
      mockApiFetch.mockRejectedValue(
        new ApiFetchError('test-message', 'test-path', {
          status: 400,
        } as any)
      );
      const userController = new UserController();

      await userController
        .signIn({
          email: 'test-email',
          password: 'pw',
        })
        .catch((e) => {
          expect(e).toEqual(new Error('User not found with this email and password'));
        });
    });
  });
});
