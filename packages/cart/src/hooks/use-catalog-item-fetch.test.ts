import { useUserContext } from '@nrdy-marketing-engine/server/src/user/context';
import { renderHook } from '@testing-library/react';
import useSWR from 'swr';
import fetchCatalogItem from '../api/fetch-catalog-item';
import useCatalogItemFetch from './use-catalog-item-fetch';
import useCheckoutCompletionRouting from './use-checkout-completion-routing';

jest.mock('../api/fetch-catalog-item');

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  useSearchParams: jest.fn(() => new URLSearchParams('')),
}));

const mockMe = {
  token: { user_id: '' },
  students: [],
  entity: { is_client: true, jurisdiction_id: 1 },
} as any;

jest.mock('@nrdy-marketing-engine/server/src/user/context', () => ({
  useUserContext: jest.fn(() => ({
    user: mockMe,
  })),
}));

jest.mock('./use-checkout-completion-routing', () =>
  jest.fn(() => ({ enableRoutingEffects: jest.fn() }))
);
const mockUseCheckoutCompletionRouting = useCheckoutCompletionRouting as jest.MockedFunction<
  typeof useCheckoutCompletionRouting
>;

jest.mock('swr', () => jest.fn(() => ({})));
const mockUseSWR = useSWR as jest.MockedFunction<typeof useSWR>;

jest.mock('next/navigation', () => ({
  useSearchParams: jest.fn(() => new URLSearchParams('?catalogItemId=1&q=2')),
}));

describe('use-catalog-item-hook', () => {
  it('returns item from SWR', async () => {
    mockUseSWR.mockReturnValue({
      data: { catalogItem: { id: '1' }, jurisdictionId: 1 },
    } as any);

    const { result } = renderHook(() => useCatalogItemFetch());

    expect(mockUseSWR).toHaveBeenCalledWith(
      { catalogItemId: '1', jurisdictionId: 1, quoteId: '2' },
      fetchCatalogItem,
      { onSuccess: expect.any(Function) }
    );

    expect(result.current.catalogItem).toEqual({ id: '1' });
    expect(result.current.missingCatalogItem).toBeFalsy();
    expect(result.current.error).toBeUndefined();
  });

  it('returns fetch error from SWR', async () => {
    mockUseSWR.mockReturnValue({
      error: new Error('error'),
    } as any);

    const { result } = renderHook(() => useCatalogItemFetch());

    expect(result.current.catalogItem).toBeFalsy();
    expect(result.current.error).toBeTruthy();
  });

  it('does not call enableRoutingEffects on success', async () => {
    mockUseSWR.mockImplementation((_opts, _fetch, { onSuccess }) => {
      onSuccess(null, null, null);
      return {} as any;
    });
    const enableRoutingEffects = jest.fn();
    mockUseCheckoutCompletionRouting.mockReturnValue({ enableRoutingEffects });

    renderHook(() => useCatalogItemFetch());
    expect(enableRoutingEffects).not.toHaveBeenCalled();
  });

  describe('if user has a membership', () => {
    it('calls enableRoutingEffects on success', async () => {
      mockUseSWR.mockImplementation((_opts, _fetch, { onSuccess }) => {
        onSuccess(null, null, null);
        return {} as any;
      });
      const enableRoutingEffects = jest.fn();
      mockUseCheckoutCompletionRouting.mockReturnValue({ enableRoutingEffects });

      (useUserContext as jest.Mock).mockReturnValue({
        user: {
          ...mockMe,
          students: [
            {
              enablements: [
                {
                  product: {
                    short_name: 'active_membership',
                  },
                },
              ],
            },
          ],
        },
      });
      renderHook(() => useCatalogItemFetch());
      expect(enableRoutingEffects).toHaveBeenCalled();
    });
  });
});
