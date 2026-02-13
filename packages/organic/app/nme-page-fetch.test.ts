import { apiFetch } from '@nrdy-marketing-engine/api-fetch';
import { RequestCookies } from 'next/dist/compiled/@edge-runtime/cookies';
import reactCachedGetAbTesting from './ab-testing/react-cached-get-ab-testing';
import nmePageFetch, { lightweightNmePageFetch } from './nme-page-fetch';

const USER_FETCH_URL =
  '/v1/users/me?include_entity=true&include_students=true&bypass_user_cache=true';

jest.mock('@nrdy-marketing-engine/api-fetch', () => ({
  apiFetch: jest.fn(),
}));
const mockApiFetch = apiFetch as jest.MockedFunction<typeof apiFetch>;
const mockCookies = new RequestCookies(new Headers({ cookie: 'vt_authentication_token=token' }));

const mockHeadrs = new Headers({ 'x-nme-params': 'lead_id=3e79b0df-2650-4414-bc06-f60278ee4b50' });

jest.mock('next/headers', () => ({
  cookies: () => mockCookies,
  headers: () => mockHeadrs,
}));
jest.mock('./helpers/get-request-nsp-model-slug', () => () => ['nme_page', 'page-slug']);
jest.mock('./ab-testing/react-cached-get-ab-testing', () => ({
  __esModule: true,
  default: jest.fn(),
}));

describe('nmePageFetch', () => {
  beforeEach(() => {
    process.env.NEXT_PUBLIC_DATOCMS_PROXY_ENDPOINT = '/v2/cms/content';
  });

  it('fetches user and page data from the CMS', async () => {
    mockApiFetch.mockImplementation(async (url, _options) => {
      if (url.startsWith('/v2/cms/content')) {
        return {
          results: [
            {
              cache: 'hit',
              data: {
                nmePage: {
                  title: 'Page Title',
                },
              },
            },
          ],
        };
      }

      if (url.startsWith('/v1/users/me')) {
        return {
          entity: {
            client_uuid: 'uuid',
            email: 'email',
            first_name: 'firstName',
            last_name: 'lastName',
            is_client: true,
            jurisdiction_id: '1',
          },
          students: [],
          token: null,
          role: null,
        };
      }
    });

    const result = await nmePageFetch();

    expect(result.nmePage).toEqual({
      title: 'Page Title',
    });

    expect(mockApiFetch).toHaveBeenCalledWith(USER_FETCH_URL, { token: 'token' });

    expect(mockApiFetch).toHaveBeenCalledWith('/v2/cms/content', {
      method: 'POST',
      body: JSON.stringify({
        environment: undefined,
        preview: undefined,
        queries: [
          {
            model: 'nme_page',
            slug: 'page-slug',
            process: [{ fn: 'conditions', params: {} }, { fn: 'first' }],
          },
          {
            model: 'navigation',
            slug: 'vt_organic_navbar_authenticated',
          },
        ],
      }),
    });
  });

  it('returns nothing if user and page are not found', async () => {
    mockApiFetch.mockImplementation(async (url, _options) => {
      if (url.startsWith('/v2/cms/content')) {
        return {
          results: [],
        };
      }

      if (url.startsWith('/v1/users/me')) {
        return {
          entity: null,
          students: [],
          token: null,
          role: null,
        };
      }
    });

    const result = await nmePageFetch();

    expect(result.nmePage).toBeUndefined();

    expect(mockApiFetch).toHaveBeenCalledWith(USER_FETCH_URL, { token: 'token' });

    expect(mockApiFetch).toHaveBeenCalledWith('/v2/cms/content', {
      method: 'POST',
      body: JSON.stringify({
        environment: undefined,
        preview: undefined,
        queries: [
          {
            model: 'nme_page',
            slug: 'page-slug',
            process: [{ fn: 'conditions', params: {} }, { fn: 'first' }],
          },
          {
            model: 'navigation',
            slug: 'vt_organic_navbar',
          },
        ],
      }),
    });
  });

  it('returns nothing if no nsp slug', async () => {
    const result = await nmePageFetch();

    expect(result).toEqual({});
  });

  it('does not query user if no cookie', async () => {
    mockCookies.delete('vt_authentication_token');
    const result = await nmePageFetch();
    expect(mockApiFetch).toHaveBeenCalledTimes(1);
    expect(result).toEqual({});
  });

  it('marks the cache as miss-some if some results are cached and some are not', async () => {
    mockApiFetch.mockImplementation(async (url, _options) => {
      if (url.startsWith('/v2/cms/content')) {
        return {
          results: [
            {
              cache: 'hit',
              data: {
                nmePage: {
                  title: 'Page Title',
                },
              },
            },
            {
              cache: 'miss',
              data: {
                navigation: {
                  title: 'Navigation Title',
                },
              },
            },
          ],
        };
      }

      if (url.startsWith('/v1/users/me')) {
        return {};
      }
    });

    const result = await nmePageFetch();
    expect(result.cache).toEqual('miss-some');
  });

  it('fetches the variant data when there are ab tests', async () => {
    (reactCachedGetAbTesting as jest.Mock).mockResolvedValue({
      abTestCookies: [],
      data: { _modelApiKey: 'nme_page', slug: 'future-quote-2' },
      contentVersion: 'quote_collateral_ab_test/variant',
      variantName: 'variant',
    });

    mockApiFetch.mockResolvedValueOnce({
      results: [
        {
          data: {
            nmePage: {
              abTests: [
                {
                  variant: 'variant',
                  variant2: 'variant2',
                  title: 'quote_collateral_ab_test',
                },
              ],
            },
          },
        },
      ],
    });
    mockApiFetch.mockResolvedValueOnce({
      results: [
        {
          data: {
            nmePage: {
              slug: 'variant',
            },
          },
        },
      ],
    });

    const result = await nmePageFetch();
    expect(reactCachedGetAbTesting).toHaveBeenCalledWith(
      JSON.stringify([
        {
          variant: 'variant',
          variant2: 'variant2',
          title: 'quote_collateral_ab_test',
        },
      ]),
      'lead_id=3e79b0df-2650-4414-bc06-f60278ee4b50'
    );
    expect(mockApiFetch).toHaveBeenCalledTimes(2);
    expect(result.nmePage.slug).toEqual('variant');
  });

  it('return original data when there are not ab test results', async () => {
    (reactCachedGetAbTesting as jest.Mock).mockResolvedValue(null);
    mockApiFetch.mockResolvedValueOnce({
      results: [
        {
          data: {
            nmePage: {
              slug: 'asdf',
              abTests: [
                {
                  variant: 'variant',
                  variant2: 'variant2',
                  title: 'quote_collateral_ab_test',
                },
              ],
            },
          },
        },
      ],
    });

    const result = await nmePageFetch();

    expect(reactCachedGetAbTesting).toHaveBeenCalled();
    expect(result.nmePage.slug).toEqual('asdf');
    expect(mockApiFetch).toHaveBeenCalledTimes(1);
  });
});

