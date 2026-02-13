import { track } from '@nrdy-marketing-engine/tracking';
import { act, renderHook, waitFor } from '@testing-library/react';
import { useSearchParams } from 'next/navigation';
import { Client } from '../../@types/cart-state';
import useAccountStep from './use-account-step';
import useCheckoutCompletionRouting from './use-checkout-completion-routing';

import mockedWindowLocation from '@test/mocks/setups/mocked-window-location';

jest.mock('../api/user/create-account');
jest.mock('react-hook-form');

jest.mock('@nrdy-marketing-engine/tracking', () => ({ track: jest.fn().mockResolvedValue({}) }));
const mockTrack = track as jest.MockedFunction<typeof track>;

jest.mock('@nrdy-marketing-engine/cart/src/hooks/use-checkout-completion-routing');
const mockUseCheckoutCompletionRouting = useCheckoutCompletionRouting as jest.MockedFunction<
  typeof useCheckoutCompletionRouting
>;

jest.mock('next/navigation', () => ({
  useSearchParams: jest.fn(() => new URLSearchParams('')),
}));

const mockUseSearchParams = useSearchParams as jest.Mock;

const mockOnContinue = jest.fn();
const mockSetError = jest.fn();

const mockCatalogItem = {
  id: '123',
  commodity_type: 'course',
  price_cents: 100,
} as any;

const mockClient: Client = {
  email: 'test@example.com',
  password: 'password',
  firstName: 'Test',
  lastName: 'User',
  countryCode: 'US',
  id: '1',
  jurisdictionId: 1,
};

const mockLeadId = '123';

const mockStepProps = {
  onContinue: mockOnContinue,
  catalogItem: mockCatalogItem,
  setError: mockSetError,
};

const mockCreateAccount = jest.fn().mockResolvedValue(mockClient);
const mockSignIn = jest.fn().mockResolvedValue(mockClient);
jest.mock('@nrdy-marketing-engine/server/src/user/context', () => ({
  useUserContext: () => ({
    createUserAndStore: mockCreateAccount,
    signInAndStore: mockSignIn,
  }),
}));

