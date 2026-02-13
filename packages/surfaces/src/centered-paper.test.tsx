import { render, screen } from '@testing-library/react';
import CenteredPaper from './centered-paper';

describe('CenteredPaper', () => {
  it('renders children', () => {
    render(<CenteredPaper>Test</CenteredPaper>);

    expect(screen.getByText('Test')).toBeInTheDocument();
  });
});
