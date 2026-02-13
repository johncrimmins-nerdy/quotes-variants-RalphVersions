import { render } from '@testing-library/react';
import FixedIllustration, { Illustration } from './index';

describe('FixedIllustration', () => {
  it('renders the "people" illustration', async () => {
    const { container } = render(<FixedIllustration illustrationType={Illustration.people} />);

    expect(container).toMatchSnapshot();
    expect(container.querySelector('img')).toHaveAttribute('alt', 'people');
  });

  it('renders the "stars" illustration', async () => {
    const { container } = render(<FixedIllustration illustrationType={Illustration.stars} />);

    expect(container).toMatchSnapshot();
    expect(container.querySelector('img')).toHaveAttribute('alt', 'stars');
  });

  it('renders nothing if no illustration type is provided', async () => {
    const { container } = render(<FixedIllustration />);

    expect(container).toMatchSnapshot();
    expect(container.querySelector('img')).toBeNull();
  });
});
