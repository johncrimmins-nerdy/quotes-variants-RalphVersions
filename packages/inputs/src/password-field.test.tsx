import { fireEvent, render, waitFor } from '@testing-library/react';
import PasswordField from './password-field';

describe('<PasswordField />', () => {
  it('shows the visibility off icon when password is visible', () => {
    const { getByTestId } = render(<PasswordField />);

    expect(getByTestId('VisibilityIcon')).toBeInTheDocument();
  });

  it('shows the visibility icon when password is invisible', () => {
    const { getByTestId } = render(<PasswordField />);

    expect(getByTestId('VisibilityIcon')).toBeInTheDocument();

    waitFor(() => fireEvent.click(getByTestId('VisibilityIcon')));

    expect(getByTestId('VisibilityOffIcon')).toBeInTheDocument();
  });
});
