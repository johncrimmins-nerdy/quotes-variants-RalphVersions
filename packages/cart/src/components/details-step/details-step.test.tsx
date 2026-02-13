/* eslint-disable max-lines */
/* TODO: This file is too long which makes it difficult to maintain, consider refactoring. */

import { act, render, screen, waitFor } from '@testing-library/react';
import { useRouter, useSearchParams } from 'next/navigation';

import { StudentData } from '@nrdy-marketing-engine/cart/@types/student-data';
import { useUserContext } from '@nrdy-marketing-engine/server/src/user/context';
import { sendPurchaseEvent } from '@nrdy-marketing-engine/tracking/src/experiment/checkout-experiment';
import userEvent from '@testing-library/user-event';
import { SWRConfig } from 'swr';
import { AllowedCurrencyCode } from '../../../@types/cart-state';
import createCart from '../../api/cart/create-cart';
import fetchCart from '../../api/cart/fetch-cart';
import updateCart from '../../api/cart/update-cart';
import fetchCatalogItem from '../../api/fetch-catalog-item';
import createLineItem from '../../api/line-item/create-line-item';
import fetchPrices from '../../api/line-item/fetch-prices';
import createStudent from '../../api/user/create-student';
import getStudents from '../../api/user/fetch-student';
import CartProvider from '../../cart-context';
import useCheckoutUserMetrics from '../../hooks/use-checkout-user-metrics';
import usePayment from '../../hooks/use-payment';
import DetailsStep from './details-step';

jest.mock('../../api/user/fetch-student');
const mockFetchStudents = getStudents as jest.MockedFunction<typeof getStudents>;

jest.mock('../../api/user/create-student');
const mockCreateStudent = createStudent as jest.MockedFunction<typeof createStudent>;

jest.mock('../../api/cart/create-cart');
const mockCreateCart = createCart as jest.MockedFunction<typeof createCart>;

jest.mock('../../api/cart/fetch-cart');
const mockFetchCart = fetchCart as jest.MockedFunction<typeof fetchCart>;

jest.mock('../../api/fetch-catalog-item');
const mockFetchCatalogItem = fetchCatalogItem as jest.MockedFunction<typeof fetchCatalogItem>;

jest.mock('../../api/line-item/create-line-item');
const mockCreateLineItem = createLineItem as jest.MockedFunction<typeof createLineItem>;

jest.mock('../../api/cart/update-cart');
const mockUpdateCart = updateCart as jest.MockedFunction<typeof updateCart>;

jest.mock('../../api/line-item/fetch-prices');
const mockFetchPrices = fetchPrices as jest.MockedFunction<typeof fetchPrices>;

jest.mock('../../hooks/use-checkout-user-metrics');
const mockUseCheckoutUserMetrics = useCheckoutUserMetrics as jest.MockedFunction<
  typeof useCheckoutUserMetrics
>;

jest.mock('libphonenumber-js', () => ({
  __esModule: true,
  isValidNumber: jest.fn(() => true),
}));

jest.mock('../../hooks/use-cart-stepper', () => () => ({
  cartStep: 1,
}));

jest.mock('../../hooks/use-payment', () => ({
  __esModule: true,
  default: jest.fn(() => {
    return {
      failed: false,
      loading: false,
      payment: {},
      paymentError: null,
      paymentRequestable: true,
      paymentType: 'CreditCard',
      submitPayment: jest.fn(),
    };
  }),
}));
const mockUsePayment = usePayment as jest.MockedFunction<typeof usePayment>;

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  useSearchParams: jest.fn(() => new URLSearchParams('?catalogItemId=1')),
}));

const mockStudent = {
  uuid: 'uuid',
} as StudentData;

const mockStudentData = {
  students: [mockStudent],
};

