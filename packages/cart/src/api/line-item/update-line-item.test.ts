import fetch from 'jest-fetch-mock';
import updateLineitem from './update-line-item';
import { LineItemResponse } from '@nrdy-marketing-engine/cart/@types/cart-state';
process.env.NEXT_PUBLIC_VT_API_ENDPOINT = 'https://api.example.com';

const student = {
  email: 'test@test.com',
  name: 'name',
  id: '6d513bdf-44ed-4245-82b0-88f1eecead66',
};

const postResponse = {
  data: {
    type: 'line_items',
    id: '8b6dfc6a-4be1-46d9-b82c-5d79191bad96',
    attributes: {
      cart_id: '4076315d-ab4f-4f9a-aee8-f88b0b89ff77',
      created_at: '2023-11-21T01:13:22Z',
      created_by: 'VE7AkKzwOpFYxVDX9BdRJw',
      error_codes: null,
      errors: null,
      external_id: '39b1cd67-e6e8-445c-b6c4-176a6d6cf347',
      final_price_cents: 0,
      is_valid: false,
      original_price_cents: 12000,
      price_cents: 0,
      promotions: null,
      quote_id: '',
      student: {
        id: '6d513bdf-44ed-4245-82b0-88f1eecead66',
        email: 'test@test.com',
        name: 'name',
      },
      updated_at: '2023-11-21T01:13:23Z',
      updated_by: 'VE7AkKzwOpFYxVDX9BdRJw',
    },
  },
};

const payload = {
  cartId: '4076315d-ab4f-4f9a-aee8-f88b0b89ff77',
  cart: {
    cart_type: 'checkout',
    created_at: '2023-11-20T20:15:49Z',
    created_by: 'VE7AkKzwOpFYxVDX9BdRJw',
    error_codes: null,
    final_price_cents: 12000,
    is_active: true,
    is_valid: false,
    jurisdiction_id: 1,
    owner_id: '8f921ee5-29fa-416c-a87c-9721338e90b5',
    owner_type: 'visitor',
    promo_codes: null,
    status: 'ready_for_checkout',
    updated_at: '2023-11-20T20:18:40Z',
    updated_by: 'VE7AkKzwOpFYxVDX9BdRJw',
    user_id: '',
    warning_codes: null,
  },
  lineItems: [
    {
      id: '6fba5423-b65c-4970-8e48-1f05e94279dd',
      cart_id: '4076315d-ab4f-4f9a-aee8-f88b0b89ff77',
      created_at: '2023-11-21T01:23:03Z',
      created_by: 'VE7AkKzwOpFYxVDX9BdRJw',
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
      updated_at: '2023-11-21T01:23:03Z',
      updated_by: 'VE7AkKzwOpFYxVDX9BdRJw',
    },
  ],
};

describe('updateLineItem', () => {
  it('updated a line item', async () => {
    fetch.mockResponseOnce(JSON.stringify(postResponse));

    const response = await updateLineitem(
      '4076315d-ab4f-4f9a-aee8-f88b0b89ff77',
      '8b6dfc6a-4be1-46d9-b82c-5d79191bad96',
      'VE7AkKzwOpFYxVDX9BdRJw',
      payload.lineItems[0],
      student
    );

    expect(response).toEqual(postResponse);
  });
});
