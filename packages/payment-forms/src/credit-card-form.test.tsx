import { fireEvent, render, screen } from '@testing-library/react';
import CreditCardForm from './credit-card-form';

describe('<CreditCardForm />', () => {
  it('renders correctly', () => {
    const { container } = render(<CreditCardForm />);

    expect(container).toMatchSnapshot();
  });

  it('handles no card matching ', async () => {
    const { container } = render(<CreditCardForm />);
    const input = screen.getByLabelText('Card number');

    fireEvent.change(input, { target: { value: '6' } });
    fireEvent.change(input, { target: { value: '' } });

    expect(container.querySelector("[alt='Amex']")).not.toBeInTheDocument();
    expect(container.querySelector("[alt='Visa']")).not.toBeInTheDocument();
    expect(container.querySelector("[alt='MasterCard']")).not.toBeInTheDocument();
  });

  it('handles amex number', async () => {
    const { container } = render(<CreditCardForm />);
    const input = screen.getByLabelText('Card number');

    fireEvent.change(input, { target: { value: '3' } });

    expect(container.querySelector("[alt='Amex']")).toBeInTheDocument();
  });

  it('handles visa number ', async () => {
    const { container } = render(<CreditCardForm />);
    const input = screen.getByLabelText('Card number');

    fireEvent.change(input, { target: { value: '4' } });

    expect(container.querySelector("[alt='Visa']")).toBeInTheDocument();
  });

  it('handles mastercard number ', async () => {
    const { container } = render(<CreditCardForm />);

    const input = screen.getByLabelText('Card number');

    fireEvent.change(input, { target: { value: '2' } });

    expect(container.querySelector("[alt='MasterCard']")).toBeInTheDocument();

    fireEvent.change(input, { target: { value: '5' } });

    expect(container.querySelector("[alt='MasterCard']")).toBeInTheDocument();
  });
});
