import { httpsFetch } from '@nrdy-marketing-engine/https-fetch';
import fetchNspData from './fetch-nsp-data';

jest.mock('@nrdy-marketing-engine/https-fetch', () => ({
  httpsFetch: jest.fn(),
}));

const mockRequest = httpsFetch as jest.MockedFunction<typeof httpsFetch>;

function mockHttpSuccess(jsonResult = {}) {
  mockRequest.mockResolvedValue(jsonResult);
}

function mockHttpFailure(error = 'Fetch Failure') {
  mockRequest.mockRejectedValue(new Error(error));
}

describe('request', () => {
  const model = 'MODEL';
  const slug = 'SLUG';

  beforeEach(() => {
    process.env.NEXT_PUBLIC_DATOCMS_PREVIEW = '';
    process.env.NEXT_PUBLIC_DATOCMS_ENVIRONMENT = '';
  });

  describe('with successful fetch', () => {
    beforeEach(() =>
      mockHttpSuccess({
        results: [{ data: { nmePage: 'foo' } }, { data: { leadForm: 'bar' } }],
      })
    );

    it('calls the DatoCMS API', async () => {
      const res = await fetchNspData({ model, slug });

      expect(httpsFetch).toHaveBeenCalledWith(
        'https://api.example.com/v2/cms/content',
        { method: 'POST' },
        { queries: [{ model, slug }] }
      );

      expect(res).toEqual({ nmePage: 'foo', leadForm: 'bar' });
    });
  });

  describe('with DATOCMS_PREVIEW set', () => {
    beforeEach(() => mockHttpSuccess({ results: [] }));
    beforeEach(() => {
      process.env.NEXT_PUBLIC_DATOCMS_PREVIEW = '1';
    });

    it('calls with preview', async () => {
      await fetchNspData({ model, slug });

      expect(httpsFetch).toHaveBeenCalledWith(
        'https://api.example.com/v2/cms/content',
        { method: 'POST' },
        { preview: true, queries: [{ model, slug }] }
      );
    });
  });

  describe('with DATOCMS_ENVIRONMENT set', () => {
    beforeEach(() => mockHttpSuccess({ results: [] }));
    beforeEach(() => {
      process.env.NEXT_PUBLIC_DATOCMS_ENVIRONMENT = 'sandbox';
    });

    it('calls with preview', async () => {
      await fetchNspData({ model, slug });

      expect(httpsFetch).toHaveBeenCalledWith(
        'https://api.example.com/v2/cms/content',
        { method: 'POST' },
        { environment: 'sandbox', queries: [{ model, slug }] }
      );
    });
  });

  describe('on fetch failure', () => {
    beforeEach(() => mockHttpFailure());

    it('catches error and resolves with empty object', async () => {
      const result = await fetchNspData({ model, slug });
      expect(result).toEqual({});
    });
  });

  describe('cache', () => {
    it('uses cache value if all the same', async () => {
      mockHttpSuccess({
        results: [
          { data: { nmePage: 'foo' }, cache: 'hit' },
          { data: { leadForm: 'bar' }, cache: 'hit' },
        ],
      });

      const result = await fetchNspData({ model, slug });
      expect(result.cache).toEqual('hit');
    });

    it('uses miss-some cache value if not all the same', async () => {
      mockHttpSuccess({
        results: [
          { data: { nmePage: 'foo' }, cache: 'hit' },
          { data: { leadForm: 'bar' }, cache: 'miss' },
        ],
      });

      const result = await fetchNspData({ model, slug });
      expect(result.cache).toEqual('miss-some');
    });
  });
});
