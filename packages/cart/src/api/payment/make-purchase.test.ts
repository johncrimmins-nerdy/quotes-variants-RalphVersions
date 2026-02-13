import { apiFetch } from '@nrdy-marketing-engine/api-fetch';
import { CartState } from '../../../@types/cart-state';
import makePurchase from './make-purchase';

jest.mock('@nrdy-marketing-engine/api-fetch');
const mockApiFetch = apiFetch as jest.Mock;

describe('makePurchase', () => {
  it('should call apiFetch', async () => {
    const cartState: CartState = {
      client: {
        uuid: 'clientUid',
        firstName: 'firstName',
        lastName: 'lastName',
        email: 'email',
      },
      phoneNumber: 'phoneNumber',
      zipCode: 'zipCode',
      cartPrice: 100,
      catalogItem: {
        id: 'id',
        price_cents: 100,
        duration_seconds: 100,
        item_type_id: 'item_type_id',
      } as any,
    };

    const payload = {
      type: 'PayPalAccount',
      nonce: 'nonce',
      details: {
        username: '',
        billingAddress: {
          line1: 'line1',
          line2: 'line2',
          city: 'city',
          state: 'state',
          postalCode: 'postalCode',
          countryCode: 'countryCode',
        },
      },
    } as any;

    const student = {
      uuid: 'studentId',
    };

    mockApiFetch.mockResolvedValue({ data: 'data' });
    await expect(makePurchase({ cartState, payload, student })).resolves.toEqual({
      data: 'data',
    });

    expect(mockApiFetch).toHaveBeenCalledWith(
      '/v1/clients/clientUid/purchases?enroll_student=true',
      {
        method: 'POST',
        body: JSON.stringify({
          customer_type: 'client',
          customer_id: 'clientUid',
          payment: {
            payment_type: 'PayPalAccount',
            amount_cents: 100,
            currency_code: 'USD',
            nonce: 'nonce',
            billing_address: {
              email: 'email',
              first_name: 'firstName',
              last_name: 'lastName',
              address_1: 'line1',
              address_2: 'line2',
              phone: 'phoneNumber',
              city: 'city',
              state: 'state',
              zip_code: 'postalCode',
              country_code2: 'countryCode',
            },
            number_of_payments: 1,
          },
          phone: 'phoneNumber',
          ok_for_dialer_tou: undefined,
          platform: 'browser',
          student: {
            id: 'studentId',
            name: 'firstName',
            email: 'email',
          },
          items: [
            {
              currency_code: 'USD',
              duration_seconds: 100,
              item_id: 'id',
              item_type_id: 'item_type_id',
              list_price_cents: 100,
              price_cents: 100,
              recommended_price_cents: 100,
              student: {
                email: 'email',
                id: 'studentId',
                name: 'firstName',
              },
            },
          ],
        }),
      }
    );
  });
});
