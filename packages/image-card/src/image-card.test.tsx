import { buildSimpleStructuredText } from '@nrdy-marketing-engine/structured-text';
import { render } from '@testing-library/react';
import ImageCard from './image-card';

describe('<ImageCard />', () => {
  it('renders big data block element with the proper elements', async () => {
    const props = {
      content: buildSimpleStructuredText('Lorem ipsum dolor sit amet, consectetur adipiscing elit'),
      image: {
        responsiveImage: {
          // 3:2 Aspect ratio
          aspectRatio: 1.5,
          src: 'https://llt.imgix.net/v1/1652216801-sketchmasters_ig-square-v02.jpg',
          alt: 'Image card image',
          width: 250,
        },
      },
    };
    const { container, getByAltText, getByText } = render(<ImageCard {...props} />);

    expect(
      getByText('Lorem ipsum dolor sit amet, consectetur adipiscing elit')
    ).toBeInTheDocument();
    expect(getByAltText('Image card image')).toBeInTheDocument();

    expect(container).toMatchSnapshot();
  });
});