const mockCatalogItem = {
  id: '1',
  name: 'Test item',
  description: 'Test description',
  price_cents: 1000,
  duration_seconds: 0,
  item_type_id: '',
  commodity_type: 'subscription',
  entitlements: [
    {
      configuration: {
        number_of_hours: 2,
        rate_type_id: 1,
      },
      currency_code: 'USD' as AllowedCurrencyCode,
      description: 'hours of tutoring',
      grace_period_days: 10,
      list_price_cents: 1200,
      name: 'Test entitlement',
      requires_student: false,
      type: 'tutoring_hours' as any,
    },
    {
      configuration: {},
      currency_code: 'GBP' as AllowedCurrencyCode,
      description: 'Special thing',
      name: 'Special thing',
      type: 'catalog_access' as any,
      requires_student: false,
    },
  ],
  subscription: {
    contract_duration_periods: 1,
    duration: 1,
    duration_unit: 'month' as any,
    renews: true,
  },
};

const mockedContracts = [
  { contract_type: 'tou', uuid: 'some' },
  { contract_type: 'ecom_consent', uuid: 'other' },
] as any;

const mockedEmptyCart = {
  data: { id: 'e824207f-7982-4bb4-be3e-799f9ce2820c', attributes: { status: 'empty' } },
  included: [],
};

const mockedNoStatusCart = {
  data: { id: 'e824207f-7982-4bb4-be3e-799f9ce2820c', attributes: { status: '' } },
};

const mockedReadyCart = {
  data: {
    id: 'e824207f-7982-4bb4-be3e-799f9ce2820c',
    attributes: { status: 'ready_for_checkout' },
  },
  included: [
    {
      type: 'line_items',
      attributes: {
        external_id: '39b1cd67-e6e8-445c-b6c4-176a6d6cf347',
        original_price_cents: 1200,
        final_price_cents: 1200,
      },
    },
  ],
};

const mockedPromoCodeCart = {
  data: {
    id: 'e824207f-7982-4bb4-be3e-799f9ce2820c',
    attributes: {
      status: 'ready_for_checkout',
      promo_codes: [
        {
          id: '1d43aec3-9ea4-401c-a6e8-818dd0192a96',
          name: 'Test Promo Code',
          code: 'PROMOCODE_TEST',
        },
      ],
    },
  },
  included: [
    {
      type: 'line_items',
      attributes: {
        external_id: '39b1cd67-e6e8-445c-b6c4-176a6d6cf347',
        original_price_cents: 1200,
        final_price_cents: 1000,
      },
    },
  ],
};

const mockMe = {
  token: { user_id: '' },
  students: [],
  entity: {
    is_client: true,
    email: 'a@none.com',
    first_name: 'John',
    last_name: 'Doe',
    id: '1234',
    client_uuid: 'abc-123',
  },
} as any;

jest.mock('@nrdy-marketing-engine/server/src/user/context', () => ({
  useUserContext: jest.fn(),
}));

const mockUseUserContext = useUserContext as jest.MockedFunction<typeof useUserContext>;

jest.mock('@nrdy-marketing-engine/tracking/src/experiment/checkout-experiment', () => ({
  sendPurchaseEvent: jest.fn(),
}));
const mockSendPurchaseEvent = sendPurchaseEvent as jest.MockedFunction<typeof sendPurchaseEvent>;

/**
 * Renders the DetailsStep component wrapped in a cart provider and a non-cached SWRConfig,
 * optionally with any extra children.
 */
const mockLDClient = {
  variation: jest.fn(),
  track: jest.fn(),
  flush: jest.fn().mockResolvedValue({}),
} as any;

async function renderDetailsStep(children?: React.ReactNode, showPromoCodeFlag: boolean = true) {
  // Mock the variation method to return the flag only for the specific promo code flag
  mockLDClient.variation.mockImplementation((flagKey, defaultValue) => {
    if (flagKey === 'DISCO-342-show-promo-code-nme-checkout') {
      return showPromoCodeFlag;
    }
    return defaultValue;
  });

  return act(async () => {
    render(
      <SWRConfig value={{ provider: () => new Map() }}>
        <CartProvider>
          <DetailsStep ldClient={mockLDClient} />
          {children}
        </CartProvider>
      </SWRConfig>
    );

    // wait for the next tick to allow SWR to fetch any data and update state
    await new Promise(requestAnimationFrame);
  });
}

