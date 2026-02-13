import {
  formatCurrency,
  getDiscount,
  getEyebrowLabel,
  getSubscriptionItems,
  toMembershipPlan,
} from './fetch-items-v2';

jest.mock('@nrdy-marketing-engine/api-fetch');

describe('Test utility functions', () => {
  describe('getEyebrowLabel', () => {
    it('return blank eyebrow when contract duration is 1', () => {
      const mockCatalog: any = { subscription: { contract_duration_periods: 1 } };
      expect(getEyebrowLabel(mockCatalog)).toBe('');
    });

    it('return correct month count when contract duration is not 1', () => {
      const mockCatalog: any = { subscription: { contract_duration_periods: 3 } };
      expect(getEyebrowLabel(mockCatalog)).toBe('3 months');
    });
  });

  describe('formatCurrency', () => {
    it('format cents to dollars without decimals when whole number', () => {
      expect(formatCurrency(100)).toBe('1');
    });

    it('format cents to dollars with decimals when needed', () => {
      expect(formatCurrency(123)).toBe('1.23');
    });

    it('format cents to dollars with currency symbol', () => {
      expect(formatCurrency(100, 'USD')).toBe('$1');
      expect(formatCurrency(100, 'CAD')).toBe('CA$1');
      expect(formatCurrency(100, 'GBP')).toBe('£1');
    });
  });

  describe('getSubscriptionItems', () => {
    it('filter and return subscription items', () => {
      const mockCatalogs: any = [
        null,
        { commodity_type: 'subscription' },
        { commodity_type: 'non-subscription' },
        { commodity_type: 'subscription' },
        { no_valid_key: 'no_valid_key' },
      ];
      const mockQuotes: any = ['quote0', 'quote1', 'quote2', 'quote3', 'quote4'];

      const result = getSubscriptionItems(mockCatalogs, mockQuotes);
      expect(result).toHaveLength(2);
      expect(result).toEqual([
        { catalog: mockCatalogs[1], quote: mockQuotes[1] },
        { catalog: mockCatalogs[3], quote: mockQuotes[3] },
      ]);
    });
  });

  describe('toMembershipPlan', () => {
    it('does transform SubscriptionPlan to MembershipPlan for no valid quote', () => {
      const mockSubscriptionPlan: any = {
        catalog: {
          subscription: {
            contract_duration_periods: 3,
            duration_unit: 'month',
          },
          entitlements: [
            {
              type: 'tutoring_hours',
              configuration: { number_of_hours: 5 },
              list_price_cents: 5000,
              currency_code: 'USD',
            },
          ],
        },
        quote: {
          id: 'quoteId',
          items: [],
        },
      };

      const result = toMembershipPlan(mockSubscriptionPlan);
      expect(result).toEqual({
        eyebrow: '3 months',
        heading: '5 tutoring hours',
        subheading: 'per month',
        price: '50',
        priceBeforeDiscount: '',
        currency: 'USD',
        discount: '',
        period: 'month',
        checkmarks: [],
        itemCatalogId: 'quoteId',
        quoteId: 'quoteId',
      });
    });

    it('transforms SubscriptionPlan to MembershipPlan for valid quote without promotions', () => {
      const mockSubscriptionPlan: any = {
        catalog: {
          subscription: {
            contract_duration_periods: 3,
            duration_unit: 'month',
          },
          entitlements: [
            {
              type: 'tutoring_hours',
              configuration: { number_of_hours: 5 },
              list_price_cents: 5000,
              currency_code: 'USD',
            },
          ],
        },
        quote: {
          id: 'quoteId',
          items: [
            {
              currency_code: 'USD',
              quoted_price_cents: 305,
              list_price_cents: 305,
            },
          ],
        },
      };

      const result = toMembershipPlan(mockSubscriptionPlan);
      expect(result).toEqual({
        eyebrow: '3 months',
        heading: '5 tutoring hours',
        subheading: 'per month',
        price: '3.05',
        currency: 'USD',
        period: 'month',
        priceBeforeDiscount: '$3.05',
        discount: '',
        checkmarks: [],
        itemCatalogId: 'quoteId',
        quoteId: 'quoteId',
      });
    });

    it('transforms SubscriptionPlan to MembershipPlan for valid quote with promotions', () => {
      const mockSubscriptionPlan: any = {
        catalog: {
          subscription: {
            contract_duration_periods: 3,
            duration_unit: 'month',
          },
          entitlements: [
            {
              type: 'tutoring_hours',
              configuration: { number_of_hours: 5 },
              list_price_cents: 5000,
              currency_code: 'USD',
            },
          ],
        },
        quote: {
          id: 'quoteId',
          items: [
            {
              currency_code: 'USD',
              quoted_price_cents: 305,
              list_price_cents: 500,
            },
          ],
        },
      };

      const result = toMembershipPlan(mockSubscriptionPlan);
      expect(result).toEqual({
        eyebrow: '3 months',
        heading: '5 tutoring hours',
        subheading: 'per month',
        price: '3.05',
        currency: 'USD',
        period: 'month',
        discount: '39%',
        priceBeforeDiscount: '$5.00',
        checkmarks: [],
        itemCatalogId: 'quoteId',
        quoteId: 'quoteId',
      });
    });
  });

  describe('getDiscount', () => {
    it('returns empty discount', () => {
      const mockSubscriptionPlan: any = {
        catalog: {
          subscription: {
            contract_duration_periods: 3,
            duration_unit: 'month',
          },
          entitlements: [
            {
              configuration: { number_of_hours: 5 },
              list_price_cents: 5000,
              currency_code: 'USD',
            },
          ],
        },
        quote: {
          id: 'quoteId',
          items: [],
        },
      };

      const result = getDiscount(mockSubscriptionPlan);
      expect(result).toEqual('');
    });

    it('return discount', () => {
      const mockSubscriptionPlan: any = {
        catalog: {
          subscription: {
            contract_duration_periods: 3,
            duration_unit: 'month',
          },
          entitlements: [
            {
              type: 'tutoring_hours',
              configuration: { number_of_hours: 5 },
              list_price_cents: 5000,
              currency_code: 'USD',
            },
          ],
        },
        quote: {
          id: 'quoteId',
          items: [
            {
              currency_code: 'USD',
              quoted_price_cents: 305,
              list_price_cents: 450,
            },
          ],
        },
      };

      const result = getDiscount(mockSubscriptionPlan);
      expect(result).toEqual('32%');
    });

    it('transform SubscriptionPlan to MembershipPlan for valid quote with promotions', () => {
      const mockSubscriptionPlan: any = {
        catalog: {
          subscription: {
            contract_duration_periods: 3,
            duration_unit: 'month',
          },
          entitlements: [
            {
              type: 'tutoring_hours',
              configuration: { number_of_hours: 5 },
              list_price_cents: 5000,
              currency_code: 'USD',
            },
          ],
        },
        quote: {
          id: 'quoteId',
          items: [
            {
              currency_code: 'USD',
              quoted_price_cents: 305,
              list_price_cents: 500,
            },
          ],
        },
      };

      const result = toMembershipPlan(mockSubscriptionPlan);
      expect(result).toEqual({
        eyebrow: '3 months',
        heading: '5 tutoring hours',
        subheading: 'per month',
        price: '3.05',
        currency: 'USD',
        period: 'month',
        priceBeforeDiscount: '$5.00',
        discount: '39%',
        checkmarks: [],
        itemCatalogId: 'quoteId',
        quoteId: 'quoteId',
      });
    });
  });
});
