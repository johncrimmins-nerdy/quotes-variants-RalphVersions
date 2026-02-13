import apiFetch from '@nrdy-marketing-engine/api-fetch/src/api-fetch';
import UserContextFetch from '@nrdy-marketing-engine/organic/app/helpers/user-context-fetch';
import makeEnrollment from '.';
import * as fixtures from '../../../fixtures';

jest.mock('@nrdy-marketing-engine/api-fetch/src/api-fetch');
const mockApiFetch = apiFetch as jest.MockedFunction<typeof apiFetch>;

jest.mock('../fetch-enrollment', () =>
  jest.fn().mockImplementation(() => Promise.resolve(fixtures.enrollment))
);

jest.mock('next/headers', () => ({
  cookies: jest.fn(() => ({
    get: jest.fn(() => ({ name: 'vt_authentication_token', value: 'token' })),
  })),
}));

jest.mock('newrelic', () => ({ noticeError: jest.fn() }));

describe('makeEnrollment', () => {
  describe('as client', () => {
    it('submits the enrollment', async () => {
      jest
        .spyOn(UserContextFetch.prototype, 'students', 'get')
        .mockResolvedValue(fixtures.students);

      jest
        .spyOn(UserContextFetch.prototype, 'me', 'get')
        .mockResolvedValue({ entity: { is_client: true } } as any);

      jest
        .spyOn(UserContextFetch.prototype, 'clientData', 'get')
        .mockResolvedValue(fixtures.clientData);

      await makeEnrollment({
        client: fixtures.clientData,
        enrollment: fixtures.enrollment,
        student: fixtures.students[0],
      });

      expect(mockApiFetch).toHaveBeenCalledWith(
        `/v1/clients/${fixtures.clientData.uuid}/purchases?enroll_student=true`,
        {
          body: JSON.stringify({
            customer_id: '1',
            customer_type: 'client',
            items: [
              {
                currency_code: 'USD',
                duration_seconds: 0,
                item_id: '1',
                item_type_id: '1',
                list_price_cents: 0,
                price_cents: 0,
                recommended_price_cents: 0,
                student: {
                  email: 'client@example.com',
                  id: '1',
                  name: 'Test Student',
                },
              },
            ],
            ok_for_dialer_tou: true,
            payment: {
              amount_cents: 0,
              billing_address: {
                email: 'client@example.com',
                first_name: 'Test',
                last_name: 'Client',
              },
              number_of_payments: 1,
            },
            platform: 'browser',
            student: {
              email: 'client@example.com',
              id: '1',
              name: 'Test Student',
            },
          }),
          method: 'POST',
        }
      );
    });
  });

  describe('as student', () => {
    it('submits the enrollment', async () => {
      jest
        .spyOn(UserContextFetch.prototype, 'students', 'get')
        .mockResolvedValue(fixtures.students);

      jest
        .spyOn(UserContextFetch.prototype, 'me', 'get')
        .mockResolvedValue({ entity: { is_client: false } } as any);

      await makeEnrollment({
        client: fixtures.clientData,
        enrollment: fixtures.enrollment,
        student: {
          ...fixtures.students[0],
          client: {
            id: '1',
            uuid: '1',
          },
        },
      });

      expect(mockApiFetch).toHaveBeenCalledWith('/v1/purchases?skip_payment=true', {
        body: JSON.stringify({
          customer_id: '1',
          customer_type: 'client',
          items: [
            {
              duration_seconds: 0,
              item_id: '1',
            },
          ],
          payment: {},
          student: {
            id: '1',
          },
        }),
        method: 'POST',
      });
    });
  });
});
