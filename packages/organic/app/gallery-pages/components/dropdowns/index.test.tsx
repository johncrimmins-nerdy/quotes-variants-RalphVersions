import { render, screen } from '@testing-library/react';
import Dropdowns from './index';

describe('<Dropdowns />', () => {
  it('renders both dropdown menus if there is no locale id', () => {
    render(<Dropdowns hasLocaleSubmenu subject="calculus" />);

    expect(screen.getByText('Tutors By Subject')).toBeInTheDocument();
    expect(screen.getByText('Tutors By Location')).toBeInTheDocument();
  });

  it('renders only the subject dropdown menu if there is a locale id and locationIdSubjectSet', () => {
    render(
      <Dropdowns
        hasLocaleSubmenu
        localeId={1}
        locationIdSubjectSet={new Set()}
        subject="calculus"
      />
    );

    expect(screen.getByText('Tutors By Subject')).toBeInTheDocument();
    expect(screen.queryByText('Tutors By Location')).not.toBeInTheDocument();
  });

  it('renders only the subject dropdown menu if there is no locale submenu', () => {
    render(<Dropdowns localeId={1} subject="calculus" />);

    expect(screen.getByText('Tutors By Subject')).toBeInTheDocument();
    expect(screen.queryByText('Tutors By Location')).not.toBeInTheDocument();
  });
});
