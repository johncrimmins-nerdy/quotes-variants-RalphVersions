import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import PressBar from './press-bar';
import { images, images_heading, text_pair_heading, text_pairs } from './press-bar-test-values';
jest.mock('next/image', () => 'vt-image');
jest.mock('@nrdy-marketing-engine/use-media-query', () => ({
  useMediaQuery: jest.fn().mockReturnValue([true, jest.fn()]),
}));

describe('PressBar Component', () => {
  const pressBarVars = (
    <PressBar
      images={images}
      imagesHeading={images_heading}
      textPairHeading={text_pair_heading}
      textPairs={text_pairs}
    />
  );

  it('Renders images heading', async () => {
    render(pressBarVars);
    expect(screen.getByText('FEATURED BY')).toBeInTheDocument();
  });

  it('Renders multiple images', async () => {
    render(pressBarVars);

    [
      { alt: 'Mastercard', src: 'https://llt.imgix.net/v1/1658500874-mastercard.svg' },
      { alt: 'American Express', src: 'https://llt.imgix.net/v1/1658500871-american-express.svg' },
      { alt: 'Visa', src: 'https://llt.imgix.net/v1/1658500876-visa-2.svg' },
      { alt: 'JCB', src: 'https://llt.imgix.net/v1/1658500869-jcb.svg' },
    ].forEach((image) => {
      const img = screen.getAllByAltText(image.alt)[0];
      expect(img.getAttribute('alt')).toEqual(image.alt);
      expect(img.getAttribute('src')).toEqual(image.src);
    });
  });

  it('Renders text pair heading', async () => {
    render(pressBarVars);
    expect(screen.getByText('TUTORS FROM')).toBeInTheDocument();
  });

  it('Renders multiple text pairs', async () => {
    render(pressBarVars);
    ['Yale', 'Princeton', 'Stanford', 'fake_title'].forEach((label) =>
      expect(screen.getAllByText(label)[0]).toBeInTheDocument()
    );
    ['university', 'college', 'school', 'fake_subtext'].forEach((label) =>
      expect(screen.getAllByText(label.toUpperCase())[0]).toBeInTheDocument()
    );
  });
});
