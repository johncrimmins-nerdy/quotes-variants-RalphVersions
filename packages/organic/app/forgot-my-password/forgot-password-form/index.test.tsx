import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ForgotPasswordForm from '.';

const mockBack = jest.fn();
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(() => ({ back: mockBack })),
}));

describe('<ForgotPasswordForm />', () => {
  it('renders the form', () => {
    const { container } = render(<ForgotPasswordForm />);
    expect(container).toMatchSnapshot();
  });

  describe('when the form is submitted', () => {
    it('calls the reset password API', async () => {
      render(<ForgotPasswordForm />);
      const emailInput = screen.getByLabelText('Email *');
      const submitButton = screen.getByText('Send reset link');

      await userEvent.type(emailInput, 'test@example.com');
      await userEvent.click(submitButton);

      expect(fetch).toHaveBeenCalledWith('https://www.example.com/passwords/reset', {
        body: expect.any(FormData),
        method: 'POST',
        mode: 'no-cors',
      });
    });

    it('shows the link sent view', async () => {
      render(<ForgotPasswordForm />);
      const emailInput = screen.getByLabelText('Email *');
      const submitButton = screen.getByText('Send reset link');

      await userEvent.type(emailInput, 'test@example.com');
      await userEvent.click(submitButton);

      expect(await screen.findByText('Reset link sent')).toBeInTheDocument();

      // click the back button
      const backButton = screen.getByText('Go back');
      await userEvent.click(backButton);
      expect(mockBack).toHaveBeenCalled();
    });
  });
});