jest.mock('launchdarkly-react-client-sdk', () => ({
  withLDConsumer: () => (Component: any) => {
    const WrappedComponent = (props: any) => <Component {...props} />;
    WrappedComponent.displayName = `withLDConsumer(${
      Component.displayName || Component.name || 'Component'
    })`;
    return WrappedComponent;
  },
}));

describe('DetailsStep', () => {
  let mockRouter = { replace: jest.fn() };

  beforeEach(() => {
    // do not have any membershipPlans by default
    window.localStorage.removeItem('membershipPlans');

    mockFetchPrices.mockResolvedValue({
      data: [{ country_code: 'US', currency_amount: '100', currency_code: 'USD' }],
    } as any);

    mockUseUserContext.mockImplementation(() => ({
      user: mockMe,
      clientID: '1',
      loading: false,
      students: mockStudentData as any,
      contracts: mockedContracts,
      studentsError: null,
    }));
    mockCreateCart.mockResolvedValue(mockedPromoCodeCart);
    mockCreateStudent.mockResolvedValue({ uuid: 'uuid' });
    mockFetchStudents.mockResolvedValue([{ uuid: 'uuid' }] as any);
    mockCreateLineItem.mockResolvedValue({});
    mockFetchCart.mockResolvedValue(mockedEmptyCart).mockResolvedValueOnce(mockedReadyCart);
    mockFetchCatalogItem.mockResolvedValue({
      catalogItem: mockCatalogItem as any,
      jurisdictionId: 1,
    });
    mockUpdateCart.mockResolvedValue(mockedPromoCodeCart);

    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: jest.fn().mockImplementation((query) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: jest.fn(), // Deprecated
        removeListener: jest.fn(), // Deprecated
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
      })),
    });

    (useRouter as jest.Mock).mockReturnValue(mockRouter);
  });

  it('renders the details step', async () => {
    await renderDetailsStep();
    expect(await screen.findByText('Confirm payment')).toBeInTheDocument();
  });

  it('creates cart with items', async () => {
    mockCreateCart.mockResolvedValue(mockedReadyCart);
    await renderDetailsStep();
    expect(await screen.findByText('Confirm payment')).toBeInTheDocument();
  });

  it('creates cart without status then fetches cart with items', async () => {
    mockCreateCart.mockResolvedValue(mockedNoStatusCart);
    await renderDetailsStep();
    expect(await screen.findByText('Confirm payment')).toBeInTheDocument();
  });

  it('avoid fetching catalogItem if user not present', async () => {
    mockUseUserContext.mockImplementation(() => ({
      user: null,
      clientID: null,
      loading: false,
      students: mockStudentData as any,
      contracts: [],
      studentsError: null,
    }));
    await renderDetailsStep();
    expect(mockFetchCatalogItem).not.toHaveBeenCalled();
  });

  it('Sends metrics about user type', async () => {
    mockUseUserContext.mockImplementation(
      () =>
        ({
          user: mockMe,
          clientID: null,
          loading: false,
          contracts: [],
        } as any)
    );
    await renderDetailsStep();
    expect(mockUseCheckoutUserMetrics).toHaveBeenCalled();
  });

  describe('clicking Payment button', () => {
    it('validates the form', async () => {
      await renderDetailsStep();
      const submitButton = await screen.findByText('Confirm payment');
      await userEvent.click(submitButton);
      expect(mockRouter.replace).not.toHaveBeenCalled();
      expect(await screen.findByText('Zip code is required')).toBeInTheDocument();
      expect(await screen.findByText('Phone number is required')).toBeInTheDocument();
    });

    it('submits payment by pressing enter and continues', async () => {
      mockUsePayment.mockReturnValue({
        failed: false,
        loading: false,
        paymentRequestable: true,
        paymentType: 'CreditCard',
        submitPayment: jest.fn().mockReturnValue(Promise.resolve({})),
      });
      await renderDetailsStep();
      await userEvent.type(screen.getByLabelText('Phone number'), '23423423');
      await userEvent.type(screen.getByLabelText('Zip code'), '55555');
      await userEvent.click(document.querySelector('[name="agreeToTerms"]'));
      await userEvent.type(screen.getByText('Confirm payment'), '{enter}');
      expect(mockRouter.replace).toHaveBeenCalledWith('/my-learning/profile/select');
    });

    it('sends purchase event started and success when clicking confirm payment', async () => {
      mockUsePayment.mockReturnValue({
        failed: false,
        loading: false,
        paymentRequestable: true,
        paymentType: 'CreditCard',
        submitPayment: jest.fn().mockReturnValue(Promise.resolve({})),
      });
      await renderDetailsStep();
      await userEvent.type(screen.getByLabelText('Phone number'), '23423423');
      await userEvent.type(screen.getByLabelText('Zip code'), '55555');
      await userEvent.click(document.querySelector('[name="agreeToTerms"]'));
      await userEvent.type(screen.getByText('Confirm payment'), '{enter}');
      expect(mockSendPurchaseEvent).toHaveBeenCalledWith('started');
      expect(mockSendPurchaseEvent).toHaveBeenCalledWith('success');
      expect(mockRouter.replace).toHaveBeenCalledWith('/my-learning/profile/select');
    });

    it('redirects to enroll page if enrollmentItemId is present', async () => {
      (useSearchParams as jest.Mock).mockReturnValue(
        new URLSearchParams('?enrollmentItemId=123&catalogItemId=1')
      );
      mockUsePayment.mockReturnValue({
        failed: false,
        loading: false,
        paymentRequestable: true,
        paymentType: 'CreditCard',
        submitPayment: jest.fn().mockReturnValue(Promise.resolve({})),
      });
      await renderDetailsStep();
      await userEvent.type(screen.getByLabelText('Phone number'), '23423423');
      await userEvent.type(screen.getByLabelText('Zip code'), '55555');
      await userEvent.click(document.querySelector('[name="agreeToTerms"]'));
      await userEvent.click(await screen.findByText('Confirm payment'));
      expect(mockRouter.replace).toHaveBeenCalledWith('/membership/enroll/123?thankyou=1');
    });

    it('catches errors with payment', async () => {
      // mock console.error
      jest.spyOn(console, 'error').mockImplementation(() => {});
      mockUsePayment.mockReturnValue({
        failed: false,
        loading: false,
        paymentRequestable: true,
        paymentType: 'CreditCard',
        submitPayment: jest.fn().mockRejectedValue(new Error('error')),
      });
      await renderDetailsStep();
      const submitButton = await screen.findByText('Confirm payment');
      await userEvent.type(screen.getByLabelText('Phone number'), '23423423');
      await userEvent.type(screen.getByLabelText('Zip code'), '55555');
      await userEvent.click(document.querySelector('[name="agreeToTerms"]'));
      await userEvent.click(submitButton);

      await waitFor(() => {
        expect(document.body).toHaveTextContent(
          'Payment unsuccessful. Please call our support team at'
        );

        expect(document.body).toHaveTextContent('800-803-4058');
      });

      expect(mockSendPurchaseEvent).toHaveBeenCalledWith('error');
    });

    it('pre-selects card as default payment', async () => {
      const onClickCardSpy = jest.fn();
      mockUsePayment.mockReturnValue({
        failed: false,
        loading: false,
        paymentRequestable: true,
        paymentType: 'CreditCard',
        submitPayment: jest.fn().mockReturnValue(Promise.resolve({})),
      });
      await renderDetailsStep(<div className="braintree-option__card" onClick={onClickCardSpy} />);
      expect(onClickCardSpy).toHaveBeenCalled();
    });
  });

  describe('when cart is ready and with items', () => {
    it('applies / removes the promo code to / from the cart', async () => {
      await renderDetailsStep();
      await waitFor(() => expect(mockFetchCatalogItem).toHaveBeenCalled());

      await userEvent.click(screen.getByLabelText('Promo Code'));
      await userEvent.type(screen.getByLabelText('Promo Code'), 'PROMOCODE_TEST');
      await userEvent.click(screen.getByText('Apply promo code'));

      await waitFor(() =>
        expect(mockUpdateCart).toHaveBeenCalledWith('e824207f-7982-4bb4-be3e-799f9ce2820c', {
          promo_codes: [{ code: 'PROMOCODE_TEST' }],
        })
      );

      expect(await screen.findByText('PROMOCODE_TEST')).toBeInTheDocument();
      expect(await screen.findByText('- Test Promo Code')).toBeInTheDocument();

      await waitFor(() => expect(screen.queryByLabelText('Promo Code')).not.toBeInTheDocument());

      await userEvent.click(screen.getByText('X'));
      await waitFor(() =>
        expect(mockUpdateCart).toHaveBeenCalledWith('e824207f-7982-4bb4-be3e-799f9ce2820c', {
          promo_codes: null,
        })
      );
    });
  });

  describe('when cart is not ready and with no items', () => {
    it('shows error message', async () => {
      await renderDetailsStep();
      await userEvent.click(screen.getByText('Apply promo code'));
      expect(await screen.findByLabelText('Promo Code')).toBeInTheDocument();
      expect(await screen.findByText('Promo code could not be applied')).toBeInTheDocument();
    });
  });

  describe('when API returns an error', () => {
    it('shows error message', async () => {
      mockUpdateCart.mockRejectedValue('error');
      await renderDetailsStep();

      await userEvent.click(screen.getByLabelText('Promo Code'));
      await userEvent.type(screen.getByLabelText('Promo Code'), 'PROMOCODE_TEST');
      await userEvent.click(screen.getByText('Apply promo code'));

      await waitFor(() =>
        expect(mockUpdateCart).toHaveBeenCalledWith('e824207f-7982-4bb4-be3e-799f9ce2820c', {
          promo_codes: [{ code: 'PROMOCODE_TEST' }],
        })
      );

      expect(await screen.findByLabelText('Promo Code')).toBeInTheDocument();
      expect(await screen.findByText('Promo code could not be applied')).toBeInTheDocument();
    });
  });

  describe('when braintree fails', () => {
    it('shows error message', async () => {
      mockUsePayment.mockReturnValue({
        failed: true,
        loading: false,
        paymentRequestable: false,
        paymentType: 'CreditCard',
        submitPayment: jest.fn().mockReturnValue(Promise.resolve({})),
      });

      await renderDetailsStep();

      expect(
        screen.getByText(
          (_, element) =>
            element.textContent ===
            'There is a problem with our payment system. Please call our support team at 800-803-4058 to complete your purchase.'
        )
      ).toBeInTheDocument();
    });
  });

  describe('when promo code is not applied to cart', () => {
    it('shows error message', async () => {
      mockUpdateCart.mockResolvedValue(mockedReadyCart);
      await renderDetailsStep();

      await userEvent.click(screen.getByLabelText('Promo Code'));
      await userEvent.type(screen.getByLabelText('Promo Code'), 'PROMOCODE_TEST');
      await userEvent.click(screen.getByText('Apply promo code'));

      await waitFor(() =>
        expect(mockUpdateCart).toHaveBeenCalledWith('e824207f-7982-4bb4-be3e-799f9ce2820c', {
          promo_codes: [{ code: 'PROMOCODE_TEST' }],
        })
      );

      expect(await screen.findByLabelText('Promo Code')).toBeInTheDocument();
      expect(await screen.findByText('Promo code could not be applied')).toBeInTheDocument();
    });
  });

  describe('when the flag is false', () => {
    it('does not show the promo code', async () => {
      await renderDetailsStep(undefined, false);
      expect(screen.queryByLabelText('Promo Code')).not.toBeInTheDocument();
    });
  });

  describe('when the referrer contains "quotes"', () => {
    it('does not show the promo code', async () => {
      Object.defineProperty(document, 'referrer', {
        value: 'http://example.com/quotes',
        configurable: true,
      });
      await renderDetailsStep();
      expect(screen.queryByLabelText('Promo Code')).not.toBeInTheDocument();
    });
  });
});
