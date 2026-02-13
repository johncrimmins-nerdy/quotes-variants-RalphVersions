import { CatalogItem } from '@nrdy-marketing-engine/cart/@types/catalog-item';
import { StudentData } from '@nrdy-marketing-engine/cart/@types/student-data';
import { renderHook, waitFor } from '@testing-library/react';
import { Client } from '../../@types/cart-state';
import createCart from '../api/cart/create-cart';
import fetchCart from '../api/cart/fetch-cart';
import createLineItem from '../api/line-item/create-line-item';
import removeLineItem from '../api/line-item/remove-line-item';
import updateLineItem from '../api/line-item/update-line-item';
import createStudent from '../api/user/create-student';
import useCartController from './use-cart-controller';

const mockMe = {
  token: { user_id: '' },
  students: [],
  entity: { is_client: true, jurisdiction_id: 1 },
} as any;

const mockStudent = {
  uuid: 'uuid',
} as StudentData;

jest.mock('@nrdy-marketing-engine/server/src/user/context', () => ({
  useUserContext: () => ({
    user: mockMe,
  }),
}));

jest.mock('../api/cart/create-cart');
const mockCreateCart = createCart as jest.MockedFunction<typeof createCart>;

jest.mock('../api/cart/fetch-cart');
const mockFetchCart = fetchCart as jest.MockedFunction<typeof fetchCart>;

jest.mock('../api/line-item/remove-line-item');
const mockRemoveLineItem = removeLineItem as jest.MockedFunction<typeof removeLineItem>;

jest.mock('../api/user/create-student');
const mockCreateStudent = createStudent as jest.MockedFunction<typeof createStudent>;

jest.mock('../api/line-item/create-line-item');
const mockCreateLineItem = createLineItem as jest.MockedFunction<typeof createLineItem>;

jest.mock('../api/line-item/update-line-item');
const mockUpdateLineItem = updateLineItem as jest.MockedFunction<typeof updateLineItem>;

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  useSearchParams: jest.fn(() => new URLSearchParams('')),
}));

const mockClient: Client = {
  email: 'test@example.com',
  password: 'password',
  firstName: 'Test',
  lastName: 'User',
  countryCode: 'US',
  id: '1',
  jurisdictionId: 1,
};

const mockCatalogItem: CatalogItem = {
  id: '1',
  name: 'Test item',
  description: 'Test description',
  price_cents: 1000,
  commodity_type: 'subscription',
  duration_seconds: 2592000,
  item_type_id: '1',
  item_type: '',
  links: {},
  list_price: {
    amount: 1000,
    currency_code: 'USD',
    formatted: '$10.00',
  },
  subject_id: 1,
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
  subscription: {
    contract_duration_periods: 1,
    duration: 1,
    duration_unit: 'month',
    renews: true,
  },
};

const mockedCreatedCart = {
  data: {
    id: 'e824207f-7982-4bb4-be3e-799f9ce2820c',
    attributes: { status: 'ready_for_checkout' },
  },
  included: [
    {
      type: 'line_items',
      attributes: {
        external_id: '39b1cd67-e6e8-445c-b6c4-176a6d6cf347',
        id: '1',
        original_price_cents: 1200,
        final_price_cents: 1200,
      },
    },
  ],
};

const mockedBlankCart = {
  data: {
    id: 'e824207f-7982-4bb4-be3e-799f9ce2820c',
    attributes: { status: '' },
  },
  included: [{}],
};

const mockedEmptyCart = {
  data: {
    id: 'e824207f-7982-4bb4-be3e-799f9ce2820c',
    attributes: { status: 'empty' },
  },
  included: [{}],
};

const mockedUpdatedCart = {
  cart: { status: 'ready_for_checkout' },
  cartId: 'e824207f-7982-4bb4-be3e-799f9ce2820c',
  data: { attributes: { status: 'empty' }, id: 'e824207f-7982-4bb4-be3e-799f9ce2820c' },
  included: [{}],
  lineItems: [
    {
      external_id: '39b1cd67-e6e8-445c-b6c4-176a6d6cf347',
      final_price_cents: 1200,
      id: '1',
      original_price_cents: 1200,
    },
  ],
};

