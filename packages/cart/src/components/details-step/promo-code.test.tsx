import { act, fireEvent, render, waitFor } from '@testing-library/react';

import userEvent from '@testing-library/user-event';
import trackCartInteraction from '../../api/track/track-cart-interaction';
import PromoCode from './promo-code';

jest.mock('../../api/track/track-cart-interaction');
const mockTrackCartInteraction = trackCartInteraction as jest.MockedFunction<
  typeof trackCartInteraction
>;

describe('PromoCode', () => {
  describe('when cart has no promo code set', () => {
    it('renders the promo code text field', () => {
      const cartStateMock = {
        cartId: '1',
      };

      const onApply = jest.fn();
      const onRemove = jest.fn();
      const { getByLabelText, getByText } = render(
        <PromoCode cartState={cartStateMock} onApply={onApply} onRemove={onRemove} />
      );

      expect(getByLabelText('Promo Code')).toBeInTheDocument();
      expect(getByText('Apply promo code')).toBeInTheDocument();
    });

    it('applies the promo code', async () => {
      const cartStateMock = {
        cartId: '1',
      };

      const onApply = jest.fn(() => Promise.resolve(''));
      const onRemove = jest.fn();
      const { getByLabelText, getByText } = render(
        <PromoCode cartState={cartStateMock} onApply={onApply} onRemove={onRemove} />
      );

      await userEvent.click(getByLabelText('Promo Code'));
      await userEvent.type(getByLabelText('Promo Code'), 'PROMOCODE_TEST');
      await fireEvent.click(getByText('Apply promo code'));

      await waitFor(() => {});

      expect(mockTrackCartInteraction).toBeCalledWith(
        'checkout_promo_code_applied',
        'Promo Code',
        'Promo code applied',
        {
          clientUuid: undefined,
        },
        'PROMOCODE_TEST'
      );
      expect(onApply).toHaveBeenCalledWith('PROMOCODE_TEST');
    });

    it('shows errors when applying the promo code', async () => {
      const cartStateMock = {
        cartId: '1',
      };

      const onApply = jest.fn(() => Promise.reject('error'));
      const onRemove = jest.fn();
      const { getByLabelText, getByText } = render(
        <PromoCode cartState={cartStateMock} onApply={onApply} onRemove={onRemove} />
      );

      await userEvent.click(getByLabelText('Promo Code'));
      await userEvent.type(getByLabelText('Promo Code'), 'PROMOCODE_TEST');
      await fireEvent.click(getByText('Apply promo code'));

      await waitFor(() => {
        expect(getByText('Promo code could not be applied')).toBeInTheDocument();
        expect(mockTrackCartInteraction).toBeCalledWith(
          'checkout_promo_code_not_applied',
          'Promo Code',
          'Promo code not applied',
          {
            clientUuid: undefined,
            error: 'error',
          },
          'PROMOCODE_TEST'
        );
      });
    });
  });

  describe('when cart has promo code set', () => {
    it('renders the applied promo code', () => {
      const cartStateMock = {
        cartId: '1',
        cart: {
          id: '1',
          status: 'ready_for_checkout',
          promo_codes: [
            {
              id: '1',
              code: 'PROMOCODE_TEST',
              name: 'Test Promo Code',
            },
          ],
        },
      };

      const onApply = jest.fn();
      const onRemove = jest.fn();
      const { getByText, queryByLabelText } = render(
        <PromoCode cartState={cartStateMock} onApply={onApply} onRemove={onRemove} />
      );

      expect(queryByLabelText('Promo Code')).not.toBeInTheDocument();
      expect(getByText('PROMOCODE_TEST')).toBeInTheDocument();
    });

    it('removes the promo code', () => {
      const cartStateMock = {
        cartId: '1',
        cart: {
          id: '1',
          status: 'ready_for_checkout',
          promo_codes: [
            {
              id: '1',
              code: 'PROMOCODE_TEST',
              name: 'Test Promo Code',
            },
          ],
        },
      };

      const onApply = jest.fn(() => Promise.resolve(''));
      const onRemove = jest.fn();
      const { getByText } = render(
        <PromoCode cartState={cartStateMock} onApply={onApply} onRemove={onRemove} />
      );

      act(() => {
        fireEvent.click(getByText('X'));
      });

      expect(onRemove).toHaveBeenCalled();
    });
  });
});
