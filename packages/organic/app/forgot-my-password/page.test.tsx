import { render } from '@testing-library/react';
import ForgotMyPassword from './page';

jest.mock('./forgot-password-form', () => 'vt-forgot-password-form');

describe('<ForgotMyPassword />', () => {
  it('renders the page', () => {
    const { container } = render(<ForgotMyPassword />);
    expect(container.querySelector('vt-forgot-password-form')).toBeInTheDocument();
  });
});
