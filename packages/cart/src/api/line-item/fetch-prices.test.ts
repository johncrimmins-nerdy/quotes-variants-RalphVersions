import { apiFetch } from '@nrdy-marketing-engine/api-fetch';
import fetchPrices from './fetch-prices';

process.env.NEXT_PUBLIC_VT_API_ENDPOINT = 'https://api.example.com';

jest.mock('@nrdy-marketing-engine/api-fetch');
const mockApiFetch = apiFetch as jest.MockedFunction<typeof apiFetch>;

describe('fetchPrices', () => {
  it('fetches prices', async () => {
    mockApiFetch.mockResolvedValue({ data: [{ id: '123' }] });

    const item = await fetchPrices('123');

    expect(item).toEqual([{ id: '123', active: true }]);
  });
});
