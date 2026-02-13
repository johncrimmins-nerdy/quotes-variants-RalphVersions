import { render } from '@testing-library/react';
import Spinner from './spinner';

describe('Spinner', () => {
  it('renders a Spinner', async () => {
    const { container } = render(<Spinner />);
    expect(container).toMatchSnapshot();
  });
});
