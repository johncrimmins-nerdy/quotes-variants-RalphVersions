import fetch from 'jest-fetch-mock';
import removeLineItem from './remove-line-item';

process.env.NEXT_PUBLIC_VT_API_ENDPOINT = 'https://api.example.com';

const mockCatalogItem = {
  item_id: '456',
  price_cents: 400,
  commodity_type: '',
  description: '',
  duration_seconds: 3600,
  entitlements: [],
  id: '39b1cd67-e6e8-445c-b6c4-176a6d6cf347',
  item_type_id: '',
  name: '',
  subscription: {
    contract_duration_periods: 1,
    duration: '',
    duration_unit: 'month' as 'month',
    renews: true,
  },
};

const removeLineItemResponse = {
  data: {
    type: 'line_items',
    id: '546fa37c-4c87-4edc-b0df-2483ffa9e67d',
    attributes: {
      cart_id: '3f116bf2-03a9-404d-b350-0bd0f8773a12',
      created_at: '2023-09-25T15:14:32Z',
      created_by: '',
      error_codes: null,
      errors: null,
      external_id: '39b1cd67-e6e8-445c-b6c4-176a6d6cf347',
      final_price_cents: 0,
      is_valid: false,
      original_price_cents: 12000,
      price_cents: 0,
      promotions: null,
      quote_id: '',
      student: null,
      updated_at: '2023-09-25T15:14:32Z',
      updated_by: '',
    },
  },
};

describe('createLineItem', () => {
  it('creates line item in cart', async () => {
    fetch.mockResponseOnce(JSON.stringify({}));

    await removeLineItem('3f116bf2-03a9-404d-b350-0bd0f8773a12', mockCatalogItem.id);
    expect(fetch).toHaveBeenCalledWith(
      'https://api.example.com/v1/carts/3f116bf2-03a9-404d-b350-0bd0f8773a12/line-items/39b1cd67-e6e8-445c-b6c4-176a6d6cf347',
      {
        credentials: 'include',
        mode: 'cors',
        method: 'DELETE',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'x-vt-requestid': expect.anything(),
        },
      }
    );
  });
});
