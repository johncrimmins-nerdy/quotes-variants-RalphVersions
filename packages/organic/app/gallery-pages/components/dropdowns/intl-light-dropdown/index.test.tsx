import { fireEvent, render, screen } from '@testing-library/react';
import IntlLightDropdown from './index';

describe('<IntlLightDropdown />', () => {
  it('renders the correct DropdownMenu based on localeId and subject', () => {
    render(<IntlLightDropdown localeId={1} subject="math" />);

    const dropdown = screen.queryByText('Tutors By Subject');
    fireEvent.click(dropdown);

    expect(screen.getByText('Algebra Tutors')).toBeInTheDocument();
    expect(screen.getByText('Calculus Tutors')).toBeInTheDocument();
  });

  it('does not render for the current subject', () => {
    render(<IntlLightDropdown localeId={1} subject="math" />);

    const dropdown = screen.queryByText('Tutors By Subject');
    fireEvent.click(dropdown);

    expect(screen.queryByText('Math Tutors')).not.toBeInTheDocument();
  });
});
