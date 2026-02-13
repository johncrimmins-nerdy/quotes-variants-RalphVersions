import { render } from '@testing-library/react';
import ProgressBar from '.';

describe('ProgressBar', () => {
  it('renders with correct properties', async () => {
    const { container } = render(<ProgressBar currentStep={5} steps={10} />);
    expect(container).toMatchSnapshot();
  });

  it('renders with incorrect properties', async () => {
    const { container } = render(<ProgressBar currentStep={10} steps={5} />);
    expect(container).toMatchSnapshot();
  });
});
