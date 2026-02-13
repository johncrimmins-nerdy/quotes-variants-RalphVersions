import { apiFetch } from '@nrdy-marketing-engine/api-fetch';
import fetchItem, {
  localizeItemPriceToClient,
  normalizeItemWithDescriptionFormatted,
} from './fetch-item';
import fetchPrices from './fetch-prices';

process.env.NEXT_PUBLIC_VT_API_ENDPOINT = 'https://api.example.com';

jest.mock('@nrdy-marketing-engine/api-fetch');
jest.mock('./fetch-prices');
const mockFetchPrices = fetchPrices as jest.MockedFunction<typeof fetchPrices>;
const mockApiFetch = apiFetch as jest.MockedFunction<typeof apiFetch>;

const mockPriceItem = [
  {
    active: true,
    currency_amount: '100',
    currency_code: 'USD',
  },
  {
    active: true,
    currency_amount: '200',
    currency_code: 'CAD',
  },
  {
    active: true,
    currency_amount: '300',
    currency_code: 'GBP',
  },
];

const mockCatalogItem = {
  id: '123',
  description_formatted: '$1.00 price',
  price_cents: 100,
};

describe('fetchItem', () => {
  it('should fetch the item', async () => {
    mockApiFetch.mockResolvedValue({ id: '123', description_formatted: '' });
    mockFetchPrices.mockResolvedValue([{ id: '123', description_formatted: '' }] as any);

    const item = await fetchItem('123', {} as any);
    expect(mockApiFetch).toHaveBeenCalledWith('/v1/items/123');
    expect(item).toEqual({ id: '123', description_formatted: '' });
  });
});

describe('localizeItemPriceToClient', () => {
  it('localizes to US', () => {
    const localizedItem = localizeItemPriceToClient(
      mockCatalogItem as any,
      mockPriceItem as any,
      1
    );
    expect(localizedItem).toEqual({
      id: '123',
      description_formatted: '$1.00 price',
      price_cents: 100,
    });
  });

  it('localizes to CA', () => {
    const localizedItem = localizeItemPriceToClient(
      { ...mockCatalogItem, description_formatted: '$2.00 price' } as any,
      mockPriceItem as any,
      95
    );
    expect(localizedItem).toEqual({
      id: '123',
      description_formatted: '$2.00 price',
      price_cents: '200',
    });
  });

  it('localizes to UK', () => {
    const localizedItem = localizeItemPriceToClient(
      { ...mockCatalogItem, description_formatted: '$3.00 price' } as any,
      mockPriceItem as any,
      100
    );
    expect(localizedItem).toEqual({
      id: '123',
      description_formatted: '$3.00 price',
      price_cents: '300',
    });
  });
});

describe('normalizeItemWithDescriptionFormatted', () => {
  it('normalize the item using the description formatted and sets the correct price point', () => {
    const normalizedItem = normalizeItemWithDescriptionFormatted({
      ...mockCatalogItem,
      description_formatted: 'price: $6.00 7-day_trial\nTest Description',
    } as any);

    expect(normalizedItem).toEqual({
      id: '123',
      description_formatted: 'Test Description',
      price_cents: 600,
      price_in_description_formatted: true,
      subscription: {
        duration: '7-day trial',
      },
    });
  });
  it('normalize the item to the correct country', () => {
    const normalizedItem = normalizeItemWithDescriptionFormatted({
      ...mockCatalogItem,
      description_formatted: 'price: £6.00 7-day_trial\nTest Description',
    } as any);
    expect(normalizedItem).toEqual({
      id: '123',
      description_formatted: 'Test Description',
      price_cents: 600,
      price_in_description_formatted: true,
      subscription: {
        duration: '7-day trial',
      },
    });
  });
});
