import { getCatalogItemPriceMetadata } from './get-catalog-item-price-metadata';

describe('getCatalogItemPriceMetadata', () => {
  it('should return the correct metadata', () => {
    const mockCatalogItem = {
      id: '123',
      description_formatted: '$1.00 price',
      price_cents: 100,
      price_in_description_formatted: false,
      subscription: {
        contract_duration_periods: 1,
        duration: 4,
        duration_unit: 'month' as any,
        renews: true,
      },
    };

    const result = getCatalogItemPriceMetadata({
      cartJurisdictionId: 1,
      cartPrice: 100,
      item: mockCatalogItem as any,
    });

    expect(result).toEqual({
      currencyCode: 'USD',
      formattedDescriptionPricePresent: false,
      itemPriceDuration: '4 months',
      normalizedItem: mockCatalogItem,
      price: 100,
      originalPrice: 100,
    });
  });
  it('correctly defaults data when fields are not present', () => {
    const result = getCatalogItemPriceMetadata({} as any);
    expect(result).toEqual({
      currencyCode: 'USD',
      formattedDescriptionPricePresent: false,
      itemPriceDuration: 'month',
      normalizedItem: null,
      price: 0,
      originalPrice: 0,
    });
  });
});
