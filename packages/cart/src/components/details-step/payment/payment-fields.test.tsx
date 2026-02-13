import { fireEvent, render, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PaymentFields from './payment-fields';

describe('PaymentFields', () => {
  it('should render the credit card form by default', async () => {
    const setValue = jest.fn();
    const { getByLabelText } = render(<PaymentFields setValue={setValue} />);

    expect(getByLabelText('Card number')).toBeInTheDocument();
  });

  it('should render the paypal form when the dropdown is changed', async () => {
    const setValue = jest.fn();
    const { findByLabelText } = render(<PaymentFields setValue={setValue} />);

    await userEvent.click(await findByLabelText('Paypal'));

    expect(await findByLabelText('Paypal')).toBeInTheDocument();
  });

  it('should call setValue when entering credit card info', async () => {
    const setValue = jest.fn();
    const { getByLabelText } = render(<PaymentFields setValue={setValue} />);

    await userEvent.click(getByLabelText('Credit card'));
    await userEvent.type(getByLabelText('Card number'), '1234567890123456');
    await fireEvent.change(getByLabelText('Expiration date (MM/YY)'), {
      target: { value: '1234' },
    });
    await userEvent.type(getByLabelText('CVV (3 digits)'), '123');

    await waitFor(() =>
      expect(setValue).toHaveBeenCalledWith('creditCardInfo', {
        cardNumber: '1234567890123456',
        expirationDate: '12/34',
        cvv: '123',
      })
    );
  });
});
