import { render } from '@testing-library/react';
import PlaceholderProgressBar from './placeholder-progress-bar';

describe('PlaceholderProgressBar', () => {
  it('renders correctly', async () => {
    const { container } = render(<PlaceholderProgressBar />);
    expect(container).toMatchSnapshot();
  });
});
