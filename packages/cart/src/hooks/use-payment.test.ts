import { useUserContext } from '@nrdy-marketing-engine/server/src/user/context';
import { track } from '@nrdy-marketing-engine/tracking';
import { renderHook, waitFor } from '@testing-library/react';
import { act } from 'react-dom/test-utils';
import { Client } from '../../@types/cart-state';
import Payment from '../api/payment/payment';
import { signContracts } from '../api/user/contracts/sign-contracts';
import { useCartContext } from '../cart-context';
import usePayment from './use-payment';

jest.mock('../api/payment/payment');
const mockPayment = Payment as jest.MockedClass<typeof Payment>;

jest.mock('@nrdy-marketing-engine/tracking', () => ({ track: jest.fn().mockResolvedValue({}) }));
const mockTrack = track as jest.MockedFunction<typeof track>;

jest.mock('../api/user/contracts/sign-contracts');
const mockSignContracts = signContracts as jest.MockedFunction<typeof signContracts>;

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

const mockCartState = {
  catalogItem: mockCatalogItem,
  contracts: [{ uuid: '1' }, { uuid: '2' }],
} as any;

jest.mock('../cart-context');
const mockUseCartContext = useCartContext as jest.MockedFunction<typeof useCartContext>;

jest.mock('@nrdy-marketing-engine/server/src/user/context');
const mockUseUserContext = useUserContext as jest.MockedFunction<typeof useUserContext>;

const mockClient: Client = {
  email: 'test@example.com',
  password: 'password',
  firstName: 'Test',
  lastName: 'User',
  countryCode: 'US',
  id: '1',
  jurisdictionId: 1,
};

beforeEach(() => mockTrack.mockClear());

function buildMock() {
  const mockBuild = Promise.resolve();

  const mock = {
    mockBuild,
    callbacks: {},
    build: jest.fn().mockReturnValue(mockBuild),
    client: {
      on: (type, callback) => (mock.callbacks[type] = callback),
      requestPaymentMethod: jest.fn().mockResolvedValue(null),
      clearSelectedPaymentMethod: jest.fn(),
      isPaymentMethodRequestable: jest.fn(),
      off: jest.fn(),
      teardown: jest.fn(),
      updateConfiguration: jest.fn(),
    },
    submit: jest.fn().mockResolvedValue(null),
    token: 'token',
    needsAccount: jest.fn(),
    userClient: mockClient,
  };

  return mock;
}

