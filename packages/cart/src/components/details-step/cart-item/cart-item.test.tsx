import { CartStep } from '@nrdy-marketing-engine/cart/@types/cart-step';
import { useCartContext } from '@nrdy-marketing-engine/cart/src/cart-context';
import { render, screen } from '@testing-library/react';
import { CatalogItem } from '../../../../@types/catalog-item';
import CartItem from './cart-item';

jest.mock('@nrdy-marketing-engine/cart/src/cart-context');
const mockcCartContext = useCartContext as jest.MockedFunction<typeof useCartContext>;

const mockCatalogItem: CatalogItem = {
  id: '1',
  name: 'Test item',
  description: 'Test description',
  price_cents: 1000,
  commodity_type: 'subscription',
  duration_seconds: 2592000,
  item_type_id: '1',
  item_type: null,
  links: null,
  list_price: null,
  entitlements: [
    {
      configuration: {
        number_of_hours: 2,
        rate_type_id: 1,
      },
      currency_code: 'USD',
      description: 'hours of tutoring',
      grace_period_days: 10,
      list_price_cents: 1200,
      name: 'Test entitlement',
      requires_student: false,
      type: 'tutoring_hours',
    },
    {
      configuration: {},
      currency_code: 'GBP',
      description: 'Special thing',
      name: 'Special thing',
      type: 'catalog_access',
      requires_student: false,
    },
  ],
  subject_id: null,
  subscription: {
    contract_duration_periods: 1,
    duration: 1,
    duration_unit: 'month',
    renews: true,
  },
} as any;

const mockCatalogItemWoEntitlements = {
  ...mockCatalogItem,
  entitlements: null,
};

const mockedCart = {
  data: {
    id: 'e824207f-7982-4bb4-be3e-799f9ce2820c',
    attributes: {
      status: 'ready_for_checkout',
    },
  },
  included: [
    {
      type: 'line_items',
      attributes: {
        external_id: '39b1cd67-e6e8-445c-b6c4-176a6d6cf347',
        final_price_cents: 12000,
      },
    },
  ],
};

describe('CartItem', () => {
  it('renders the item data', async () => {
    mockcCartContext.mockReturnValue({
      applyPromoCode: jest.fn(),
      cartState: {
        cartId: 'cartId',
        cartJurisdictionId: 1,
        cart: mockedCart.data.attributes,
        cartPrice: 1000,
        catalogItem: mockCatalogItem,
      },
      removePromoCode: jest.fn(),
      cartStep: CartStep.Details,
      originalCatalogItem: mockCatalogItem,
    } as any);
    render(<CartItem />);

    expect(await screen.findByText(`$${mockCatalogItem.price_cents / 100.0}`)).toBeInTheDocument();
    expect(await screen.findByText('month')).toBeInTheDocument();
    expect(
      await screen.findByText(mockCatalogItem.entitlements[0].description)
    ).toBeInTheDocument();
    expect(
      await screen.findByText(mockCatalogItem.entitlements[1].description)
    ).toBeInTheDocument();
  });

  it('renders with description_formatted if present', async () => {
    mockcCartContext.mockReturnValue({
      applyPromoCode: jest.fn(),
      cartState: {
        cartId: 'cartId',
        cartJurisdictionId: 1,
        cart: mockedCart.data.attributes,
        cartPrice: 1000,
        catalogItem: { ...mockCatalogItem, description_formatted: 'Test description' },
      },
      removePromoCode: jest.fn(),
      cartStep: CartStep.Details,
      originalCatalogItem: mockCatalogItem,
    } as any);
    render(<CartItem />);

    expect(await screen.findByText('Test description')).toBeInTheDocument();
  });

  it('renders multiple months if subscription is longer than 1 month', async () => {
    mockcCartContext.mockReturnValue({
      applyPromoCode: jest.fn(),
      cartState: {
        cartId: 'cartId',
        cartJurisdictionId: 1,
        cart: mockedCart.data.attributes,
        cartPrice: 1000,
        catalogItem: { ...mockCatalogItem, subscription: { ...mockCatalogItem, duration: 2 } },
      },
      removePromoCode: jest.fn(),
      cartStep: CartStep.Details,
      originalCatalogItem: mockCatalogItem,
    } as any);
    render(<CartItem />);

    expect(await screen.findByText('2 months')).toBeInTheDocument();
  });

  it('avoid rendering item features if entitlements is empty', async () => {
    mockcCartContext.mockReturnValue({
      applyPromoCode: jest.fn(),
      cartState: {
        cartId: 'cartId',
        cartJurisdictionId: 1,
        cart: mockedCart.data.attributes,
        cartPrice: 1000,
        catalogItem: mockCatalogItemWoEntitlements,
      },
      removePromoCode: jest.fn(),
      cartStep: CartStep.Details,
      originalCatalogItem: mockCatalogItemWoEntitlements,
    } as any);

    expect(screen.queryByText('Test description')).not.toBeInTheDocument();
  });
});