describe('Cart Controller', () => {
  describe('setupCart functionality', () => {
    beforeEach(() => {
      mockCreateStudent.mockResolvedValue({ uuid: 'uuid' });
    });

    describe('cart has line items', () => {
      beforeEach(() => {
        mockCreateCart.mockResolvedValue(mockedCreatedCart);
        mockRemoveLineItem.mockResolvedValue({});
      });

      it('calls removeLineItem with the line item cart id, and the first items id', async () => {
        const { result } = renderHook(() => useCartController());

        result.current.setupCart(mockClient, mockCatalogItem, 1, mockStudent);

        await waitFor(() => {
          expect(mockRemoveLineItem).toHaveBeenCalledWith(
            'e824207f-7982-4bb4-be3e-799f9ce2820c',
            '1'
          );
          expect(mockFetchCart).toHaveBeenCalledWith('e824207f-7982-4bb4-be3e-799f9ce2820c');
        });
      });
    });

    describe('cart status is empty string ("")', () => {
      beforeEach(() => {
        mockCreateCart.mockResolvedValue(mockedBlankCart);
      });

      it('calls fetch cart when status string is physically empty', async () => {
        const { result } = renderHook(() => useCartController());

        result.current.setupCart(mockClient, mockCatalogItem, 1, mockStudent);

        await waitFor(() => {
          expect(mockFetchCart).toHaveBeenCalledWith('e824207f-7982-4bb4-be3e-799f9ce2820c');
        });
      });
    });

    describe('cart status is "empty" ', () => {
      beforeEach(() => {
        mockCreateCart.mockResolvedValue(mockedEmptyCart);
        mockCreateLineItem.mockResolvedValue({});
        mockUpdateLineItem.mockResolvedValue({});
        mockFetchCart.mockResolvedValue(mockedCreatedCart);
      });

      it('calls fetch cart when status string is set to empty', async () => {
        const { result } = renderHook(() => useCartController());

        result.current.setupCart(mockClient, mockCatalogItem, 1, mockStudent);

        await waitFor(() => {
          expect(mockFetchCart).toHaveBeenCalledWith('e824207f-7982-4bb4-be3e-799f9ce2820c');
          expect(mockUpdateLineItem).toHaveBeenCalledWith(
            'e824207f-7982-4bb4-be3e-799f9ce2820c',
            '1',
            '1',
            {
              external_id: '39b1cd67-e6e8-445c-b6c4-176a6d6cf347',
              final_price_cents: 1200,
              id: '1',
              original_price_cents: 1200,
            },
            { uuid: 'uuid' }
          );
        });
      });
    });
  });

  describe('handleCartResponse functionality', () => {
    describe('cart has different cart_id than existing', () => {
      beforeEach(() => {
        mockCreateCart.mockResolvedValue(mockedCreatedCart);
      });

      it('updates catalog item', async () => {
        const { result } = renderHook(() => useCartController());

        const currentCart = mockedEmptyCart;

        const newCart = result.current.handleCartResponse(currentCart, mockedCreatedCart);

        await waitFor(() => {
          expect(newCart).toEqual(mockedUpdatedCart);
        });
      });
    });
  });

  describe('selectLineItems functionality', () => {
    describe('pulls line items from array', () => {
      beforeEach(() => {
        mockCreateCart.mockResolvedValue(mockedCreatedCart);
      });

      it('grabs the line items', async () => {
        const { result } = renderHook(() => useCartController());

        const parsedLineItems = result.current.selectLineItems(mockedCreatedCart.included);

        await waitFor(() => {
          expect(parsedLineItems).toEqual([
            {
              external_id: '39b1cd67-e6e8-445c-b6c4-176a6d6cf347',
              final_price_cents: 1200,
              id: '1',
              original_price_cents: 1200,
            },
          ]);
        });
      });
    });
  });
});
