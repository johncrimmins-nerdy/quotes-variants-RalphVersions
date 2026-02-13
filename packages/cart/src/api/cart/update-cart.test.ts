import fetch from 'jest-fetch-mock';
import updateCart from './update-cart';

process.env.NEXT_PUBLIC_VT_API_ENDPOINT = 'https://api.example.com';

const updateCartResponse = {
  data: {
    type: 'carts',
    id: 'e824207f-7982-4bb4-be3e-799f9ce2820c',
    attributes: {
      cart_type: 'checkout',
      created_at: '2023-09-22T15:20:31Z',
      created_by: '13TPRd8DqUm_uu2KTrqyEQ',
      error_codes: null,
      final_price_cents: 12000,
      is_active: true,
      is_valid: false,
      owner_id: '2987893b-5892-4e90-83f9-d51b516c57a6',
      owner_type: 'client',
      promo_codes: null,
      status: 'ready_for_checkout',
      updated_at: '2023-09-22T15:40:48Z',
      updated_by: '13TPRd8DqUm_uu2KTrqyEQ',
      user_id: '13TPRd8DqUm_uu2KTrqyEQ',
      warning_codes: null,
    },
    relationships: {
      line_items: {
        data: [
          {
            type: 'line_items',
            id: '5e658505-085f-48a5-b7fa-9e10b2654238',
          },
        ],
      },
    },
  },
  included: [
    {
      type: 'line_items',
      id: '5e658505-085f-48a5-b7fa-9e10b2654238',
      attributes: {
        cart_id: 'e824207f-7982-4bb4-be3e-799f9ce2820c',
        created_at: '2023-09-22T15:20:32Z',
        created_by: '13TPRd8DqUm_uu2KTrqyEQ',
        error_codes: [
          {
            code: 'student_not_specified',
            detail: 'student info not specified',
          },
        ],
        errors: ['student info not specified'],
        external_id: '39b1cd67-e6e8-445c-b6c4-176a6d6cf347',
        final_price_cents: 12000,
        is_valid: false,
        original_price_cents: 12000,
        price_cents: 12000,
        promotions: null,
        quote_id: '',
        student: null,
        updated_at: '2023-09-22T15:20:32Z',
        updated_by: '13TPRd8DqUm_uu2KTrqyEQ',
      },
    },
  ],
};

describe('updateCart', () => {
  it('updates cart', async () => {
    fetch.mockResponseOnce(JSON.stringify(updateCartResponse));

    await updateCart('e824207f-7982-4bb4-be3e-799f9ce2820c', {
      promo_codes: [{ code: 'PROMOCODE' }],
    });
    expect(fetch).toHaveBeenCalledWith(
      'https://api.example.com/v1/carts/e824207f-7982-4bb4-be3e-799f9ce2820c',
      {
        credentials: 'include',
        mode: 'cors',
        method: 'PATCH',
        body: JSON.stringify({
          data: {
            attributes: { promo_codes: [{ code: 'PROMOCODE' }] },
            id: 'e824207f-7982-4bb4-be3e-799f9ce2820c',
            type: 'carts',
          },
        }),
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'x-vt-requestid': expect.anything(),
        },
      }
    );
  });
});
