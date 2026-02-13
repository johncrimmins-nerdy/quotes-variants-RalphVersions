import { queryByAltText, queryByText, render } from '@testing-library/react';
import Testimonial from './testimonial';

describe('Testimonial', () => {
  it('renders a Testimonial', async () => {
    const { container } = render(<Testimonial content="Such a great service" name="Happy" />);

    expect(container).toMatchSnapshot();
    expect(queryByText(container, 'Such a great service')).toBeInTheDocument();
    expect(queryByText(container, '— Happy')).toBeInTheDocument();
    expect(container.querySelector('svg')).toBeInTheDocument();
    expect(queryByAltText(container, 'Author profile picture')).not.toBeInTheDocument();
  });

  it('renders a Testimonial with image', async () => {
    const image = {
      width: 400,
      height: 400,
      src: 'http://www.example.com/path/to/image',
      aspectRatio: 1,
    };

    const { container } = render(
      <Testimonial content="Such a great service" image={image} name="Happy" />
    );

    expect(container).toMatchSnapshot();
    expect(queryByText(container, 'Such a great service')).toBeInTheDocument();
    expect(queryByText(container, '— Happy')).toBeInTheDocument();
    expect(queryByAltText(container, 'Author profile picture')).toBeInTheDocument();
    expect(container.querySelector('svg')).not.toBeInTheDocument();
  });
});