describe('usePayment', () => {
  beforeAll(() => {
    mockUseCartContext.mockReturnValue({
      cartState: mockCartState,
    } as any);
    mockUseUserContext.mockReturnValue({
      refetchUserAndStore: jest.fn().mockResolvedValue({
        entity: {
          client_uuid: 'abc-123',
          email: 'a@none.com',
          first_name: 'John',
          id: '1234',
          is_client: true,
          last_name: 'Doe',
        },
        token: {
          user_id: 'abc123',
        },
      }),
      user: {
        entity: {
          client_uuid: 'abc-123',
          email: 'a@none.com',
          first_name: 'John',
          id: '1234',
          is_client: true,
          last_name: 'Doe',
        },
      },
    } as any);
  });

  describe('build', () => {
    it('sets up payment', async () => {
      const mock = buildMock();
      mockPayment.mockReturnValue(mock);

      const { result } = renderHook(() => usePayment());
      expect(result.current.loading).toBe(true);

      // resolve the build promise
      await act(() => mock.mockBuild);
      expect(result.current.loading).toBe(false);
    });

    it('registers callbacks', async () => {
      const mock = buildMock();
      mockPayment.mockReturnValue(mock);
      const { result } = renderHook(() => usePayment());
      await act(() => mock.mockBuild);

      // check functionality of callbacks
      const requestPaymentMethodPromise = Promise.resolve({ type: 'PaypalAccount' });
      mock.client.requestPaymentMethod.mockReturnValue(requestPaymentMethodPromise);

      // payment is requesting
      act(() => mock.callbacks['paymentMethodRequestable']());
      expect(result.current.loading).toBe(true);
      expect(result.current.paymentRequestable).toBe(true);

      // payment method is approved
      await act(() => requestPaymentMethodPromise);
      expect(result.current.loading).toBe(false);
      expect(result.current.paymentType).toBe('PaypalAccount');

      // payment is not requestable
      act(() => mock.callbacks['noPaymentMethodRequestable']());
      expect(result.current.paymentRequestable).toBe(false);
      expect(result.current.loading).toBe(false);
    });

    describe('on error', () => {
      it('logs the error and sets failed', async () => {
        const error = new Error('test error');
        const mock = buildMock();
        mock.build.mockRejectedValue(error);
        mockPayment.mockReturnValue(mock);

        window['newrelic'] = {
          noticeError: jest.fn(),
        };

        const { result } = renderHook(() => usePayment());
        await act(() => mock.mockBuild);
        expect(result.current.loading).toBe(false);
        expect(mockTrack).toHaveBeenCalledWith('checkout', {
          category: 'checkout_dropin_load_error',
          target: 'checkout',
          value: 'test error',
          request_id: expect.any(String),
          label: 'error loading dropin',
          newrelicMetadata: {
            clientUuid: 'abc-123',
            error: new Error('test error'),
          },
        });
        // TODO: fix this test once the appropriate code is renabled
        // expect(result.current.failed).toBe(true);
        expect(window['newrelic'].noticeError).toHaveBeenCalledWith(error);
      });
      it('ignore dropin error', async () => {
        const error = new Error('dropin error');
        error.name = 'DropinError';
        const mock = buildMock();
        mock.build.mockRejectedValue(error);
        mockPayment.mockReturnValue(mock);

        window['newrelic'] = {
          noticeError: jest.fn(),
        };
        const warnSpy = jest.spyOn(console, 'warn');

        const { result } = renderHook(() => usePayment());
        await act(() => mock.mockBuild);
        expect(result.current.loading).toBe(false);
        expect(warnSpy).toHaveBeenCalledWith(error);
        expect(window['newrelic'].noticeError).toHaveBeenCalledTimes(0);
      });
    });
  });

  describe('submitPayment', () => {
    it('submits payment', async () => {
      const mock = buildMock();
      mockPayment.mockReturnValue(mock);

      const { result } = renderHook(() => usePayment(true));
      await act(() => mock.mockBuild);

      mock.submit.mockResolvedValue({ success: true });
      const output = await act(() => result.current.submitPayment());

      expect(mockSignContracts).toHaveBeenCalledWith('abc-123', ['1', '2']);

      expect(output).toEqual({ success: true });

      expect(mockTrack).toHaveBeenCalledWith('checkout', {
        category: 'checkout_payment_success',
        target: 'Payment',
        value: '1.00',
        request_id: expect.any(String),
        label: 'Payment successful',
        newrelicMetadata: {
          clientUuid: 'abc-123',
          metadata: {
            cartItemData: {
              currencyCode: 'USD',
              id: '123',
              item_type: undefined,
              links: undefined,
              list_price: undefined,
              name: undefined,
              subject_id: undefined,
            },
          },
        },
      });
    });

    it('throws error if submit fails', async () => {
      const mock = buildMock();
      mockPayment.mockReturnValue(mock);
      const { result } = renderHook(() => usePayment());
      const errorMessage = 'Unexpected error, could not submit payment';
      await act(() => mock.mockBuild);

      mock.submit.mockRejectedValue(new Error(errorMessage));

      await waitFor(async () => {
        await expect(result.current.submitPayment()).rejects.toThrow(new Error(errorMessage));

        expect(mockTrack).toHaveBeenCalledWith('checkout', {
          category: 'checkout_payment_failure',
          label: 'Payment unsuccessful',
          target: 'Payment',
          request_id: expect.any(String),
          newrelicMetadata: {
            clientUuid: 'abc-123',
            metadata: {
              cartItemData: {
                currencyCode: 'USD',
                id: '123',
                item_type: undefined,
                links: undefined,
                list_price: undefined,
                name: undefined,
                subject_id: undefined,
              },
              error: new Error(errorMessage),
              errorMessage: errorMessage,
            },
          },
          value: errorMessage,
        });
      });
    });

    it('throws error if submit returns null', async () => {
      const mock = buildMock();
      mockPayment.mockReturnValue(mock);
      const { result } = renderHook(() => usePayment());
      const errorMessage = 'Unexpected error, could not submit payment';
      await act(() => mock.mockBuild);

      mock.submit.mockResolvedValue(null);

      await waitFor(async () => {
        await expect(result.current.submitPayment()).rejects.toThrow(new Error(errorMessage));

        expect(mockTrack).toHaveBeenCalledWith('checkout', {
          category: 'checkout_payment_failure',
          label: 'Payment unsuccessful',
          target: 'Payment',
          request_id: expect.any(String),
          newrelicMetadata: {
            clientUuid: 'abc-123',
            metadata: {
              cartItemData: {
                currencyCode: 'USD',
                id: '123',
                item_type: undefined,
                links: undefined,
                list_price: undefined,
                name: undefined,
                subject_id: undefined,
              },
              error: new Error(errorMessage),
              errorMessage: errorMessage,
            },
          },
          value: errorMessage,
        });
      });
    });
  });
});