describe('useAccountStep', () => {
  mockedWindowLocation();
  const mockEnableRoutingEffects = jest.fn();

  beforeAll(() => {
    mockUseCheckoutCompletionRouting.mockReturnValue({
      enableRoutingEffects: mockEnableRoutingEffects,
    });
  });
  describe('onSubmit', () => {
    it('should call createAccount when the form is valid', async () => {
      const { result } = renderHook(() => useAccountStep(mockStepProps));

      await act(async () => {
        await result.current.onSubmit(mockClient, mockLeadId);
      });

      expect(mockCreateAccount).toHaveBeenCalledWith({ ...mockClient, lead_uuid: mockLeadId });
      expect(mockOnContinue).toHaveBeenCalledWith({
        client: { ...mockClient, lead_uuid: mockLeadId },
      });
      expect(mockTrack).toHaveBeenCalledWith('checkout', {
        category: 'checkout_create_account_success',
        newrelicMetadata: expect.any(Object),
        label: 'Create account',
        target: 'Create account',
        request_id: expect.any(String),
        value: expect.any(String),
      });
    });

    it('Should correctly call createAccount with correct parameters when lead is not present', async () => {
      const { result } = renderHook(() => useAccountStep(mockStepProps));

      await act(async () => {
        await result.current.onSubmit(mockClient, '');
      });

      expect(mockCreateAccount).toHaveBeenCalledWith({ ...mockClient });
      expect(mockOnContinue).toHaveBeenCalledWith({ client: { ...mockClient } });
      expect(mockTrack).toHaveBeenCalledWith('checkout', {
        category: 'checkout_create_account_success',
        newrelicMetadata: expect.any(Object),
        label: 'Create account',
        target: 'Create account',
        request_id: expect.any(String),
        value: expect.any(String),
      });
    });

    it('should call setError when createAccount fails', async () => {
      mockCreateAccount.mockRejectedValue(new Error('Test error'));

      const { result } = renderHook(() => useAccountStep(mockStepProps));

      await act(async () => {
        await result.current.onSubmit(mockClient);
      });

      expect(mockSetError).toHaveBeenCalledWith('email', { message: 'Test error' });
      expect(mockTrack).toHaveBeenCalledWith('checkout', {
        newrelicMetadata: expect.any(Object),
        category: 'checkout_create_account_failure',
        label: 'Create account',
        target: 'Create account',
        request_id: expect.any(String),
        value: expect.any(String),
      });
    });

    it('should sign in when existing account credentials are entered', async () => {
      mockCreateAccount.mockRejectedValue(new Error('already associated'));
      const mockMembershipClient = { ...mockClient, hasMembership: false };
      mockSignIn.mockResolvedValue(mockMembershipClient);

      const { result } = renderHook(() => useAccountStep(mockStepProps));

      await act(async () => {
        await result.current.onSubmit(mockClient);
      });

      expect(mockSignIn).toHaveBeenCalledWith({
        email: mockClient.email,
        password: mockClient.password,
      });
    });

    it('should not sign in when existing account but bad password', async () => {
      mockCreateAccount.mockRejectedValue(new Error('already associated'));
      mockSignIn.mockRejectedValue(new Error(''));

      const { result } = renderHook(() => useAccountStep(mockStepProps));

      await act(async () => {
        await result.current.onSubmit(mockClient);
      });

      expect(mockSetError).toHaveBeenCalledWith('email', {
        message: 'already associated',
      });
    });
  });

  describe('onSwitchForm', () => {
    it('should toggle the signInForm state', () => {
      const { result } = renderHook(() => useAccountStep(mockStepProps));

      act(() => {
        result.current.onSwitchForm();
      });

      expect(result.current.signInForm).toBe(true);
    });

    it('switches to sign in when param is included in url', () => {
      mockUseSearchParams.mockReturnValue(new URLSearchParams('?sign_in=true'));

      const { result } = renderHook(() => useAccountStep(mockStepProps));

      expect(result.current.signInForm).toBe(true);
      mockUseSearchParams.mockReturnValue(new URLSearchParams(''));
    });
  });

  describe('when signInForm is true', () => {
    describe('client has membership', () => {
      it('should call signIn when the form is valid and then navigate away', async () => {
        mockSignIn.mockResolvedValue({ ...mockClient, hasMembership: true });

        const { result } = renderHook(() => useAccountStep(mockStepProps));

        act(() => result.current.onSwitchForm());

        await act(async () => {
          await result.current.onSubmit(mockClient);
        });

        expect(mockSignIn).toHaveBeenCalledWith({
          email: mockClient.email,
          password: mockClient.password,
        });

        // does not continue the checkout flow but instead redirects the user
        expect(mockOnContinue).not.toHaveBeenCalled();
        expect(mockEnableRoutingEffects).toHaveBeenCalled();

        // tracks the event
        expect(mockTrack).toHaveBeenCalledWith('checkout', {
          category: 'checkout_sign_in_success',
          label: 'Sign in',
          target: 'Sign in',
          newrelicMetadata: expect.any(Object),
          request_id: expect.any(String),
          value: expect.any(String),
        });
      });
    });

    describe('client does not have membership', () => {
      it('should call signIn when the form is valid and then call onContinue', async () => {
        const mockMembershipClient = { ...mockClient, hasMembership: false };
        mockSignIn.mockResolvedValue(mockMembershipClient);

        const { result } = renderHook(() => useAccountStep(mockStepProps));

        act(() => result.current.onSwitchForm());

        await act(async () => {
          await result.current.onSubmit(mockClient);
        });

        expect(mockSignIn).toHaveBeenCalledWith({
          email: mockClient.email,
          password: mockClient.password,
        });

        // continues the checkout flow without redirection
        expect(mockOnContinue).toHaveBeenCalledWith({ client: mockMembershipClient });
        expect(window.location.replace).not.toHaveBeenCalled();

        // tracks the event
        expect(mockTrack).toHaveBeenCalledWith('checkout', {
          category: 'checkout_sign_in_success',
          label: 'Sign in',
          target: 'Sign in',
          newrelicMetadata: expect.any(Object),
          request_id: expect.any(String),
          value: expect.any(String),
        });
      });
    });

    it('should call setError when signIn fails', async () => {
      mockSignIn.mockRejectedValue(new Error('Test error'));

      const { result } = renderHook(() => useAccountStep(mockStepProps));

      act(() => result.current.onSwitchForm());

      await act(async () => {
        await result.current.onSubmit(mockClient);
      });

      expect(mockSetError).toHaveBeenCalledWith('email', { message: 'Test error' });

      await waitFor(() => {
        expect(mockTrack).toHaveBeenCalledWith('checkout', {
          category: 'checkout_sign_in_failure',
          label: 'Sign in',
          target: 'Sign in',
          newrelicMetadata: expect.any(Object),
          request_id: expect.any(String),
          value: expect.any(String),
        });
      });
    });

    it('should call setError when localStorage.emailError is set', async () => {
      mockSignIn.mockRejectedValue(new Error('Test error'));
      window.sessionStorage.setItem('emailError', 'true');

      const { result } = renderHook(() => useAccountStep(mockStepProps));

      act(() => result.current.onSwitchForm());

      await act(async () => {
        await result.current.onSubmit(mockClient);
      });

      expect(mockSetError).toHaveBeenCalled();

      window.localStorage.removeItem('emailError');
    });
  });
});
