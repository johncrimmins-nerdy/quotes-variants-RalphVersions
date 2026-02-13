import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { SpotIllustrationBlockVariant } from '../@types/schema';
import SpotIllustrationBlock from './spot-illustration-block';

describe('<SpotIllustrationBlock />', () => {
  const image = {
    responsiveImage: {
      // 3:2 Aspect ratio
      aspectRatio: 1.5,
      src: 'https://llt.imgix.net/v1/1652216801-sketchmasters_ig-square-v02.jpg',
      width: 100,
      height: 100,
      alt: 'Spot illustration image',
    },
  };

  it('renders component with all the pieces', async () => {
    render(<SpotIllustrationBlock heading="Image Left" image={image} subtext="Some Subtext" />);

    expect(screen.getByAltText('Spot illustration image')).toBeInTheDocument();
    expect(screen.getByText('Image Left')).toBeInTheDocument();
    expect(screen.getByText('Some Subtext')).toBeInTheDocument();
  });

  it('renders variant with image left', async () => {
    render(<SpotIllustrationBlock heading="Image Left" image={image} subtext="Some Subtext" />);

    expect(screen.getByLabelText('Image Left Spot illustration').classList.values).not.toContain(
      'flex-col'
    );
  });

  it('renders variant with image top', async () => {
    render(
      <SpotIllustrationBlock
        heading="Image Top"
        image={image}
        subtext="Some Subtext"
        variant={SpotIllustrationBlockVariant.ImageTop}
      />
    );

    expect(screen.getByLabelText('Image Top Spot illustration').classList.values()).toContain(
      'flex-col'
    );
  });
});
