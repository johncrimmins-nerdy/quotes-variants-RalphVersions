import apiFetch from '@nrdy-marketing-engine/api-fetch/src/api-fetch';
import { RequestCookies } from 'next/dist/compiled/@edge-runtime/cookies';
import { cookies } from 'next/headers';
import fetchFutureQuoteData from '.';
class customError extends Error {
  body: string;

  constructor(message: string, public path: string, public response: Response, body: string) {
    super(message);
    this.response = response;
    this.path = path;
    this.body = body;
  }
}

jest.mock('@nrdy-marketing-engine/api-fetch/src/api-fetch');
const mockApiFetch = apiFetch as jest.Mock;

jest.mock('next/headers', () => ({
  cookies: jest.fn(() => new RequestCookies(new Headers())),
}));
const mockCookies = cookies as jest.Mock;

jest.mock('@nrdy-marketing-engine/auth/src/token-service', () => ({
  getToken: () => ({ access_token: '123' }),
}));

describe('fetchFutureQuoteData', () => {
  const mockItemResponse = Promise.resolve({
    data: {
      attributes: {
        commodity_type: 'subscription',
        entitlements: [{ type: 'tutoring_hours', configuration: { number_of_hours: 0 } }],
        subscription: { contract_duration_periods: 0 },
      },
    },
  });

  const mockQuotesResponse = Promise.resolve([
    { id: 'mock-quote', items: [{ item_id: 'mock-item' }] },
  ]);

  const mockLead = {};

  it('fetches quotes and lead', async () => {
    mockCookies.mockReturnValue(
      new RequestCookies(new Headers({ cookie: 'vt_authentication_token=123' }))
    );
    mockApiFetch.mockImplementation((url: string) => {
      if (url.includes('/v1/leads/mock-lead/pricing_quotes')) return mockQuotesResponse;
      if (url.includes('/v2/items/mock-item')) return mockItemResponse;
      if (url.includes('/vtwa/v5/leads/mock-lead')) return Promise.resolve(mockLead);
    });

    const [quotes, lead] = await fetchFutureQuoteData('mock-lead', '', true);
    expect(quotes).toEqual([expect.objectContaining({ itemCatalogId: 'mock-quote' })]);
    expect(lead).toEqual(mockLead);
  });

  it('uses token service if user is not authenticated', async () => {
    mockCookies.mockReturnValue(new RequestCookies(new Headers()));
    mockApiFetch.mockImplementation((url: string) => {
      if (url.includes('/v1/leads/mock-lead/pricing_quotes')) return mockQuotesResponse;
      if (url.includes('/v2/items/mock-item')) return mockItemResponse;
      if (url.includes('/vtwa/v5/leads/mock-lead')) return Promise.resolve(mockLead);
    });

    await fetchFutureQuoteData('mock-lead', '', true);

    expect(apiFetch).toHaveBeenCalledWith('/vtwa/v5/leads/mock-lead', {
      token: '123',
    });
  });

  it('catches misc errors', async () => {
    mockCookies.mockReturnValue(new RequestCookies(new Headers()));
    mockApiFetch.mockImplementation((url: string) => {
      if (url.includes('/v1/leads/mock-lead/pricing_quotes')) return Promise.reject('error');
      if (url.includes('/v2/items/mock-item')) return Promise.reject('error');
      if (url.includes('/vtwa/v5/leads/mock-lead')) return Promise.reject('error');
    });

    const [quotes, lead] = await fetchFutureQuoteData('mock-lead', '', true);
    expect(quotes).toEqual([]);
    expect(lead).toBeUndefined();
  });

  it('catches Not Found errors', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    mockCookies.mockReturnValue(new RequestCookies(new Headers()));
    mockApiFetch.mockImplementation((url: string) => {
      if (url.includes('/v1/leads/mock-lead/pricing_quotes'))
        return Promise.reject(
          new customError(
            'Error fetching data',
            'test-path',
            { status: 404 } as any,
            '{"errors":[{"title":"Not Found Error","detail":"Item with id=[1234] not found","status":"404"}]}\n'
          )
        );
      if (url.includes('/vtwa/v5/leads/mock-lead')) return Promise.resolve(mockLead);
    });

    expect(() => fetchFutureQuoteData('mock-lead', '', true)).rejects.toThrow(
      'Error fetching data'
    );
  });
});
