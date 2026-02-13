import { useUserContext } from '@nrdy-marketing-engine/server/src/user/context';
import { renderHook } from '@testing-library/react';
import trackCartInteraction from '../../api/track/track-cart-interaction';
import useCheckoutUserMetrics from './index';

// Mocking the dependencies
jest.mock('@nrdy-marketing-engine/server/src/user/context');
const mockUseUserContext = useUserContext as jest.MockedFunction<typeof useUserContext>;

jest.mock('../../api/track/track-cart-interaction');

describe('useCheckoutUserMetrics', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('does not call trackCartInteraction if user is loading', () => {
    mockUseUserContext.mockReturnValue({
      user: null,
      loading: true,
    } as any);

    renderHook(() => useCheckoutUserMetrics());

    expect(trackCartInteraction).not.toHaveBeenCalled();
  });

  test('does not call trackCartInteraction if user is not available', () => {
    mockUseUserContext.mockReturnValue({
      user: null,
      loading: false,
    } as any);

    renderHook(() => useCheckoutUserMetrics());

    expect(trackCartInteraction).not.toHaveBeenCalled();
  });

  test('does not call trackCartInteraction if user has client_uuid', () => {
    mockUseUserContext.mockReturnValue({
      user: { entity: { client_uuid: '1234' } },
      loading: false,
    } as any);

    renderHook(() => useCheckoutUserMetrics());

    expect(trackCartInteraction).not.toHaveBeenCalled();
  });

  test('calls trackCartInteraction when user does not have client_uuid', async () => {
    mockUseUserContext.mockReturnValue({
      user: { entity: {} },
      loading: false,
    } as any);

    renderHook(() => useCheckoutUserMetrics());

    expect(trackCartInteraction).toHaveBeenCalledWith(
      'checkout_invalid_user',
      'Invalid user',
      'User record has no client',
      { clientUuid: undefined },
      { entity: {} }
    );
  });

  test('does not call trackCartInteraction multiple times for the same user without client_uuid', () => {
    const user = { entity: {} };

    mockUseUserContext.mockReturnValue({
      user,
      loading: false,
    } as any);

    const { rerender } = renderHook(() => useCheckoutUserMetrics());

    // First call
    expect(trackCartInteraction).toHaveBeenCalledTimes(1);

    // Re-render with the same user data (should not call again)
    rerender();

    expect(trackCartInteraction).toHaveBeenCalledTimes(1);
  });
});
