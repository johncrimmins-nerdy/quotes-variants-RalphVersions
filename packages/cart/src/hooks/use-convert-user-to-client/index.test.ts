import { useUserContext } from '@nrdy-marketing-engine/server/src/user/context';
import { act, renderHook, waitFor } from '@testing-library/react';
import useConvertUserToClient, { CLIENT_CONVERTION_ERROR_KEY } from '.';
import trackCartInteraction from '../../api/track/track-cart-interaction';
import { transformMeToClient } from '../../api/user/create-account';

jest.mock('@nrdy-marketing-engine/server/src/user/context');
const mockUseUserContext = useUserContext as jest.MockedFunction<typeof useUserContext>;

jest.mock('../../api/user/create-account');
const mockTransformMeToClient = transformMeToClient as jest.MockedFunction<
  typeof transformMeToClient
>;

jest.mock('../../api/track/track-cart-interaction');
const mockTrackCartInteraction = trackCartInteraction as jest.MockedFunction<
  typeof trackCartInteraction
>;

describe('useConvertUserToClient', () => {
  describe('user is not a client', () => {
    const mockConvertUserAndStore = jest.fn(() => Promise.resolve({}));

    beforeEach(() => {
      mockTransformMeToClient.mockReturnValue({
        uuid: undefined,
      } as any);
    });

    describe('pt user', () => {
      beforeEach(() => {
        mockUseUserContext.mockReturnValue({
          convertUserAndStore: mockConvertUserAndStore,
          loading: false,
          user: {
            entity: {
              role: 'pt_user',
              email: 'fake@email.com',
            },
          },
        } as any);
      });

      it('fires off the conversion call and tracks success', async () => {
        renderHook(async () => await useConvertUserToClient());

        await act(() => expect(mockConvertUserAndStore).toHaveBeenCalledTimes(1));
        await act(() =>
          expect(mockTrackCartInteraction).toHaveBeenCalledWith(
            'checkout_pt_user_convert_to_client_success',
            'User Conversion',
            'Convert success',
            {
              clientUuid: undefined,
            },
            {}
          )
        );
      });

      it('tracks failure if conversion fails, save error in session storage and redirect to logout', async () => {
        const originalLocation = window.location;
        delete window.location;
        window.location = {
          href: 'https://example.com/membership/checkout',
          search: '?test',
        } as any;

        mockConvertUserAndStore.mockRejectedValueOnce(new Error('fake error 1'));
        mockConvertUserAndStore.mockRejectedValueOnce(new Error('fake error 2'));

        renderHook(useConvertUserToClient);

        await waitFor(() => expect(mockConvertUserAndStore).toHaveBeenCalledTimes(2));
        await waitFor(() =>
          expect(mockTrackCartInteraction).toHaveBeenNthCalledWith(
            1,
            'checkout_pt_user_convert_to_client_failure',
            'User Conversion',
            'Convert failure',
            {
              clientUuid: undefined,
              error: new Error('fake error 1'),
            },
            'fake error 1'
          )
        );
        await waitFor(() =>
          expect(mockTrackCartInteraction).toHaveBeenNthCalledWith(
            2,
            'checkout_pt_user_convert_to_client_failure',
            'User Conversion',
            'Convert failure',
            {
              clientUuid: undefined,
              error: new Error('fake error 2'),
            },
            'fake error 2'
          )
        );

        await waitFor(() => {
          expect(window.sessionStorage.getItem(CLIENT_CONVERTION_ERROR_KEY)).toBe('fake@email.com');
          expect(window.location.href).toContain(
            '/nme/logout?redirect_to=https://example.com/membership/checkout'
          );
        });

        window.location = originalLocation;
      });
    });

    describe('mobile app user', () => {
      beforeEach(() => {
        mockUseUserContext.mockReturnValue({
          convertUserAndStore: mockConvertUserAndStore,
          loading: false,
          user: {
            entity: {
              role: 'mobile_app_user',
            },
          },
        } as any);
      });

      it('fires off the conversion call and tracks success', async () => {
        renderHook(async () => await useConvertUserToClient());

        await act(() => expect(mockConvertUserAndStore).toHaveBeenCalledTimes(1));
        await act(() =>
          expect(mockTrackCartInteraction).toHaveBeenCalledWith(
            'checkout_pt_user_convert_to_client_success',
            'User Conversion',
            'Convert success',
            {
              clientUuid: undefined,
            },
            {}
          )
        );
      });
    });
  });

  describe('user is already a client', () => {
    const mockConvertUserAndStore = jest.fn(() => Promise.resolve({}));

    beforeEach(() => {
      mockUseUserContext.mockReturnValue({
        convertUserAndStore: mockConvertUserAndStore,
        loading: false,
        user: {
          entity: {
            role: 'client',
          },
        },
      } as any);
    });

    it('does not fires off the conversion call', async () => {
      renderHook(async () => await useConvertUserToClient());

      await act(() => {
        expect(mockConvertUserAndStore).toHaveBeenCalledTimes(0);
      });
    });
  });

  describe('user is not a pt user nor mobile app user', () => {
    const mockConvertUserAndStore = jest.fn(() => Promise.resolve({}));

    beforeEach(() => {
      mockUseUserContext.mockReturnValue({
        convertUserAndStore: mockConvertUserAndStore,
        loading: false,
        user: {
          entity: {
            role: 'any_other_role',
          },
        },
      } as any);

      mockTransformMeToClient.mockReturnValue({
        uuid: undefined,
      } as any);
    });

    it('does not fires off the conversion call', async () => {
      renderHook(async () => await useConvertUserToClient());

      await act(() => {
        expect(mockConvertUserAndStore).toHaveBeenCalledTimes(0);
      });
    });
  });

  describe('user has conversion error in session storage', () => {
    const mockConvertUserAndStore = jest.fn(() => Promise.resolve({}));

    beforeEach(() => {
      mockTransformMeToClient.mockReturnValue({
        uuid: undefined,
      } as any);

      mockUseUserContext.mockReturnValue({
        convertUserAndStore: mockConvertUserAndStore,
        loading: false,
        user: {
          entity: {
            email: 'fake@email.com',
            role: 'pt_user',
          },
        },
      } as any);

      window.sessionStorage.setItem(CLIENT_CONVERTION_ERROR_KEY, 'fake@email.com');
    });

    it('does not fires off the conversion call', async () => {
      renderHook(async () => await useConvertUserToClient());

      await act(() => {
        expect(mockConvertUserAndStore).toHaveBeenCalledTimes(0);
      });
    });
  });
});
