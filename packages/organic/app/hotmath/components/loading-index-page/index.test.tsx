import { render, screen } from '@testing-library/react';
import LoadingIndexPage from '.';

describe('<LoadingIndexPage />', () => {
  it('renders a temp loading page', () => {
    render(<LoadingIndexPage />);
    expect(screen.getByText('Concept Review Topics')).toBeInTheDocument();
  });
});
