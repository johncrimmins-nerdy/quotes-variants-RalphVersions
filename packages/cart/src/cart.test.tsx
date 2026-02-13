import useUser from '@nrdy-marketing-engine/server/src/user/hooks/use-user';
import { sendCheckoutPageViewEvent } from '@nrdy-marketing-engine/tracking/src/experiment/checkout-experiment';
import { render } from '@testing-library/react';
import { AllowedCountryCode } from '../@types/cart-state';
import { CartStep } from '../@types/cart-step';
import { CatalogItem } from '../@types/catalog-item';
import Cart from './cart';
import { useCartContext } from './cart-context';

jest.mock('@nrdy-marketing-engine/tracking/src/experiment/checkout-experiment', () => ({
  sendCheckoutPageViewEvent: jest.fn(),
}));

jest.mock('./cart-context');

jest.mock('./api/user/create-account', () => ({
  transformMeToClient: (me: any) => ({
    uuid: '123',
  }),
}));

const mockUseCartContext = useCartContext as jest.MockedFunction<typeof useCartContext>;
const mockSendCheckoutPageViewEvent = sendCheckoutPageViewEvent as jest.MockedFunction<
  typeof sendCheckoutPageViewEvent
>;

const mockCatalogItem: CatalogItem = {
  id: '1',
  name: 'Test item',
  description: 'Test description',
  price_cents: 1000,
  commodity_type: 'subscription',
  duration_seconds: 2592000,
  item_type_id: '1',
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

const cartState = {
  client: {
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    id: '',
    jurisdictionId: 1,
    countryCode: 'US' as AllowedCountryCode,
  },
  phoneNumber: '',
  zipCode: '',
  catalogItem: mockCatalogItem,
};

// mock useEffect to run synchronously
jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useEffect: (f: () => void) => f(),
}));

jest.mock(
  './components/account-step/account-step',
  () =>
    function MockStep() {
      return <button>Complete Account Step</button>;
    }
);

jest.mock(
  './components/details-step/details-step',
  () =>
    function MockStep() {
      return <button>Complete Details Step</button>;
    }
);

jest.mock('./components/cart-missing/cart-missing', () => 'cart-missing');

jest.mock('@nrdy-marketing-engine/server/src/user/hooks/use-user');
const mockUseUser = useUser as jest.MockedFunction<typeof useUser>;

describe('AccountStep', () => {
  beforeAll(() => {
    mockUseCartContext.mockImplementation(() => ({
      loading: false,
      cartState,
      cartStep: CartStep.Account,
      goToDetails: () => {},
      useFormVals: null,
      applyPromoCode: async () => {},
      removePromoCode: () => {},
    }));
  });

  it('starts the account step post when not loading', async () => {
    const { findByText } = render(<Cart />);

    expect(await findByText('Complete Account Step')).toBeInTheDocument();
  });

  it('shows account step if user fetch has concluded and is undefined', async () => {
    mockUseUser.mockReturnValue({
      user: undefined,
      loading: false,
    } as any);
    const { findByText } = render(<Cart />);

    expect(await findByText('Complete Account Step')).toBeInTheDocument();
  });
});

describe('DetailsStep', () => {
  beforeAll(() => {
    mockUseCartContext.mockImplementation(() => ({
      loading: false,
      cartState,
      cartStep: CartStep.Details,
      goToDetails: () => {},
      useFormVals: null,
      applyPromoCode: async () => {},
      removePromoCode: () => {},
    }));
  });

  it('can continue to the details step', async () => {
    const { findByText } = render(<Cart />);

    expect(await findByText('Complete Details Step')).toBeInTheDocument();
  });
});

describe('Loading', () => {
  beforeAll(() => {
    mockUseCartContext.mockImplementation(() => ({
      loading: true,
      cartState,
      cartStep: CartStep.Loading,
      goToDetails: () => {},
      useFormVals: null,
      applyPromoCode: async () => {},
      removePromoCode: () => {},
    }));
  });

  it('starts loading', async () => {
    const { findByRole } = render(<Cart />);
    const progressBar = await findByRole('progressbar');

    expect(progressBar).toBeInTheDocument();
  });
});

const mockMe = {
  token: { user_id: '' },
  students: [],
  entity: { is_client: true, jurisdiction_id: 1 },
} as any;

jest.mock('@nrdy-marketing-engine/server/src/user/context', () => ({
  useUserContext: () => ({
    user: mockMe,
  }),
}));

describe('CartMissing', () => {
  describe('authrozied but missing catalogItem', () => {
    beforeAll(() => {
      mockUseCartContext.mockImplementation(() => ({
        loading: false,
        cartState: {
          ...cartState,
          catalogItem: null,
        },
        cartStep: CartStep.Missing,
        goToDetails: () => {},
        useFormVals: null,
        applyPromoCode: async () => {},
        removePromoCode: () => {},
      }));
    });

    it('shows a message if no catalog item is found', async () => {
      const { container } = render(<Cart />);

      expect(container.firstElementChild.tagName).toEqual('CART-MISSING');
    });
  });
});

describe('sendCheckoutPageViewEvent', () => {
  it('should be called when the cart is rendered', () => {
    render(<Cart />);

    expect(mockSendCheckoutPageViewEvent).toHaveBeenCalled();
  });
});
