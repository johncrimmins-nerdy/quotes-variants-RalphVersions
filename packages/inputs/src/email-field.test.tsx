import { render, screen } from '@testing-library/react';
import EmailField from './email-field';

describe('EmailField', () => {
  it('renders successfully', async () => {
    render(<EmailField />);

    expect(screen.getByLabelText('Email')).toBeInTheDocument();
  });
});