describe('lightweightNmePageFetch', () => {
  beforeEach(() => {
    process.env.NEXT_PUBLIC_DATOCMS_PROXY_ENDPOINT = '/v2/cms/content';
  });

  it('fetches page data from the CMS', async () => {
    mockApiFetch.mockImplementation(async (url, _options) => {
      if (url.startsWith('/v2/cms/content')) {
        return {
          results: [
            {
              cache: 'hit',
              data: {
                hotmathPage: {
                  title: 'Page Title',
                },
              },
            },
          ],
        };
      }
    });

    const result = await lightweightNmePageFetch();
    expect(result).toEqual('page-slug');
    expect(mockApiFetch).toHaveBeenCalledWith('/v2/cms/content', {
      method: 'POST',
      body: JSON.stringify({
        environment: undefined,
        preview: undefined,
        queries: [
          {
            model: 'nme_page',
            slug: 'page-slug',
            process: [{ fn: 'conditions', params: {} }, { fn: 'first' }],
          },
          {
            model: 'navigation',
            slug: 'vt_organic_navbar',
          },
        ],
      }),
    });
  });

  it('returns emppty if page are not found', async () => {
    mockApiFetch.mockImplementation(async (url, _options) => {
      if (url.startsWith('/v2/cms/content')) {
        return {
          results: [],
        };
      }
    });

    const result = await lightweightNmePageFetch();
    expect(result).toEqual('');
    expect(mockApiFetch).toHaveBeenCalledWith('/v2/cms/content', {
      method: 'POST',
      body: JSON.stringify({
        environment: undefined,
        preview: undefined,
        queries: [
          {
            model: 'nme_page',
            slug: 'page-slug',
            process: [{ fn: 'conditions', params: {} }, { fn: 'first' }],
          },
          {
            model: 'navigation',
            slug: 'vt_organic_navbar',
          },
        ],
      }),
    });
  });

  it('returns empty if no nsp slug', async () => {
    jest.mock('./helpers/get-request-nsp-model-slug', () => null);
    const result = await lightweightNmePageFetch();
    expect(result).toEqual('');
  });
});
