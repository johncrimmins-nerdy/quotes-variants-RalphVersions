import Alert from './alert';
import { render } from '@testing-library/react';

describe('Alert', () => {
  it('renders the alert', async () => {
    const { container } = render(<Alert>Custom alert</Alert>);

    expect(container).toMatchSnapshot();
  });

  it('renders the alert with a custom message', () => {
    const { getByText } = render(<Alert>Custom alert</Alert>);

    expect(getByText('Custom alert')).toBeInTheDocument();
  });
});
