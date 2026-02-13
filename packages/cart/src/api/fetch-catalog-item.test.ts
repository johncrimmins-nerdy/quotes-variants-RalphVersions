import { CatalogItem } from '@nrdy-marketing-engine/cart/@types/catalog-item';
import fetchCatalogItem from './fetch-catalog-item';
import fetchQuote from './fetch-quote';
import fetchItem from './line-item/fetch-item';

jest.mock('./line-item/fetch-item');
jest.mock('./fetch-quote');

const mockFetchQuote = fetchQuote as jest.MockedFunction<typeof fetchQuote>;
const mockFetchItem = fetchItem as jest.MockedFunction<typeof fetchItem>;

const mockCatalogItem: CatalogItem = {
  commodity_type: 'subscription',
  description: 'Test description',
  duration_seconds: 0,
  entitlements: [],
  id: '1',
  item_type: 'item',
  item_type_id: '',
  links: {},
  list_price: {
    amount: 12,
    currency_code: 'USD',
    formatted: '$12.00',
  },
  name: 'Test item',
  price_cents: 1000,
  subject_id: null,
  subscription: null,
};

const mockQuote: any = {
  created_at: null,
  items: [{ item_id: '456' }],
  jurisdiction_id: 1,
};

describe('fetchCatalogItem', () => {
  it('fetches the item', async () => {
    mockFetchItem.mockResolvedValue(mockCatalogItem);
    const result = await fetchCatalogItem({ catalogItemId: '1' });
    expect(result).toEqual({ catalogItem: mockCatalogItem, jurisdictionId: 1 });
  });

  it('reuses jurisdictionId', async () => {
    mockFetchItem.mockResolvedValue(mockCatalogItem);
    const result = await fetchCatalogItem({ catalogItemId: '1', jurisdictionId: 100 });
    expect(result).toEqual({ catalogItem: mockCatalogItem, jurisdictionId: 100 });
  });

  describe('with quoteId', () => {
    beforeEach(() => {
      mockFetchQuote.mockResolvedValue(mockQuote as any);
      mockFetchItem.mockImplementation((val) =>
        val === '456'
          ? Promise.resolve(mockCatalogItem)
          : Promise.reject(new Error('wrong item id'))
      );
    });

    it('fetches the quote and uses the returned value for the catalog id call', async () => {
      const result = await fetchCatalogItem({ catalogItemId: '1', quoteId: '456' });
      expect(result.catalogItem).toEqual(mockCatalogItem);
    });

    it('uses jurisdictionId from quote', async () => {
      const result = await fetchCatalogItem({ jurisdictionId: 100, quoteId: '456' });
      expect(result.jurisdictionId).toEqual(mockQuote.jurisdiction_id);
    });

    it('fetches the quote and preserves the quoted_price_cents if a promotion is present', async () => {
      mockFetchQuote.mockResolvedValue({
        ...mockQuote,
        items: [
          {
            item_id: '456',
            promotions: [{ id: '1' }],
            quoted_price_cents: 100,
          },
        ],
      });

      const result = await fetchCatalogItem({ quoteId: '456' });

      expect(result).toEqual({
        catalogItem: { ...mockCatalogItem, quoted_price_cents: 100 },
        jurisdictionId: 1,
      });
    });

    it('fetches the quote and disregards the quoted_price_cents if no promotion is present', async () => {
      mockFetchQuote.mockResolvedValue({
        ...mockQuote,
        items: [
          {
            item_id: '456',
            promotions: [],
            quoted_price_cents: 100,
          },
        ],
      });

      const result = await fetchCatalogItem({ quoteId: '456' });

      expect(result).toEqual({
        catalogItem: mockCatalogItem,
        jurisdictionId: 1,
      });
    });
  });
});
