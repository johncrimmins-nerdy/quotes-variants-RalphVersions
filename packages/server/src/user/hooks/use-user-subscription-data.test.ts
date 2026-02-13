import { apiFetch } from '@nrdy-marketing-engine/api-fetch';
import { act, renderHook, waitFor } from '@testing-library/react';
import useUserSubscriptionData from './use-user-subscription-data';

jest.mock('@nrdy-marketing-engine/api-fetch');
const mockApiFetch = apiFetch as jest.MockedFunction<typeof apiFetch>;

describe('useUserSubscriptionData', () => {
  it('returns the userSubscriptions, fetch, fetchError, and loading', () => {
    const { result } = renderHook(() => useUserSubscriptionData());

    expect(result.current.userSubscriptions).toEqual(null);
    expect(result.current.fetchError).toEqual(undefined);
    expect(result.current.loading).toEqual(false);
  });

  describe('valid userId is given and fetch is called successfully', () => {
    it('updates userSubscriptios with the returned value from fetchUserSubscriptions', async () => {
      const mockData = [{ id: 'test-id' } as any];
      mockApiFetch.mockResolvedValue({
        data: mockData,
      });

      const { result } = renderHook(() => useUserSubscriptionData('123'));

      act(() => {
        expect(result.current.userSubscriptions).toEqual(null);
        result.current.refetch();
      });

      await waitFor(() => {
        expect(mockApiFetch).toHaveBeenCalledWith('/v1/users/123/subscriptions');
        expect(mockApiFetch).toHaveBeenCalledTimes(2);
        expect(result.current.userSubscriptions).toEqual(mockData);
        expect(result.current.fetchError).toEqual(undefined);
        expect(result.current.loading).toEqual(false);
      });
    });
  });

  describe('valid userId is given and fetch is called unsuccessfully', () => {
    const originalConsoleError = console.error;

    beforeEach(() => {
      console.error = jest.fn();
    });

    afterEach(() => {
      console.error = originalConsoleError;
    });

    it('updates fetchError with the returned value from fetchUserSubscriptions', async () => {
      mockApiFetch.mockRejectedValue('test-error');

      const { result } = renderHook(() => useUserSubscriptionData('321'));

      act(() => {
        expect(result.current.fetchError).toEqual(undefined);
      });

      await waitFor(() => {
        expect(mockApiFetch).toHaveBeenCalledWith('/v1/users/321/subscriptions');
        expect(result.current.userSubscriptions).toEqual(null);
        expect(result.current.fetchError).toEqual('test-error');
        expect(result.current.loading).toEqual(false);
      });
    });
  });
});
