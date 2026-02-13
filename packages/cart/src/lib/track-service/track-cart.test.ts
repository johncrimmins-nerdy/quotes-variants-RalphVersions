import trackCartInteraction from '../../api/track/track-cart-interaction';
import { trackCartEvent, trackCartFailure } from './track-cart';

jest.mock('../../api/track/track-cart-interaction');
const mockTrackCartInteraction = trackCartInteraction as jest.MockedFunction<
  typeof trackCartInteraction
>;
describe('trackCart', () => {
  it('correctly tracks', async () => {
    mockTrackCartInteraction.mockResolvedValue({} as any);
    trackCartEvent('checkout_promo_code_applied', { clientUuid: 'abc-123' }, 'promoCode');
    expect(mockTrackCartInteraction).toHaveBeenCalledWith(
      'checkout_promo_code_applied',
      'Promo Code',
      'Promo code applied',
      { clientUuid: 'abc-123' },
      'promoCode'
    );
  });
  it('sends error to new relic', async () => {
    const newrelic = { noticeError: jest.fn() };
    Object.defineProperty(window, 'newrelic', {
      value: newrelic,
      writable: true,
    });

    mockTrackCartInteraction.mockRejectedValue(new Error('some error'));
    await trackCartFailure(
      'checkout_promo_code_not_applied',
      { clientUuid: 'abc-123', error: new Error('some error') },
      'promoCode'
    );
    expect(newrelic.noticeError).toHaveBeenCalledWith(
      'Error tracking cart failure - ',
      JSON.stringify(new Error('some error'))
    );
    await trackCartEvent('checkout_promo_code_applied', { clientUuid: 'abc-123' }, 'promoCode');
    expect(newrelic.noticeError).toHaveBeenCalledWith(
      'Error tracking cart event - ',
      JSON.stringify(new Error('some error'))
    );
  });
});
