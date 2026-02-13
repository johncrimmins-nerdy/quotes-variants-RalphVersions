import { render, screen } from '@testing-library/react';
import AgeField from './age-field';

describe('AgeField', () => {
  it('renders successfully', async () => {
    render(<AgeField />);

    expect(screen.getByLabelText('Age')).toBeInTheDocument();
  });
});
